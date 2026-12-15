export const NEWSLETTER_INTERESTS = [
  { id: "tackle-football", label: "Tackle Football" },
  { id: "girls-flag-football", label: "Girls Flag Football" },
  { id: "academies-clinics", label: "Academies & Clinics" },
  { id: "north-moore", label: "North Moore" },
  { id: "volunteering-sponsorship", label: "Volunteering & Sponsorship" },
] as const;

export type NewsletterInterestLabel =
  (typeof NEWSLETTER_INTERESTS)[number]["label"];

export const NEWSLETTER_INTEREST_LABELS: readonly NewsletterInterestLabel[] =
  NEWSLETTER_INTERESTS.map((interest) => interest.label);

export const NEWSLETTER_SUCCESS_MESSAGE =
  "You're in! Watch your inbox for RiseUp news.";

export const NEWSLETTER_UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable";

export const WEBSITE_SIGNUP_TAG = "Website signup";

const ALLOWED_INTERESTS = new Set<string>(NEWSLETTER_INTEREST_LABELS);

export function filterKnownInterests(values: string[]): NewsletterInterestLabel[] {
  const unique = new Set<NewsletterInterestLabel>();
  for (const value of values) {
    const trimmed = value.trim();
    if (ALLOWED_INTERESTS.has(trimmed)) {
      unique.add(trimmed as NewsletterInterestLabel);
    }
  }
  return [...unique];
}

/** Keep source tags short and path-like so they stay usable in Mailchimp. */
export function normalizeSourcePath(raw: unknown): string {
  if (typeof raw !== "string") return "/";
  const path = raw.trim().split(/[?#]/)[0] ?? "/";
  if (!path.startsWith("/") || path.length > 100) return "/";
  if (!/^\/[a-zA-Z0-9/_-]*$/.test(path)) return "/";
  return path.replace(/\/{2,}/g, "/") || "/";
}
