import { Body, Controller, Inject, Post, Req, UnauthorizedException, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { ContentService } from "../services/content.service";
import { RateLimitService } from "../services/rate-limit.service";
import { ResponseService } from "../services/response.service";
import { clientKey } from "../utils/client-key";

interface RequestLike {
  ip?: string;
  socket?: { remoteAddress?: string };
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
  async refresh(@Body() body: { refreshToken: string }, @Req() req: RequestLike) {
    if (!body.refreshToken) throw new UnauthorizedException("缺少刷新令牌");
    await this.rateLimit.assertWithinLimit(`auth:refresh:${clientKey(req)}`, 10, 60);
    return this.response.ok(await this.content.refresh(body.refreshToken));
  }

  @Post("logout")
  @UseGuards(JwtAuthGuard)
  async logout(@Body() body: { refreshToken: string }) {
    if (body.refreshToken) {
      await this.content.revokeRefreshToken(body.refreshToken);
    }
    return this.response.ok({ ok: true });
  }
}
