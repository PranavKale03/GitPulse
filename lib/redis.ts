
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL || "http://localhost:8079", // Fallback for types, runtime check below
    token: process.env.UPSTASH_REDIS_REST_TOKEN || "example_token",
});

// Helper to check if redis is configured
export const isRedisConfigured = () => {
    return !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;
}

// Create a rate limiter
// 60 requests per 1 hour per IP
export const ratelimit = new Ratelimit({
    redis: redis,
    limiter: Ratelimit.slidingWindow(60, "1 h"),
    analytics: true,
    prefix: "@gitpulse/ratelimit",
});

export default redis;
