import { Body, Controller, Get, Inject, Param, Post, Query, Req } from "@nestjs/common";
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

@Controller("public")
export class PublicController {
  constructor(
    @Inject(ContentService)
    private readonly content: ContentService,
    @Inject(RateLimitService)
    private readonly rateLimit: RateLimitService,
    @Inject(ResponseService)
    private readonly response: ResponseService,
  ) {}

  @Get("health")
  health() {
    return this.response.ok({ ok: true, service: "personal-website-v2", timestamp: new Date().toISOString() });
  }

  @Get("profile")
  async profile() {
    return this.response.ok(await this.content.profile());
  }

  @Get("posts")
  async posts(@Query() query: Record<string, string | undefined>) {
    const result = await this.content.listPosts(query);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this.response.page(result.data as any, result.pagination);
  }

  @Get("posts/:slug")
  async post(@Param("slug") slug: string) {
    return this.response.ok(await this.content.getPost(slug));
  }

  @Post("posts/:slug/like")
  async likePost(@Param("slug") slug: string, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:like:${clientKey(req)}:${slug}`, 30, 60);
    return this.response.ok(await this.content.likePost(slug));
  }

  @Get("projects")
  async projects(@Query() query: Record<string, string | undefined>) {
    return this.response.ok(await this.content.listProjects(query));
  }

  @Get("projects/:slug")
  async project(@Param("slug") slug: string) {
    return this.response.ok(await this.content.getProject(slug));
  }

  @Get("comments")
  async comments(@Query("postId") postId: string) {
    return this.response.ok(await this.content.commentsForPost(postId));
  }

  @Post("comments")
  async createComment(@Body() body: Record<string, string | null>, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:comment:${clientKey(req)}`, 5, 60);
    return this.response.ok(await this.content.createComment(body), "评论已提交，审核后可见");
  }

  @Get("messages")
  async messages() {
    return this.response.ok(await this.content.messagesList());
  }

  @Post("messages")
  async createMessage(@Body() body: Record<string, string>, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:message:${clientKey(req)}`, 5, 60);
    return this.response.ok(await this.content.createMessage(body), "留言已提交，审核后可见");
  }

  @Post("contact")
  async contact(@Body() body: Record<string, string>, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:contact:${clientKey(req)}`, 3, 300);
    await this.content.createContact(body);
    return this.response.ok({ ok: true }, "联系表单已提交，我会尽快回复");
  }

  @Post("subscribers")
  async subscribers(@Body("email") email: string, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:subscriber:${clientKey(req)}`, 3, 300);
    return this.response.ok(await this.content.createSubscriber(email));
  }

  @Get("subscribers/confirm/:token")
  async confirm(@Param("token") token: string) {
    return this.response.ok(await this.content.confirmSubscriber(token));
  }

  @Get("subscribers/unsubscribe/:token")
  async unsubscribe(@Param("token") token: string) {
    return this.response.ok(await this.content.unsubscribeSubscriber(token));
  }

  @Get("categories")
  async categories() {
    return this.response.ok(await this.content.categories());
  }

  @Get("tags")
  async tags() {
    return this.response.ok(await this.content.tags());
  }

  @Get("stats")
  async stats() {
    return this.response.ok(await this.content.stats());
  }

  @Get("search")
  async search(@Query("q") q: string) {
    return this.response.ok(await this.content.search(q));
  }

  @Post("track-view")
  async trackView(@Body() body: Record<string, string>, @Req() req: RequestLike) {
    await this.rateLimit.assertWithinLimit(`public:track-view:${clientKey(req)}`, 120, 60);
    return this.response.ok(await this.content.trackView(body));
  }

  @Get("friend-links")
  async friendLinks() {
    return this.response.ok(await this.content.friendLinks());
  }
}
