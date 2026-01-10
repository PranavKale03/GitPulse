
import { NextRequest, NextResponse } from "next/server";
import redis, { ratelimit, isRedisConfigured } from "@/lib/redis";
import { generateErrorSVG } from "@/lib/svg";

type RouteHandler = (req: NextRequest) => Promise<NextResponse>;

// Middleware for Rate Limiting
export function withRateLimit(handler: RouteHandler): RouteHandler {
    return async (req: NextRequest) => {
        // Bypass in development if standard env vars are missing or explicitly set
        if (process.env.NODE_ENV === "development" && !isRedisConfigured()) {
            console.warn("[GitPulse] Redis not configured, skipping rate limit check.");
            return handler(req);
        }

        if (!isRedisConfigured()) {
            return handler(req);
        }

        const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
        const { success, limit, reset, remaining } = await ratelimit.limit(ip);

        if (!success) {
            const svg = generateErrorSVG(`Rate limit exceeded (${limit}/hour). Try again later.`);
            return new NextResponse(svg, {
                status: 429,
                headers: {
                    "Content-Type": "image/svg+xml",
                    "X-RateLimit-Limit": limit.toString(),
                    "X-RateLimit-Remaining": remaining.toString(),
                    "X-RateLimit-Reset": reset.toString(),
                },
            });
        }

        return handler(req);
    };
}

// Middleware for Caching
export function withCache(handler: RouteHandler): RouteHandler {
    return async (req: NextRequest) => {
        if (process.env.NODE_ENV === "development" && !isRedisConfigured()) {
            // Skip cache in dev without Redis
            return handler(req);
        }

        if (!isRedisConfigured()) {
            return handler(req);
        }

        const cacheKey = `gitpulse:cache:${req.nextUrl.toString()}`;

        try {
            const cached = await redis.get(cacheKey);
            if (cached) {
                return new NextResponse(cached as string, {
                    headers: {
                        "Content-Type": "image/svg+xml",
                        "Cache-Control": "public, max-age=3600, s-maxage=3600",
                        "X-Cache": "HIT",
                    },
                });
            }
        } catch (e) {
            console.warn("Redis cache fetch failed:", e);
        }

        // Execute handler to get fresh data
        const res = await handler(req);

        // If successful, cache the body
        if (res.ok) {
            try {
                const body = await res.text(); // Clone body

                // Cache for 1 hour (3600s)
                await redis.set(cacheKey, body, { ex: 3600 });

                // Return new response since we consumed the stream
                return new NextResponse(body, {
                    status: res.status,
                    headers: {
                        ...Object.fromEntries(res.headers.entries()),
                        "X-Cache": "MISS",
                    }
                });
            } catch (e) {
                console.error("Failed to cache response:", e);
            }
        }

        return res;
    };
}
