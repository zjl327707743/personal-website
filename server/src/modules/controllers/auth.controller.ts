import { Body, Controller, Inject, Post, Req, UnauthorizedException } from "@nestjs/common";
import { ContentService } from "../services/content.service";
import { RateLimitService } from "../services/rate-limit.service";
import { ResponseService } from "../services/response.service";

interface RequestLike {
  ip?: string;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

function clientKey(req: RequestLike) {
  const forwardedFor = req.headers?.["x-forwarded-for"];
  const realIp = req.headers?.["x-real-ip"];
  const raw = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : forwardedFor?.split(",")[0] ?? (Array.isArray(realIp) ? realIp[0] : realIp) ?? req.ip ?? req.socket?.remoteAddress ?? "unknown";
  return raw.replace(/[^a-zA-Z0-9:._-]/g, "").slice(0, 80) || "unknown";
}

@Controller("auth")
export class AuthController {
  constructor(
    @Inject(ContentService)
    private readonly content: ContentService,
    @Inject(RateLimitService)
    private readonly rateLimit: RateLimitService,
    @Inject(ResponseService)
    private readonly response: ResponseService,
  ) {}

  @Post("login")
  async login(@Body() body: { username: string; password: string }, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`auth:login:${clientKey(req)}:${body.username ?? "unknown"}`, 5, 60);
    return this.response.ok(await this.content.login(body.username, body.password));
  }

  @Post("refresh")
  async refresh(@Body() body: { refreshToken: string }) {
    if (!body.refreshToken) throw new UnauthorizedException("缺少刷新令牌");
    return this.response.ok(await this.content.refresh(body.refreshToken));
  }

  @Post("logout")
  async logout(@Body() body: { refreshToken: string }) {
    if (body.refreshToken) {
      await this.content.revokeRefreshToken(body.refreshToken);
    }
    return this.response.ok({ ok: true });
  }
}
