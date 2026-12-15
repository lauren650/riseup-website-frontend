import { NextResponse } from "next/server";
import { FORM_STARTED_AT_FIELD, HONEYPOT_FIELD } from "@/lib/spam-fields";
import { checkFormSpamSignals } from "@/lib/spam-protection";
import { subscribeSchema } from "@/lib/validations/subscribe";
import {
  NEWSLETTER_SUCCESS_MESSAGE,
  NEWSLETTER_UNAVAILABLE_MESSAGE,
  filterKnownInterests,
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
  email: string;
  interests: string[];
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
    const interests = Array.isArray(json.interests)
      ? json.interests.map((item) => asString(item))
      : [];
    return {
      firstName: asString(json.firstName),
      email: asString(json.email),
      interests,
      source: asString(json.source),
      honeypot: asString(json[HONEYPOT_FIELD] ?? json.honeypot),
      formStartedAt: asString(json[FORM_STARTED_AT_FIELD] ?? json.formStartedAt),
    };
  }

  const formData = await req.formData();
  return {
    firstName: asString(formData.get("firstName")),
    email: asString(formData.get("email")),
    interests: formData.getAll("interests").map((item) => asString(item)),
    source: asString(formData.get("source")),
    honeypot: asString(formData.get(HONEYPOT_FIELD)),
    formStartedAt: asString(formData.get(FORM_STARTED_AT_FIELD)),
  };
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  const config = getMailchimpConfig();
  if (!config) {
    return jsonError(NEWSLETTER_UNAVAILABLE_MESSAGE, 503);
  }

  const ip = await getClientIp();
  if (isRateLimited(`subscribe:${ip}`)) {
    return jsonError(
      "You're signing up too quickly. Please wait a moment and try again.",
      429
    );
  }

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

  const validation = subscribeSchema.safeParse({
    firstName: payload.firstName,
    email: payload.email,
    interests: filterKnownInterests(payload.interests),
    source: payload.source,
  });

  if (!validation.success) {
    const fieldErrors = validation.error.flatten().fieldErrors;
    const message =
      fieldErrors.email?.[0] ||
      fieldErrors.firstName?.[0] ||
      "Please check your details and try again.";
    return NextResponse.json(
      { error: message, errors: fieldErrors },
      { status: 400 }
    );
  }

  const { firstName, email, interests } = validation.data;
  const sourcePath = normalizeSourcePath(payload.source);

  try {
    const upsert = await upsertMailchimpMember(config, { email, firstName });
    if (!upsert.ok) {
      return jsonError(upsert.message, 502);
    }

    await addMailchimpTags(
      config,
      upsert.hash,
      buildSignupTags(interests, sourcePath)
    );

    return NextResponse.json({ message: NEWSLETTER_SUCCESS_MESSAGE });
  } catch (error) {
    console.error("[Subscribe] Mailchimp request failed", error);
    return jsonError(
      "We couldn't add you right now. Please try again in a moment.",
      502
    );
  }
}
