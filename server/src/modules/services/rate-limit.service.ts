import { HttpException, HttpStatus, Injectable, OnModuleDestroy } from "@nestjs/common";
import Redis from "ioredis";

interface RateLimitOptions {
  redisUrl?: string;
  prefix?: string;
}

interface MemoryEntry {
  count: number;
  expiresAt: number;
}

@Injectable()
export class RateLimitService implements OnModuleDestroy {
  private readonly prefix: string;
  private readonly redis?: Redis;
  private readonly memory = new Map<string, MemoryEntry>();
  private readonly cleanupTimer: ReturnType<typeof setInterval>;

  constructor(options: RateLimitOptions = {}) {
    const redisUrl = options.redisUrl ?? process.env.REDIS_URL;
    this.prefix = options.prefix ?? process.env.RATE_LIMIT_PREFIX ?? "personal-website";

    if (redisUrl) {
      this.redis = new Redis(redisUrl, {
        enableOfflineQueue: false,
        lazyConnect: true,
        maxRetriesPerRequest: 1,
      });
      this.redis.on("error", (err) => console.error("Redis error:", err.message));
    }

    // Clean expired in-memory entries every 60 seconds
    this.cleanupTimer = setInterval(() => this.cleanupExpired(), 60_000);
  }

  async assertWithinLimit(key: string, limit: number, windowSeconds: number) {
    const count = this.redis
      ? await this.hitRedis(key, windowSeconds).catch((err) => { console.warn(`[RateLimit] Redis failed for key "${key}", falling back to in-memory:`, err.message); return this.hitMemory(key, windowSeconds); })
      : this.hitMemory(key, windowSeconds);

    if (count > limit) {
      throw new HttpException("请求过于频繁，请稍后再试", HttpStatus.TOO_MANY_REQUESTS);
    }
  }

  async onModuleDestroy() {
    clearInterval(this.cleanupTimer);
    this.redis?.disconnect();
  }

  private async hitRedis(key: string, windowSeconds: number) {
    const redisKey = this.formatKey(key);
    const count = await this.redis!.incr(redisKey);
    if (count === 1) {
      await this.redis!.expire(redisKey, windowSeconds);
    }
    return count;
  }

  private hitMemory(key: string, windowSeconds: number) {
    const now = Date.now();
    const memoryKey = this.formatKey(key);
    const current = this.memory.get(memoryKey);

    if (!current || current.expiresAt <= now) {
      this.memory.set(memoryKey, { count: 1, expiresAt: now + windowSeconds * 1000 });
      return 1;
    }

    current.count += 1;
    return current.count;
  }

  private cleanupExpired() {
    const now = Date.now();
    for (const [key, entry] of this.memory) {
      if (entry.expiresAt <= now) {
        this.memory.delete(key);
      }
    }
  }

  private formatKey(key: string) {
    return `rate-limit:${this.prefix}:${key}`;
  }
}
