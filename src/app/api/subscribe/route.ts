import { NextResponse } from "next/server";
import { FORM_STARTED_AT_FIELD, HONEYPOT_FIELD } from "@/lib/spam-fields";
import { checkFormSpamSignals } from "@/lib/spam-protection";
import { subscribeSchema } from "@/lib/validations/subscribe";
import {
  NEWSLETTER_SUCCESS_MESSAGE,
  NEWSLETTER_UNAVAILABLE_MESSAGE,
  normalizeSourcePath,
} from "@/lib/newsletter";
import {
  addMailchimpTags,
  buildSignupTags,
  getMailchimpConfig,
  upsertMailchimpMember,
} from "@/lib/mailchimp";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

type SubscribePayload = {
  firstName: string;
  lastName: string;
  email: string;
  source: string;
  honeypot: string;
  formStartedAt: string;
};

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

async function readPayload(req: Request): Promise<SubscribePayload> {
  const contentType = req.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const json = (await req.json()) as Record<string, unknown>;
    return {
      firstName: asString(json.firstName),
      lastName: asString(json.lastName),
      email: asString(json.email),
      source: asString(json.source),
      honeypot: asString(json[HONEYPOT_FIELD] ?? json.honeypot),
      formStartedAt: asString(json[FORM_STARTED_AT_FIELD] ?? json.formStartedAt),
    };
  }

  const formData = await req.formData();
  return {
    firstName: asString(formData.get("firstName")),
    lastName: asString(formData.get("lastName")),
    email: asString(formData.get("email")),
    source: asString(formData.get("source")),
    honeypot: asString(formData.get(HONEYPOT_FIELD)),
    formStartedAt: asString(formData.get(FORM_STARTED_AT_FIELD)),
  };
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  let payload: SubscribePayload;
  try {
    payload = await readPayload(req);
  } catch {
    return jsonError("We couldn't read that signup. Please try again.", 400);
  }

  const spamForm = new FormData();
  spamForm.set(HONEYPOT_FIELD, payload.honeypot);
  spamForm.set(FORM_STARTED_AT_FIELD, payload.formStartedAt);
  const spam = checkFormSpamSignals(spamForm);
  if (spam.action === "silent_drop") {
    return NextResponse.json({ message: NEWSLETTER_SUCCESS_MESSAGE });
  }
  if (spam.action === "reject") {
    return jsonError(spam.message, 400);
  }

  const ip = await getClientIp();
  if (isRateLimited(`subscribe:${ip}`)) {
    return jsonError(
      "You're signing up too quickly. Please wait a moment and try again.",
      429
    );
  }

  const validation = subscribeSchema.safeParse({
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    source: payload.source,
  });

  if (!validation.success) {
    const fieldErrors = validation.error.flatten().fieldErrors;
    const message =
      fieldErrors.email?.[0] ||
      fieldErrors.firstName?.[0] ||
      fieldErrors.lastName?.[0] ||
      "Please check your details and try again.";
    return NextResponse.json(
      { error: message, errors: fieldErrors },
      { status: 400 }
    );
  }

  const config = getMailchimpConfig();
  if (!config) {
    return jsonError(NEWSLETTER_UNAVAILABLE_MESSAGE, 503);
  }

  const { firstName, lastName, email } = validation.data;
  const sourcePath = normalizeSourcePath(payload.source);

  try {
    const upsert = await upsertMailchimpMember(config, {
      email,
      firstName,
      lastName,
    });
    if (!upsert.ok) {
      return jsonError(upsert.message, 502);
    }

    await addMailchimpTags(config, upsert.hash, buildSignupTags(sourcePath));

    return NextResponse.json({ message: NEWSLETTER_SUCCESS_MESSAGE });
  } catch (error) {
    console.error("[Subscribe] Mailchimp request failed", error);
    return jsonError(
      "We couldn't add you right now. Please try again in a moment.",
      502
    );
  }
}
