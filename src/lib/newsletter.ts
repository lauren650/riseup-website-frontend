export const NEWSLETTER_SUCCESS_MESSAGE =
  "You're in! Watch your inbox for RiseUp news.";

export const NEWSLETTER_UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable";

export const WEBSITE_SIGNUP_TAG = "Website signup";

/**
 * Extra Mailchimp tags for specific pages. Keys are normalized source paths.
 * Only these allowlisted names are ever sent — clients cannot supply tags.
 */
export const SOURCE_PATH_TAGS: Record<string, string> = {
  "/north-moore": "North Moore",
};

/** Keep source tags short and path-like so they stay usable in Mailchimp. */
export function normalizeSourcePath(raw: unknown): string {
  if (typeof raw !== "string") return "/";
  const path = raw.trim().split(/[?#]/)[0] ?? "/";
  if (!path.startsWith("/") || path.length > 100) return "/";
  if (!/^\/[a-zA-Z0-9/_-]*$/.test(path)) return "/";
  return path.replace(/\/{2,}/g, "/") || "/";
}
