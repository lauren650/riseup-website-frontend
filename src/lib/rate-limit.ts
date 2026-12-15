import { headers } from "next/headers";

type RateLimitEntry = number[];

const hits = new Map<string, RateLimitEntry>();

const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_MS = 10 * 60 * 1000;

function prune(now: number, windowMs: number) {
  for (const [key, times] of hits) {
    const recent = times.filter((time) => now - time < windowMs);
    if (recent.length === 0) hits.delete(key);
    else hits.set(key, recent);
  }
}

/**
 * In-memory sliding-window limiter. Fine for a simple bot check on a
 * serverless instance; not a global quota.
 */
export function isRateLimited(
  key: string,
  limit = DEFAULT_LIMIT,
  windowMs = DEFAULT_WINDOW_MS
): boolean {
  const now = Date.now();
  if (hits.size > 2000) prune(now, windowMs);

  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function getClientIp(): Promise<string> {
  try {
    const headerList = await headers();
    const forwarded = headerList.get("x-forwarded-for");
    if (forwarded) {
      const ip = forwarded.split(",")[0]?.trim();
      if (ip) return ip;
    }
    return headerList.get("x-real-ip")?.trim() || "unknown";
  } catch {
    return "unknown";
  }
}
