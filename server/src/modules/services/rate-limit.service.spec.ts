import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { HttpException, HttpStatus } from "@nestjs/common";
import { RateLimitService } from "./rate-limit.service";

describe("RateLimitService", () => {
  it("allows requests within the limit and rejects the next one", async () => {
    const service = new RateLimitService({ redisUrl: "", prefix: "test" });

    await service.assertWithinLimit("contact:127.0.0.1", 2, 60);
    await service.assertWithinLimit("contact:127.0.0.1", 2, 60);

    await assert.rejects(service.assertWithinLimit("contact:127.0.0.1", 2, 60), (error) => {
      assert.ok(error instanceof HttpException);
      assert.equal(error.getStatus(), HttpStatus.TOO_MANY_REQUESTS);
      return true;
    });
  });
});
