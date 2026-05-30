import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { ContentService } from "../services/content.service";
import { ResponseService } from "../services/response.service";

@Controller("admin")
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(
    @Inject(ContentService)
    private readonly content: ContentService,
    @Inject(ResponseService)
    private readonly response: ResponseService,
  ) {}

  // ==================== Profile ====================

  @Get("profile")
  async profile() {
    return this.response.ok(await this.content.profile());
  }

  @Patch("profile")
  async updateProfile(@Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.updateProfile(body));
  }

  // ==================== Posts ====================

  @Get("posts")
  async posts(@Query() query: Record<string, string | undefined>) {
    const result = await this.content.adminListPosts(query);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this.response.page(result.data as any, result.pagination);
  }

  @Post("posts")
  async createPost(@Body() body: Record<string, unknown>, @Req() req: { user?: { sub: string } }) {
    return this.response.ok(await this.content.adminCreatePost(body, req.user!.sub), "文章已创建");
  }

  @Get("posts/:id")
  async getPost(@Param("id") id: string) {
    return this.response.ok(await this.content.adminGetPost(id));
  }

  @Patch("posts/:id")
  async updatePost(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdatePost(id, body), "文章已更新");
  }

  @Delete("posts/:id")
  async deletePost(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeletePost(id), "文章已删除");
  }

  // ==================== Projects ====================

  @Get("projects")
  async projects(@Query() query: Record<string, string | undefined>) {
    return this.response.ok(await this.content.adminListProjects(query));
  }

  @Post("projects")
  async createProject(@Body() body: Record<string, unknown>, @Req() req: { user?: { sub: string } }) {
    return this.response.ok(await this.content.adminCreateProject(body, req.user!.sub), "项目已创建");
  }

  @Get("projects/:id")
  async getProject(@Param("id") id: string) {
    return this.response.ok(await this.content.adminGetProject(id));
  }

  @Patch("projects/:id")
  async updateProject(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateProject(id, body), "项目已更新");
  }

  @Delete("projects/:id")
  async deleteProject(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeleteProject(id), "项目已删除");
  }

  // ==================== Comments ====================

  @Get("comments")
  async comments(@Query() query: Record<string, string | undefined>) {
    return this.response.ok(await this.content.adminListComments(query));
  }

  @Patch("comments/:id")
  async updateComment(@Param("id") id: string, @Body() body: { status: string }) {
    return this.response.ok(await this.content.adminUpdateComment(id, body), "评论已更新");
  }

  @Delete("comments/:id")
  async deleteComment(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeleteComment(id), "评论已删除");
  }

  // ==================== Messages ====================

  @Get("messages")
  async messages(@Query() query: Record<string, string | undefined>) {
    return this.response.ok(await this.content.adminListMessages(query));
  }

  @Patch("messages/:id")
  async updateMessage(@Param("id") id: string, @Body() body: { status: string }) {
    return this.response.ok(await this.content.adminUpdateMessage(id, body), "留言已更新");
  }

  // ==================== Contacts ====================

  @Get("contacts")
  async contacts() {
    return this.response.ok(await this.content.adminListContacts());
  }

  @Patch("contacts/:id")
  async updateContact(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateContact(id, body), "已更新");
  }

  // ==================== Categories ====================

  @Get("categories")
  async categories() {
    return this.response.ok(await this.content.adminListCategories());
  }

  @Post("categories")
  async createCategory(@Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminCreateCategory(body), "分类已创建");
  }

  @Patch("categories/:id")
  async updateCategory(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateCategory(id, body), "分类已更新");
  }

  @Delete("categories/:id")
  async deleteCategory(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeleteCategory(id), "分类已删除");
  }

  // ==================== Tags ====================

  @Get("tags")
  async tags() {
    return this.response.ok(await this.content.adminListTags());
  }

  @Post("tags")
  async createTag(@Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminCreateTag(body), "标签已创建");
  }

  @Patch("tags/:id")
  async updateTag(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateTag(id, body), "标签已更新");
  }

  @Delete("tags/:id")
  async deleteTag(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeleteTag(id), "标签已删除");
  }

  // ==================== Friend Links ====================

  @Get("friend-links")
  async friendLinks() {
    return this.response.ok(await this.content.adminListFriendLinks());
  }

  @Post("friend-links")
  async createFriendLink(@Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminCreateFriendLink(body), "友链已创建");
  }

  @Patch("friend-links/:id")
  async updateFriendLink(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateFriendLink(id, body), "友链已更新");
  }

  @Delete("friend-links/:id")
  async deleteFriendLink(@Param("id") id: string) {
    return this.response.ok(await this.content.adminDeleteFriendLink(id), "友链已删除");
  }

  // ==================== Configs ====================

  @Get("configs")
  async configs() {
    return this.response.ok(await this.content.adminGetConfigs());
  }

  @Patch("configs/batch")
  async updateConfigs(@Body() body: Record<string, unknown>) {
    return this.response.ok(await this.content.adminUpdateConfigs(body), "配置已更新");
  }

  // ==================== Analytics ====================

  @Get("analytics/overview")
  async analyticsOverview() {
    return this.response.ok(await this.content.adminAnalytics());
  }

  @Get("analytics/views")
  async analyticsViews() {
    return this.response.ok({ message: "访问趋势数据" });
  }

  @Get("analytics/popular")
  async analyticsPopular() {
    return this.response.ok({ message: "热门内容数据" });
  }
}
