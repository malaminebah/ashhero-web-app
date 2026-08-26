const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 5;

type Bucket = { n: number; reset: number };
const buckets = new Map<string, Bucket>();

/** Best-effort in-memory limiter (per instance). Returns true if the request is allowed. */
export function allowRequest(key: string, max = MAX_HITS, windowMs = WINDOW_MS): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { n: 1, reset: now + windowMs });
    return true;
  }
  if (b.n >= max) return false;
  b.n += 1;
  return true;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
