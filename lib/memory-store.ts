
// Simple in-memory store for caching and rate limiting
// WARNING: This is volatile and not shared across serverless function instances.

const rateLimitStore = new Map<string, { count: number; expiresAt: number }>();
const cacheStore = new Map<string, { value: string; expiresAt: number }>();

export const memoryStore = {
    rateLimit: {
        check: async (key: string, limit: number, windowMs: number) => {
            const now = Date.now();
            const record = rateLimitStore.get(key);

            if (!record || now > record.expiresAt) {
                rateLimitStore.set(key, { count: 1, expiresAt: now + windowMs });
                return { success: true, count: 1, remaining: limit - 1 };
            }

            if (record.count >= limit) {
                return { success: false, count: record.count, remaining: 0 };
            }

            record.count++;
            rateLimitStore.set(key, record);
            return { success: true, count: record.count, remaining: limit - record.count };
        }
    },

    cache: {
        get: async (key: string) => {
            const now = Date.now();
            const record = cacheStore.get(key);

            if (!record) return null;
            if (now > record.expiresAt) {
                cacheStore.delete(key);
                return null;
            }

            return record.value;
        },
        set: async (key: string, value: string, ttlSeconds: number) => {
            const now = Date.now();
            cacheStore.set(key, { value, expiresAt: now + (ttlSeconds * 1000) });
        }
    }
};
