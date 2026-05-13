import { Body, Controller, Inject, Post, Req, UnauthorizedException } from "@nestjs/common";
import { ContentService } from "../services/content.service";
import { ResponseService } from "../services/response.service";

@Controller("auth")
export class AuthController {
  constructor(
    @Inject(ContentService)
    private readonly content: ContentService,
    @Inject(ResponseService)
    private readonly response: ResponseService,
  ) {}

  @Post("login")
  async login(@Body() body: { username: string; password: string }) {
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
