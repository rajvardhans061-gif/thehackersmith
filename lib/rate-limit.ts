import crypto from "node:crypto";

type RateBucket = {
  timestamps: number[];
  lastSeen: number;
};

const MAX_BUCKETS = 2000;

const globalRateStore = globalThis as typeof globalThis & {
  __thsChatRateLimit?: Map<string, RateBucket>;
  __thsChatRateSalt?: string;
};

function getRateStore(): Map<string, RateBucket> {
  if (!globalRateStore.__thsChatRateLimit) {
    globalRateStore.__thsChatRateLimit = new Map();
  }
  return globalRateStore.__thsChatRateLimit;
}

function getProcessSalt(): string {
  if (!globalRateStore.__thsChatRateSalt) {
    globalRateStore.__thsChatRateSalt = crypto.randomBytes(16).toString("hex");
  }
  return globalRateStore.__thsChatRateSalt;
}

/**
 * Derives an anonymized per-client key using an ephemeral process-local HMAC
 * so raw IP addresses are not stored in memory.
 */
export function extractRateLimitKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for") || "";
  const firstForwarded = forwardedFor.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  const rawIdentifier = firstForwarded || realIp || "local-client";

  return crypto
    .createHmac("sha256", getProcessSalt())
    .update(rawIdentifier)
    .digest("hex")
    .slice(0, 32);
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  clientKey: string,
  { limit = 12, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {}
): RateLimitResult {
  const store = getRateStore();
  const now = Date.now();
  const cutoff = now - windowMs;

  if (store.size >= MAX_BUCKETS) {
    store.forEach((bucket, key) => {
      if (bucket.lastSeen < cutoff) {
        store.delete(key);
      }
    });
    if (store.size >= MAX_BUCKETS) {
      const oldestKey = store.keys().next().value;
      if (oldestKey) {
        store.delete(oldestKey);
      }
    }
  }

  const existing = store.get(clientKey);
  const activeTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : [];

  if (activeTimestamps.length >= limit) {
    const oldestInWindow = activeTimestamps[0] ?? now;
    const retryAfterMs = Math.max(1000, windowMs - (now - oldestInWindow));
    store.set(clientKey, {
      timestamps: activeTimestamps,
      lastSeen: now,
    });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  activeTimestamps.push(now);
  store.set(clientKey, {
    timestamps: activeTimestamps,
    lastSeen: now,
  });

  return {
    allowed: true,
    remaining: Math.max(0, limit - activeTimestamps.length),
    retryAfterSeconds: 0,
  };
}
