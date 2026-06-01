import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { HttpException, HttpStatus } from "@nestjs/common";
import { RateLimitService } from "./rate-limit.service";

describe("RateLimitService", () => {
  it("allows requests within the limit and rejects the next one", async () => {
    const originalRedisUrl = process.env.REDIS_URL;
    const originalPrefix = process.env.RATE_LIMIT_PREFIX;
    process.env.REDIS_URL = "";
    process.env.RATE_LIMIT_PREFIX = "test";
    const service = new RateLimitService();

    try {
      await service.assertWithinLimit("contact:127.0.0.1", 2, 60);
      await service.assertWithinLimit("contact:127.0.0.1", 2, 60);

      await assert.rejects(service.assertWithinLimit("contact:127.0.0.1", 2, 60), (error) => {
        assert.ok(error instanceof HttpException);
        assert.equal(error.getStatus(), HttpStatus.TOO_MANY_REQUESTS);
        return true;
      });
    } finally {
      await service.onModuleDestroy();
      if (originalRedisUrl === undefined) delete process.env.REDIS_URL;
      else process.env.REDIS_URL = originalRedisUrl;
      if (originalPrefix === undefined) delete process.env.RATE_LIMIT_PREFIX;
      else process.env.RATE_LIMIT_PREFIX = originalPrefix;
    }
  });
});
