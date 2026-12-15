import { createHash } from "crypto";
import { SOURCE_PATH_TAGS, WEBSITE_SIGNUP_TAG } from "@/lib/newsletter";

export type MailchimpConfig = {
  apiKey: string;
  audienceId: string;
  serverPrefix: string;
};

export function getMailchimpConfig(): MailchimpConfig | null {
  const apiKey = process.env.MAILCHIMP_API_KEY?.trim();
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID?.trim();
  if (!apiKey || !audienceId) return null;

  const explicitPrefix = process.env.MAILCHIMP_SERVER_PREFIX?.trim();
  const derivedPrefix = apiKey.includes("-")
    ? apiKey.slice(apiKey.lastIndexOf("-") + 1).trim()
    : "";
  const serverPrefix = explicitPrefix || derivedPrefix;

  if (!serverPrefix) return null;

  return { apiKey, audienceId, serverPrefix };
}

export function subscriberHash(email: string): string {
  return createHash("md5").update(email.toLowerCase()).digest("hex");
}

function mailchimpUrl(config: MailchimpConfig, path: string): string {
  return `https://${config.serverPrefix}.api.mailchimp.com/3.0${path}`;
}

function authorizationHeader(apiKey: string): string {
  const token = Buffer.from(`anystring:${apiKey}`).toString("base64");
  return `Basic ${token}`;
}

async function mailchimpFetch(
  config: MailchimpConfig,
  path: string,
  init: RequestInit
): Promise<{ ok: boolean; status: number; body: unknown }> {
  const response = await fetch(mailchimpUrl(config, path), {
    ...init,
    headers: {
      Authorization: authorizationHeader(config.apiKey),
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

  let body: unknown = null;
  const text = await response.text();
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = { detail: text };
    }
  }

  return { ok: response.ok, status: response.status, body };
}

export async function upsertMailchimpMember(
  config: MailchimpConfig,
  input: { email: string; firstName: string; lastName: string }
): Promise<{ ok: true; hash: string } | { ok: false; message: string }> {
  const hash = subscriberHash(input.email);
  const mergeFields = {
    FNAME: input.firstName,
    LNAME: input.lastName,
  };

  const result = await mailchimpFetch(
    config,
    `/lists/${config.audienceId}/members/${hash}`,
    {
      method: "PUT",
      body: JSON.stringify({
        email_address: input.email,
        status_if_new: "subscribed",
        merge_fields: mergeFields,
      }),
    }
  );

  if (!result.ok) {
    const detail =
      typeof result.body === "object" &&
      result.body !== null &&
      "detail" in result.body &&
      typeof result.body.detail === "string"
        ? result.body.detail
        : null;

    console.error("[Mailchimp] Member upsert failed", {
      status: result.status,
      body: result.body,
    });

    return {
      ok: false,
      message:
        result.status === 400 && detail
          ? "Please enter a valid email and try again."
          : "We couldn't add you right now. Please try again in a moment.",
    };
  }

  return { ok: true, hash };
}

export async function addMailchimpTags(
  config: MailchimpConfig,
  hash: string,
  tags: string[]
): Promise<void> {
  if (tags.length === 0) return;

  const result = await mailchimpFetch(
    config,
    `/lists/${config.audienceId}/members/${hash}/tags`,
    {
      method: "POST",
      body: JSON.stringify({
        tags: tags.map((name) => ({ name, status: "active" })),
      }),
    }
  );

  if (!result.ok) {
    console.error("[Mailchimp] Tag update failed", {
      status: result.status,
      body: result.body,
    });
  }
}

export function buildSignupTags(sourcePath: string): string[] {
  const tags = [WEBSITE_SIGNUP_TAG, `Source: ${sourcePath}`];
  const pageTag = SOURCE_PATH_TAGS[sourcePath];
  if (pageTag) tags.push(pageTag);
  return tags;
}
