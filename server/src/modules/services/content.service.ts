import { Inject, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../../prisma/prisma.service";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

const MOCK = process.env.MOCK_MODE === "true";

export interface MockCategory { id: string; name: string; slug: string; description: string; color: string }
export interface MockTag { id: string; name: string; slug: string; color: string }
interface MockPost { id: string; title: string; slug: string; excerpt: string; content: string; coverImageUrl: string; categoryId: string; tagIds: string[]; status: string; isFeatured: boolean; allowComment: boolean; viewCount: number; likeCount: number; commentCount: number; readingTime: number; publishedAt: string | null }
interface MockProject { id: string; title: string; slug: string; description: string; type: string; coverImageUrl: string; screenshots: Array<{ url: string; caption: string }>; techStack: string[]; features: string[]; highlights: Array<{ title: string; content: string }>; demoUrl: string | null; githubUrl: string | null; isFeatured: boolean; viewCount: number }
export interface MockComment { id: string; postId: string; parentId: string | null; authorName: string; authorEmail: string; authorAvatar: string; content: string; status: string; likeCount: number; createdAt: string }
export interface MockMessage { id: string; authorName: string; content: string; status: string; likeCount: number; createdAt: string }
export interface MockFriendLink { id: string; name: string; url: string; avatarUrl: string | null; description: string; status: string }
interface MockData {
  profile: { fullName: string; jobTitle: string; rotatingTitles: string[]; subtitle: string; bio: string; location: string; avatarUrl: string; resumeUrl: string; socialLinks: Record<string, string>; skills: Array<{ id: string; name: string; category: string; level: number; color: string }>; experiences: Array<{ id: string; type: string; organization: string; role: string; period: string; description: string; highlights: string[] }> }
  categories: MockCategory[]; tags: MockTag[]; posts: MockPost[]; projects: MockProject[]; comments: MockComment[]; messages: MockMessage[]; friendLinks: MockFriendLink[]
}

function makeMockData(): MockData {
  const cover = "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80";
  return {
    profile: {
      fullName: "Carlo Zhao", jobTitle: "Full-Stack Developer",
      rotatingTitles: ["Full-Stack Developer", "Open Source Enthusiast", "AI Tooling Builder"],
      subtitle: "我构建能让人眼前一亮的数字产品",
      bio: "我关注产品、工程与体验的交叉点，擅长用 React、Node.js、PostgreSQL 和云原生工具构建可靠、优雅、可持续演进的系统。",
      location: "Shanghai, China",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      resumeUrl: "/resume.pdf",
      socialLinks: { github: "https://github.com/zjl327707743", linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
      skills: [
        { id: "s1", name: "React", category: "frontend", level: 95, color: "#61dafb" },
        { id: "s2", name: "TypeScript", category: "frontend", level: 92, color: "#3178c6" },
        { id: "s3", name: "NestJS", category: "backend", level: 88, color: "#e0234e" },
        { id: "s4", name: "PostgreSQL", category: "database", level: 84, color: "#4169e1" },
        { id: "s5", name: "Docker", category: "devops", level: 80, color: "#2496ed" },
        { id: "s6", name: "Prisma", category: "tools", level: 86, color: "#2d3748" },
      ],
      experiences: [
        { id: "e1", type: "work", organization: "Product Lab", role: "全栈工程师", period: "2024 - 现在", description: "负责从产品原型到后端架构、前端体验和部署运维的完整闭环。", highlights: ["搭建可复用设计系统", "建立 API 标准与权限模型", "推动性能与可观测性优化"] },
        { id: "e2", type: "education", organization: "计算机科学", role: "本科", period: "2020 - 2024", description: "主修计算机科学与技术，辅修产品设计。", highlights: ["GPA 3.8", "优秀毕业设计"] },
      ],
    },
    categories: [
      { id: "c1", name: "技术", slug: "tech", description: "工程实践与架构", color: "#6366f1" },
      { id: "c2", name: "生活", slug: "life", description: "生活观察与随笔", color: "#10b981" },
      { id: "c3", name: "随笔", slug: "essays", description: "长期主义与思考", color: "#f59e0b" },
    ],
    tags: [
      { id: "t1", name: "React", slug: "react", color: "#61dafb" },
      { id: "t2", name: "TypeScript", slug: "typescript", color: "#3178c6" },
      { id: "t3", name: "Node.js", slug: "nodejs", color: "#339933" },
      { id: "t4", name: "PostgreSQL", slug: "postgresql", color: "#4169e1" },
      { id: "t5", name: "性能优化", slug: "performance", color: "#f59e0b" },
    ],
    posts: [
      { id: "p1", title: "React 19 新特性深度解析：从虚拟 DOM 到 RSC", slug: "react-19-rsc", excerpt: "系统梳理 React 19 在异步渲染、Server Components 与工程性能上的关键变化。", content: "# React 19 新特性深度解析\n\n## 项目概述\n\nReact 19 让数据获取、服务端组件与交互反馈更自然。\n\n## 实现方案\n\n```ts\nconst action = async () => 'done';\n```\n\n## 结果\n\n减少客户端 JavaScript，提升首屏体验。", coverImageUrl: cover, categoryId: "c1", tagIds: ["t1", "t2", "t5"], status: "published", isFeatured: true, allowComment: true, viewCount: 1234, likeCount: 89, commentCount: 8, readingTime: 12, publishedAt: "2026-05-10" },
      { id: "p2", title: "个人网站 V2.0 的全栈架构复盘", slug: "personal-website-v2-architecture", excerpt: "从 Vite React 到 NestJS、PostgreSQL、Redis、Docker 的完整架构拆解。", content: "# 个人网站 V2.0 的全栈架构复盘\n\n## 项目概述\n\n核心是前后端分离、内容可管理、数据可观测。\n\n## 实现方案\n\nAPI 采用 RESTful，后台采用 JWT。\n\n## 结果\n\n后续可以逐步扩展评论、订阅和数据看板。", coverImageUrl: cover, categoryId: "c1", tagIds: ["t2", "t3", "t4"], status: "published", isFeatured: true, allowComment: true, viewCount: 856, likeCount: 64, commentCount: 5, readingTime: 8, publishedAt: "2026-05-12" },
    ],
    projects: [
      { id: "proj1", title: "CloudFlow — 云端协作平台", slug: "cloudflow", description: "面向远程团队的实时协作、白板、任务管理与 AI 辅助工作台。", type: "commercial", coverImageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80", screenshots: [{ url: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80", caption: "协作工作台" }], techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSocket"], features: ["实时多人协作白板", "任务看板", "视频会议集成", "AI 辅助内容生成"], highlights: [{ title: "低延迟协作", content: "通过事件溯源与增量同步降低协作延迟。" }], demoUrl: "https://example.com", githubUrl: "https://github.com/zjl327707743", isFeatured: true, viewCount: 436 },
    ],
    comments: [
      { id: "cm1", postId: "p1", parentId: null, authorName: "Visitor", authorEmail: "v@e.com", authorAvatar: "https://www.gravatar.com/avatar/000?d=mp", content: "写得很清晰，期待后续分享。", status: "approved", likeCount: 3, createdAt: "2026-05-12" },
    ],
    messages: [
      { id: "m1", authorName: "Old Friend", content: "网站升级很有质感，继续加油。", status: "approved", likeCount: 5, createdAt: "2026-05-12" },
    ],
    friendLinks: [
      { id: "fl1", name: "Anthony Fu", url: "https://antfu.me", avatarUrl: null, description: "Vue/Vite 核心团队成员", status: "approved" },
      { id: "fl2", name: "Lee Robinson", url: "https://leerob.io", avatarUrl: null, description: "Vercel VP of Product", status: "approved" },
    ],
  };
}

@Injectable()
export class ContentService {
  private mock = makeMockData();
  private passwordHash = bcrypt.hashSync("changeme", 12);
  private mockRefreshTokens: Array<{ token: string; expiresAt: Date; revokedAt: Date | null }> = [];

  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,
    @Inject(JwtService)
    private readonly jwt: JwtService,
  ) {}

  // ==================== Auth ====================

  async login(username: string, password: string) {
    if (MOCK) {
      if (username !== "carlo" || !(await bcrypt.compare(password, this.passwordHash)))
        throw new UnauthorizedException("用户名或密码错误");
      const accessToken = await this.jwt.signAsync({ sub: "admin-1", role: "admin" });
      const refreshTokenValue = crypto.randomBytes(48).toString("hex");
      this.mockRefreshTokens.push({ token: refreshTokenValue, expiresAt: new Date(Date.now() + 7 * 86400000), revokedAt: null });
      return { accessToken, refreshToken: refreshTokenValue, user: { id: "admin-1", username: "carlo", displayName: "Carlo Zhao", role: "admin" as const } };
    }
    const admin = await this.prisma.admin.findUnique({ where: { username } });
    if (!admin || admin.status !== "active") throw new UnauthorizedException("用户名或密码错误");
    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) throw new UnauthorizedException("用户名或密码错误");
    await this.prisma.admin.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });
    const accessToken = await this.jwt.signAsync({ sub: admin.id, role: admin.role });
    const rtVal = crypto.randomBytes(48).toString("hex");
    await this.prisma.refreshToken.create({ data: { adminId: admin.id, token: rtVal, expiresAt: new Date(Date.now() + 7 * 86400000) } });
    return { accessToken, refreshToken: rtVal, user: { id: admin.id, username: admin.username, displayName: admin.displayName, role: admin.role as "admin" | "editor" } };
  }

  async refresh(token: string) {
    if (MOCK) {
      const rec = this.mockRefreshTokens.find((t) => t.token === token && !t.revokedAt && t.expiresAt > new Date());
      if (!rec) throw new UnauthorizedException("刷新令牌无效或已过期");
      rec.revokedAt = new Date();
      const rtVal = crypto.randomBytes(48).toString("hex");
      this.mockRefreshTokens.push({ token: rtVal, expiresAt: new Date(Date.now() + 7 * 86400000), revokedAt: null });
      return { accessToken: await this.jwt.signAsync({ sub: "admin-1", role: "admin" }), refreshToken: rtVal, user: { id: "admin-1", username: "carlo", displayName: "Carlo Zhao", role: "admin" as const } };
    }
    const rec = await this.prisma.refreshToken.findUnique({ where: { token }, include: { admin: true } });
    if (!rec || rec.revokedAt || rec.expiresAt < new Date()) throw new UnauthorizedException("刷新令牌无效或已过期");
    await this.prisma.refreshToken.update({ where: { id: rec.id }, data: { revokedAt: new Date() } });
    const rtVal = crypto.randomBytes(48).toString("hex");
    await this.prisma.refreshToken.create({ data: { adminId: rec.admin.id, token: rtVal, expiresAt: new Date(Date.now() + 7 * 86400000) } });
    return { accessToken: await this.jwt.signAsync({ sub: rec.admin.id, role: rec.admin.role }), refreshToken: rtVal, user: { id: rec.admin.id, username: rec.admin.username, displayName: rec.admin.displayName, role: rec.admin.role as "admin" | "editor" } };
  }

  async revokeRefreshToken(token: string) {
    if (MOCK) { const rec = this.mockRefreshTokens.find((t) => t.token === token); if (rec) rec.revokedAt = new Date(); return; }
    const rec = await this.prisma.refreshToken.findUnique({ where: { token } });
    if (rec) await this.prisma.refreshToken.update({ where: { id: rec.id }, data: { revokedAt: new Date() } });
  }

  // ==================== Profile ====================

  async profile() { return MOCK ? this.mock.profile : this.dbProfile(); }

  private async dbProfile() {
    const profile = await this.prisma.profile.findFirst({ include: { skills: { orderBy: { sortOrder: "asc" } }, experiences: { orderBy: { sortOrder: "asc" } } } });
    if (!profile) return { fullName: "Carlo Zhao", jobTitle: "Full-Stack Developer", rotatingTitles: ["Full-Stack Developer"], subtitle: "", bio: "", location: "", avatarUrl: "", resumeUrl: "", socialLinks: {}, skills: [], experiences: [] };
    return {
      fullName: profile.fullName, jobTitle: profile.jobTitle, rotatingTitles: profile.rotatingTitles as string[],
      subtitle: profile.subtitle ?? "", bio: profile.bio ?? "", location: profile.location ?? "",
      avatarUrl: profile.avatarUrl ?? "", resumeUrl: profile.resumeUrl ?? "", socialLinks: profile.socialLinks as Record<string, string>,
      skills: profile.skills.map((s) => ({ id: s.id, name: s.name, category: s.category, level: s.level, color: s.color ?? "#6366f1" })),
      experiences: profile.experiences.map((e) => ({ id: e.id, type: e.type, organization: e.organization, role: e.role,
        period: `${e.startDate.toISOString().split("T")[0]}${e.endDate ? " - " + e.endDate.toISOString().split("T")[0] : " - 现在"}`,
        description: e.description ?? "", highlights: e.highlights as string[] })),
    };
  }

  async updateProfile(data: Record<string, unknown>) {
    if (MOCK) return { ...this.mock.profile, ...data };
    const existing = await this.prisma.profile.findFirst();
    if (!existing) throw new NotFoundException("Profile not found");
    return this.prisma.profile.update({ where: { id: existing.id }, data: { fullName: data.fullName as string | undefined, jobTitle: data.jobTitle as string | undefined, subtitle: data.subtitle as string | undefined, bio: data.bio as string | undefined, location: data.location as string | undefined, avatarUrl: data.avatarUrl as string | undefined, socialLinks: data.socialLinks as object | undefined } });
  }

  // ==================== Posts ====================

  async listPosts(query: Record<string, string | undefined>) {
    if (MOCK) return this.mockList(this.mock.posts.filter((p) => p.status === "published"), query);
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 50);
    const where: Record<string, unknown> = { status: "published", deletedAt: null };
    if (query.category) where.category = { slug: query.category };
    if (query.tag) { const tags = query.tag.split(","); where.tags = { some: { tag: { slug: { in: tags } } } }; }
    if (query.search) { where.OR = [{ title: { contains: query.search, mode: "insensitive" } }, { excerpt: { contains: query.search, mode: "insensitive" } }]; }
    const orderBy: Record<string, string> = query.sort === "views" ? { viewCount: "desc" } : { publishedAt: "desc" };
    const [total, posts] = await Promise.all([this.prisma.post.count({ where }), this.prisma.post.findMany({ where, orderBy, skip: (page - 1) * limit, take: limit, include: { category: true, tags: { include: { tag: true } } } })]);
    return { data: posts.map((p) => this.formatPost(p)), pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
  }

  async getPost(slug: string) {
    if (MOCK) { const post = this.mock.posts.find((p) => p.slug === slug && p.status === "published"); if (!post) throw new NotFoundException("文章不存在"); post.viewCount += 1; const idx = this.mock.posts.indexOf(post); return { post: this.formatMockPost(post), prevPost: idx < this.mock.posts.length - 1 ? { title: this.mock.posts[idx + 1].title, slug: this.mock.posts[idx + 1].slug } : null, nextPost: idx > 0 ? { title: this.mock.posts[idx - 1].title, slug: this.mock.posts[idx - 1].slug } : null }; }
    const post = await this.prisma.post.findUnique({ where: { slug }, include: { category: true, tags: { include: { tag: true } } } });
    if (!post || post.status !== "published" || post.deletedAt) throw new NotFoundException("文章不存在");
    await this.prisma.post.update({ where: { id: post.id }, data: { viewCount: { increment: 1 } } }); post.viewCount += 1;
    const [prev, next] = await Promise.all([
      this.prisma.post.findFirst({ where: { status: "published", deletedAt: null, publishedAt: { lt: post.publishedAt! } }, orderBy: { publishedAt: "desc" }, select: { title: true, slug: true } }),
      this.prisma.post.findFirst({ where: { status: "published", deletedAt: null, publishedAt: { gt: post.publishedAt! } }, orderBy: { publishedAt: "asc" }, select: { title: true, slug: true } }),
    ]);
    return { post: this.formatPost(post), prevPost: prev, nextPost: next };
  }

  async likePost(slug: string, ip?: string) {
    if (MOCK) { const post = this.mock.posts.find((p) => p.slug === slug); if (!post) throw new NotFoundException("文章不存在"); post.likeCount += 1; return { likeCount: post.likeCount }; }
    const post = await this.prisma.post.findUnique({ where: { slug } }); if (!post) throw new NotFoundException("文章不存在");
    const ipHash = ip ? crypto.createHash("sha256").update(ip).digest("hex") : "anonymous";
    const existing = await this.prisma.postLike.findUnique({ where: { postId_ipHash: { postId: post.id, ipHash } } });
    if (existing) return { likeCount: post.likeCount, alreadyLiked: true };
    await this.prisma.$transaction([
      this.prisma.postLike.create({ data: { postId: post.id, ipHash } }),
      this.prisma.post.update({ where: { id: post.id }, data: { likeCount: { increment: 1 } } }),
    ]);
    return { likeCount: post.likeCount + 1 };
  }

  // ==================== Projects ====================

  async listProjects(query: Record<string, string | undefined>) {
    if (MOCK) { let result = [...this.mock.projects]; if (query.type) result = result.filter((p) => p.type === query.type); return result.map((p) => this.formatMockProject(p)); }
    const where: Record<string, unknown> = { deletedAt: null }; if (query.type) where.type = query.type;
    const projects = await this.prisma.project.findMany({ where, orderBy: { sortOrder: "asc" }, include: { tags: { include: { tag: true } } } });
    return projects.map((p) => this.formatProject(p));
  }

  async getProject(slug: string) {
    if (MOCK) { const proj = this.mock.projects.find((p) => p.slug === slug); if (!proj) throw new NotFoundException("项目不存在"); proj.viewCount += 1; return this.formatMockProject(proj); }
    const proj = await this.prisma.project.findUnique({ where: { slug }, include: { tags: { include: { tag: true } } } });
    if (!proj || proj.deletedAt) throw new NotFoundException("项目不存在");
    await this.prisma.project.update({ where: { id: proj.id }, data: { viewCount: { increment: 1 } } }); proj.viewCount += 1;
    return this.formatProject(proj);
  }

  // ==================== Categories & Tags ====================

  async categories() { return MOCK ? this.mock.categories : this.prisma.category.findMany({ orderBy: { sortOrder: "asc" } }); }
  async tags() { return MOCK ? this.mock.tags : this.prisma.tag.findMany({ orderBy: { name: "asc" } }); }

  // ==================== Comments ====================

  async commentsForPost(postId: string) {
    if (MOCK) return this.mock.comments.filter((c) => c.postId === postId && c.status === "approved");
    return this.prisma.comment.findMany({ where: { postId, status: "approved", deletedAt: null }, orderBy: { createdAt: "asc" } });
  }

  async createComment(payload: Record<string, string | null>, meta?: { ip?: string; userAgent?: string }) {
    if (MOCK) { const c = { id: `cm-${Date.now()}`, postId: String(payload.postId), parentId: payload.parentId ?? null, authorName: String(payload.authorName), authorEmail: String(payload.authorEmail), authorAvatar: `https://www.gravatar.com/avatar/${crypto.createHash("md5").update(String(payload.authorEmail).trim().toLowerCase()).digest("hex")}?d=mp`, content: String(payload.content), status: "pending" as const, likeCount: 0, createdAt: new Date().toISOString() }; this.mock.comments.push(c); return c; }
    return this.prisma.comment.create({ data: { postId: String(payload.postId), parentId: payload.parentId ?? null, authorName: String(payload.authorName), authorEmail: String(payload.authorEmail), authorAvatar: `https://www.gravatar.com/avatar/${crypto.createHash("md5").update(String(payload.authorEmail).trim().toLowerCase()).digest("hex")}?d=mp`, content: String(payload.content), status: "pending", ipAddress: meta?.ip ?? null, userAgent: meta?.userAgent ?? null } });
  }

  // ==================== Messages ====================

  async messagesList() {
    if (MOCK) return this.mock.messages.filter((m) => m.status === "approved");
    return this.prisma.message.findMany({ where: { status: "approved", deletedAt: null }, orderBy: { createdAt: "desc" } });
  }

  async createMessage(payload: Record<string, string>, meta?: { ip?: string; userAgent?: string }) {
    if (MOCK) { const m = { id: `m-${Date.now()}`, authorName: payload.authorName, content: payload.content, status: "pending" as const, likeCount: 0, createdAt: new Date().toISOString() }; this.mock.messages.push(m); return m; }
    return this.prisma.message.create({ data: { authorName: payload.authorName, authorEmail: payload.authorEmail ?? null, content: payload.content, status: "pending", ipAddress: meta?.ip ?? null, userAgent: meta?.userAgent ?? null } });
  }

  // ==================== Contact & Search & Stats ====================

  async createContact(payload: Record<string, string>, meta?: { ip?: string; userAgent?: string }) {
    if (MOCK) return { id: "ct-1", name: payload.name, email: payload.email, subject: payload.subject, message: payload.message };
    return this.prisma.contactSubmission.create({ data: { name: payload.name, email: payload.email, subject: payload.subject, message: payload.message, ipAddress: meta?.ip ?? null, userAgent: meta?.userAgent ?? null } });
  }

  async search(q = "") {
    if (MOCK) { const kw = q.toLowerCase(); return [...this.mock.posts.filter((p) => JSON.stringify(p).toLowerCase().includes(kw)).map((p) => ({ ...this.formatMockPost(p), _type: "post" })), ...this.mock.projects.filter((p) => JSON.stringify(p).toLowerCase().includes(kw)).map((p) => ({ ...this.formatMockProject(p), _type: "project" }))]; }
    const [posts, projects] = await Promise.all([
      this.prisma.post.findMany({ where: { status: "published", deletedAt: null, OR: [{ title: { contains: q, mode: "insensitive" } }, { excerpt: { contains: q, mode: "insensitive" } }, { content: { contains: q, mode: "insensitive" } }] }, take: 10, include: { category: true, tags: { include: { tag: true } } } }),
      this.prisma.project.findMany({ where: { deletedAt: null, OR: [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }] }, take: 10, include: { tags: { include: { tag: true } } } }),
    ]);
    return [...posts.map((p) => ({ ...this.formatPost(p), _type: "post" })), ...projects.map((p) => ({ ...this.formatProject(p), _type: "project" }))];
  }

  async stats() {
    if (MOCK) return { totalViews: this.mock.posts.reduce((s, p) => s + p.viewCount, 0) + this.mock.projects.reduce((s, p) => s + p.viewCount, 0), totalPosts: this.mock.posts.filter((p) => p.status === "published").length, totalComments: this.mock.comments.length, totalProjects: this.mock.projects.length, totalMessages: this.mock.messages.filter((m) => m.status === "approved").length, subscribers: 128, popularPosts: this.mock.posts.map((p) => ({ title: p.title, slug: p.slug, views: p.viewCount })), viewsTrend: [{ day: "05-06", views: 120 }, { day: "05-07", views: 188 }, { day: "05-08", views: 242 }, { day: "05-09", views: 310 }, { day: "05-10", views: 408 }, { day: "05-11", views: 389 }, { day: "05-12", views: 512 }] };
    const [tp, tpr, tc, tm, pv, prv] = await Promise.all([this.prisma.post.count({ where: { status: "published", deletedAt: null } }), this.prisma.project.count({ where: { deletedAt: null } }), this.prisma.comment.count({ where: { status: "approved", deletedAt: null } }), this.prisma.message.count({ where: { status: "approved", deletedAt: null } }), this.prisma.post.aggregate({ _sum: { viewCount: true }, where: { status: "published" } }), this.prisma.project.aggregate({ _sum: { viewCount: true }, where: { deletedAt: null } })]);
    const popular = await this.prisma.post.findMany({ where: { status: "published", deletedAt: null }, orderBy: { viewCount: "desc" }, take: 5, select: { title: true, slug: true, viewCount: true } });
    return { totalViews: (pv._sum.viewCount ?? 0) + (prv._sum.viewCount ?? 0), totalPosts: tp, totalComments: tc, totalProjects: tpr, totalMessages: tm, subscribers: await this.prisma.subscriber.count({ where: { status: "active" } }), popularPosts: popular.map((p) => ({ title: p.title, slug: p.slug, views: p.viewCount })), viewsTrend: [] };
  }

  // ==================== Admin CRUD (mock passthrough) ====================

  async adminListPosts(query: Record<string, string | undefined>) {
    if (MOCK) return this.mockList(this.mock.posts, query);
    const page = Math.max(Number(query.page ?? 1), 1); const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 50);
    const where: Record<string, unknown> = { deletedAt: null }; if (query.status) where.status = query.status; if (query.search) where.OR = [{ title: { contains: query.search, mode: "insensitive" } }];
    const [total, posts] = await Promise.all([this.prisma.post.count({ where }), this.prisma.post.findMany({ where, orderBy: { updatedAt: "desc" }, skip: (page - 1) * limit, take: limit, include: { category: true, tags: { include: { tag: true } } } })]);
    return { data: posts.map((p) => this.formatPost(p)), pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
  }

  async adminGetPost(id: string) {
    if (MOCK) { const p = this.mock.posts.find((p) => p.id === id); if (!p) throw new NotFoundException("文章不存在"); return this.formatMockPost(p); }
    const post = await this.prisma.post.findUnique({ where: { id }, include: { category: true, tags: { include: { tag: true } } } }); if (!post) throw new NotFoundException("文章不存在"); return this.formatPost(post);
  }

  async adminCreatePost(data: Record<string, unknown>, adminId: string) {
    if (MOCK) { const p = { id: `p-${Date.now()}`, title: String(data.title), slug: (data.slug as string) || this.generateSlug(String(data.title)), excerpt: (data.excerpt as string) ?? null, content: String(data.content ?? ""), coverImageUrl: (data.coverImageUrl as string) ?? null, categoryId: (data.categoryId as string) ?? "c1", tagIds: (data.tagIds as string[]) ?? [], status: (data.status as string) ?? "draft", isFeatured: Boolean(data.isFeatured), allowComment: data.allowComment !== false, viewCount: 0, likeCount: 0, commentCount: 0, readingTime: Math.ceil(String(data.content ?? "").length / 500), publishedAt: data.status === "published" ? new Date().toISOString() : null } as MockPost; this.mock.posts.unshift(p); return this.formatMockPost(p); }
    let slug = (data.slug as string) || this.generateSlug(String(data.title)); const existing = await this.prisma.post.findUnique({ where: { slug } }); if (existing) slug = `${slug}-${Date.now()}`;
    const tagIds = (data.tagIds as string[]) ?? [];
    return this.formatPost(await this.prisma.post.create({ data: { authorId: adminId, categoryId: (data.categoryId as string) ?? null, title: String(data.title), slug, excerpt: (data.excerpt as string) ?? null, content: String(data.content ?? ""), coverImageUrl: (data.coverImageUrl as string) ?? null, status: (data.status as string) ?? "draft", isFeatured: Boolean(data.isFeatured), allowComment: data.allowComment !== false, readingTime: Math.ceil(String(data.content ?? "").length / 500), publishedAt: data.status === "published" ? new Date() : null, tags: tagIds.length > 0 ? { create: tagIds.map((tid) => ({ tagId: tid })) } : undefined }, include: { category: true, tags: { include: { tag: true } } } }));
  }

  async adminUpdatePost(id: string, data: Record<string, unknown>) {
    if (MOCK) { const p = this.mock.posts.find((p) => p.id === id); if (!p) throw new NotFoundException("文章不存在"); if (data.title !== undefined) p.title = String(data.title); if (data.content !== undefined) p.content = String(data.content); if (data.status !== undefined) p.status = data.status as string; return this.formatMockPost(p); }
    const existing = await this.prisma.post.findUnique({ where: { id } }); if (!existing) throw new NotFoundException("文章不存在");
    const tagIds = data.tagIds as string[] | undefined; if (tagIds !== undefined) { await this.prisma.postTag.deleteMany({ where: { postId: id } }); if (tagIds.length > 0) await this.prisma.postTag.createMany({ data: tagIds.map((tid) => ({ postId: id, tagId: tid })) }); }
    const upd: Record<string, unknown> = {}; if (data.title !== undefined) upd.title = String(data.title); if (data.slug !== undefined) upd.slug = String(data.slug); if (data.excerpt !== undefined) upd.excerpt = data.excerpt as string | null; if (data.content !== undefined) { upd.content = String(data.content); upd.readingTime = Math.ceil(String(data.content).length / 500); } if (data.coverImageUrl !== undefined) upd.coverImageUrl = data.coverImageUrl as string | null; if (data.status !== undefined) { upd.status = String(data.status); if (data.status === "published" && !existing.publishedAt) upd.publishedAt = new Date(); } if (data.isFeatured !== undefined) upd.isFeatured = Boolean(data.isFeatured); if (data.allowComment !== undefined) upd.allowComment = Boolean(data.allowComment); if (data.categoryId !== undefined) upd.categoryId = data.categoryId as string | null;
    return this.formatPost(await this.prisma.post.update({ where: { id }, data: upd, include: { category: true, tags: { include: { tag: true } } } }));
  }

  async adminDeletePost(id: string) { if (MOCK) return { deleted: true }; await this.prisma.post.update({ where: { id }, data: { deletedAt: new Date() } }); return { deleted: true }; }

  async adminListProjects(query: Record<string, string | undefined>) {
    if (MOCK) { let r = [...this.mock.projects]; if (query.type) r = r.filter((p) => p.type === query.type); return r.map((p) => this.formatMockProject(p)); }
    const where: Record<string, unknown> = { deletedAt: null }; if (query.type) where.type = query.type;
    return (await this.prisma.project.findMany({ where, orderBy: { sortOrder: "asc" }, include: { tags: { include: { tag: true } } } })).map((p) => this.formatProject(p));
  }

  async adminGetProject(id: string) {
    if (MOCK) { const p = this.mock.projects.find((p) => p.id === id); if (!p) throw new NotFoundException("项目不存在"); return this.formatMockProject(p); }
    const p = await this.prisma.project.findUnique({ where: { id }, include: { tags: { include: { tag: true } } } }); if (!p) throw new NotFoundException("项目不存在"); return this.formatProject(p);
  }

  async adminCreateProject(data: Record<string, unknown>, adminId: string) {
    if (MOCK) { const p = { id: `proj-${Date.now()}`, title: String(data.title), slug: (data.slug as string) || this.generateSlug(String(data.title)), description: String(data.description ?? ""), type: (data.type as string) ?? "personal", coverImageUrl: (data.coverImageUrl as string) ?? null, screenshots: [], techStack: (data.techStack as string[]) ?? [], features: (data.features as string[]) ?? [], highlights: (data.highlights as Array<{ title: string; content: string }>) ?? [], demoUrl: (data.demoUrl as string) ?? null, githubUrl: (data.githubUrl as string) ?? null, isFeatured: Boolean(data.isFeatured), viewCount: 0 } as MockProject; this.mock.projects.push(p); return this.formatMockProject(p); }
    let slug = (data.slug as string) || this.generateSlug(String(data.title)); const ex = await this.prisma.project.findUnique({ where: { slug } }); if (ex) slug = `${slug}-${Date.now()}`;
    const tagIds = (data.tagIds as string[]) ?? [];
    return this.formatProject(await this.prisma.project.create({ data: { authorId: adminId, title: String(data.title), slug, description: String(data.description ?? ""), type: String(data.type ?? "personal"), coverImageUrl: (data.coverImageUrl as string) ?? null, techStack: (data.techStack as object) ?? [], features: (data.features as object) ?? [], highlights: (data.highlights as object) ?? [], demoUrl: (data.demoUrl as string) ?? null, githubUrl: (data.githubUrl as string) ?? null, isFeatured: Boolean(data.isFeatured), tags: tagIds.length > 0 ? { create: tagIds.map((tid) => ({ tagId: tid })) } : undefined }, include: { tags: { include: { tag: true } } } }));
  }

  async adminUpdateProject(id: string, data: Record<string, unknown>) {
    if (MOCK) { const p = this.mock.projects.find((p) => p.id === id); if (!p) throw new NotFoundException("项目不存在"); if (data.title !== undefined) p.title = String(data.title); return this.formatMockProject(p); }
    const ex = await this.prisma.project.findUnique({ where: { id } }); if (!ex) throw new NotFoundException("项目不存在");
    const tagIds = data.tagIds as string[] | undefined; if (tagIds !== undefined) { await this.prisma.projectTag.deleteMany({ where: { projectId: id } }); if (tagIds.length > 0) await this.prisma.projectTag.createMany({ data: tagIds.map((tid) => ({ projectId: id, tagId: tid })) }); }
    const upd: Record<string, unknown> = {}; if (data.title !== undefined) upd.title = String(data.title); if (data.slug !== undefined) upd.slug = String(data.slug); if (data.description !== undefined) upd.description = String(data.description); if (data.type !== undefined) upd.type = String(data.type); if (data.coverImageUrl !== undefined) upd.coverImageUrl = data.coverImageUrl as string | null; if (data.techStack !== undefined) upd.techStack = data.techStack as object; if (data.features !== undefined) upd.features = data.features as object; if (data.highlights !== undefined) upd.highlights = data.highlights as object; if (data.demoUrl !== undefined) upd.demoUrl = data.demoUrl as string | null; if (data.githubUrl !== undefined) upd.githubUrl = data.githubUrl as string | null; if (data.isFeatured !== undefined) upd.isFeatured = Boolean(data.isFeatured); if (data.status !== undefined) upd.status = String(data.status);
    return this.formatProject(await this.prisma.project.update({ where: { id }, data: upd, include: { tags: { include: { tag: true } } } }));
  }

  async adminDeleteProject(id: string) { if (MOCK) return { deleted: true }; await this.prisma.project.update({ where: { id }, data: { deletedAt: new Date() } }); return { deleted: true }; }

  async adminListComments(query: Record<string, string | undefined>) {
    if (MOCK) { let r = [...this.mock.comments]; if (query.status) r = r.filter((c) => c.status === query.status); return r; }
    const where: Record<string, unknown> = { deletedAt: null }; if (query.status) where.status = query.status; return this.prisma.comment.findMany({ where, orderBy: { createdAt: "desc" }, take: 50 });
  }

  async adminUpdateComment(id: string, data: Record<string, unknown>) {
    if (MOCK) { const c = this.mock.comments.find((c) => c.id === id); if (c) c.status = String(data.status) as "approved" | "pending" | "rejected"; return c; }
    return this.prisma.comment.update({ where: { id }, data: { status: String(data.status) } });
  }

  async adminDeleteComment(id: string) { if (MOCK) return { deleted: true }; await this.prisma.comment.update({ where: { id }, data: { deletedAt: new Date() } }); return { deleted: true }; }

  async adminListMessages(query: Record<string, string | undefined>) {
    if (MOCK) { let r = [...this.mock.messages]; if (query.status) r = r.filter((m) => m.status === query.status); return r; }
    const where: Record<string, unknown> = { deletedAt: null }; if (query.status) where.status = query.status; return this.prisma.message.findMany({ where, orderBy: { createdAt: "desc" }, take: 50 });
  }

  async adminUpdateMessage(id: string, data: Record<string, unknown>) {
    if (MOCK) { const m = this.mock.messages.find((m) => m.id === id); if (m) m.status = String(data.status) as "approved" | "pending" | "rejected"; return m; }
    return this.prisma.message.update({ where: { id }, data: { status: String(data.status) } });
  }

  async adminListContacts() { return MOCK ? [] : this.prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 50 }); }

  async adminUpdateContact(id: string, data: Record<string, unknown>) {
    if (MOCK) return { id, ...data };
    return this.prisma.contactSubmission.update({ where: { id }, data: { isRead: data.isRead as boolean | undefined, isReplied: data.isReplied as boolean | undefined } });
  }

  async adminListCategories() { return MOCK ? this.mock.categories : this.prisma.category.findMany({ orderBy: { sortOrder: "asc" } }); }
  async adminCreateCategory(data: Record<string, unknown>) { if (MOCK) { const c = { id: `c-${Date.now()}`, name: String(data.name), slug: String(data.slug), description: (data.description as string) ?? null, color: (data.color as string) ?? "#6366f1" }; this.mock.categories.push(c); return c; } return this.prisma.category.create({ data: { name: String(data.name), slug: String(data.slug), description: (data.description as string) ?? null, color: (data.color as string) ?? null } }); }
  async adminUpdateCategory(id: string, data: Record<string, unknown>) { if (MOCK) { const c = this.mock.categories.find((c) => c.id === id); if (c) Object.assign(c, data); return c; } return this.prisma.category.update({ where: { id }, data: { name: data.name as string | undefined, description: data.description as string | undefined, color: data.color as string | undefined } }); }
  async adminDeleteCategory(id: string) { if (MOCK) return { deleted: true }; await this.prisma.category.delete({ where: { id } }); return { deleted: true }; }

  async adminListTags() { return MOCK ? this.mock.tags : this.prisma.tag.findMany({ orderBy: { name: "asc" } }); }
  async adminCreateTag(data: Record<string, unknown>) { if (MOCK) { const t = { id: `t-${Date.now()}`, name: String(data.name), slug: String(data.slug), color: (data.color as string) ?? "#22d3ee" }; this.mock.tags.push(t); return t; } return this.prisma.tag.create({ data: { name: String(data.name), slug: String(data.slug), color: (data.color as string) ?? null } }); }
  async adminUpdateTag(id: string, data: Record<string, unknown>) { if (MOCK) { const t = this.mock.tags.find((t) => t.id === id); if (t) Object.assign(t, data); return t; } return this.prisma.tag.update({ where: { id }, data: { name: data.name as string | undefined, slug: data.slug as string | undefined, color: data.color as string | undefined, description: data.description as string | undefined } }); }
  async adminDeleteTag(id: string) { if (MOCK) return { deleted: true }; await this.prisma.tag.delete({ where: { id } }); return { deleted: true }; }

  async adminListFriendLinks() { return MOCK ? this.mock.friendLinks : this.prisma.friendLink.findMany({ orderBy: { sortOrder: "asc" } }); }
  async adminCreateFriendLink(data: Record<string, unknown>) { if (MOCK) { const fl = { id: `fl-${Date.now()}`, name: String(data.name), url: String(data.url), avatarUrl: (data.avatarUrl as string) ?? null, description: (data.description as string) ?? null, status: "approved" as const }; this.mock.friendLinks.push(fl); return fl; } return this.prisma.friendLink.create({ data: { name: String(data.name), url: String(data.url), avatarUrl: (data.avatarUrl as string) ?? null, description: (data.description as string) ?? null, status: "approved" } }); }
  async adminUpdateFriendLink(id: string, data: Record<string, unknown>) { if (MOCK) { const fl = this.mock.friendLinks.find((f) => f.id === id); if (fl) Object.assign(fl, data); return fl; } return this.prisma.friendLink.update({ where: { id }, data: { status: data.status as string | undefined, description: data.description as string | undefined } }); }
  async adminDeleteFriendLink(id: string) { if (MOCK) return { deleted: true }; await this.prisma.friendLink.delete({ where: { id } }); return { deleted: true }; }

  async adminGetConfigs() {
    if (MOCK) return { siteName: "Carlo Zhao", siteTitle: "Carlo Zhao | Full-Stack Developer", siteDescription: "Personal portfolio", enableComment: true, enableGuestbook: true };
    const configs = await this.prisma.siteConfig.findMany(); const r: Record<string, unknown> = {}; for (const c of configs) r[c.key] = c.value; return r;
  }

  async adminUpdateConfigs(data: Record<string, unknown>) {
    if (MOCK) return data;
    for (const [key, value] of Object.entries(data)) { await this.prisma.siteConfig.upsert({ where: { key }, update: { value: value as object }, create: { key, value: value as object } }); }
    return this.adminGetConfigs();
  }

  async adminAnalytics() {
    if (MOCK) return { totalViews: 5000, recentViews: [] };
    const views = await this.prisma.pageView.count(); const recent = await this.prisma.pageView.findMany({ orderBy: { createdAt: "desc" }, take: 100 }); return { totalViews: views, recentViews: recent };
  }

  // ==================== Misc ====================

  async friendLinks() { return MOCK ? this.mock.friendLinks : this.prisma.friendLink.findMany({ where: { status: "approved" }, orderBy: { sortOrder: "asc" } }); }

  async createSubscriber(email: string) {
    if (MOCK) return { ok: true, message: "请查收确认邮件" };
    const ex = await this.prisma.subscriber.findUnique({ where: { email } }); if (ex) return { ok: true, message: "已订阅" };
    await this.prisma.subscriber.create({ data: { email, confirmToken: crypto.randomBytes(32).toString("hex"), unsubscribeToken: crypto.randomBytes(32).toString("hex") } }); return { ok: true, message: "请查收确认邮件" };
  }

  async confirmSubscriber(token: string) {
    if (MOCK) return { ok: true };
    const s = await this.prisma.subscriber.findUnique({ where: { confirmToken: token } }); if (!s) throw new NotFoundException("无效链接");
    await this.prisma.subscriber.update({ where: { id: s.id }, data: { status: "active", confirmedAt: new Date() } }); return { ok: true };
  }

  async unsubscribeSubscriber(token: string) {
    if (MOCK) return { ok: true };
    const s = await this.prisma.subscriber.findUnique({ where: { unsubscribeToken: token } }); if (!s) throw new NotFoundException("无效链接");
    await this.prisma.subscriber.update({ where: { id: s.id }, data: { status: "unsubscribed", unsubscribedAt: new Date() } }); return { ok: true };
  }

  async trackView(data: Record<string, string>) {
    if (MOCK) return { ok: true };
    await this.prisma.pageView.create({ data: { path: data.path ?? "/", referrer: data.referrer ?? null, device: data.device ?? null, browser: data.browser ?? null } }); return { ok: true };
  }

  // ==================== Helpers ====================

  private mockList(arr: MockPost[], query: Record<string, string | undefined>) {
    const page = Math.max(Number(query.page ?? 1), 1); const limit = Math.min(Math.max(Number(query.limit ?? 10), 1), 50);
    let result = [...arr]; if (query.category) result = result.filter((p) => p.categoryId === this.mock.categories.find((c) => c.slug === query.category)?.id); if (query.tag) result = result.filter((p) => p.tagIds.includes(this.mock.tags.find((t) => t.slug === query.tag)?.id ?? "")); if (query.search) { const kw = query.search.toLowerCase(); result = result.filter((p) => `${p.title} ${p.excerpt} ${p.content}`.toLowerCase().includes(kw)); } if (query.sort === "views") result.sort((a, b) => b.viewCount - a.viewCount); else result.sort((a, b) => b.publishedAt!.localeCompare(a.publishedAt!));
    const total = result.length; const start = (page - 1) * limit;
    return { data: result.slice(start, start + limit).map((p) => this.formatMockPost(p)), pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
  }

  private formatMockPost(p: MockPost) {
    const cat = this.mock.categories.find((c) => c.id === p.categoryId);
    const catResult = cat ? { ...cat } : { id: "", name: "未分类", slug: "uncategorized", description: "", color: "#6366f1" };
    const tagResults = p.tagIds.map((tid) => this.mock.tags.find((t) => t.id === tid)).filter((t): t is MockTag => t != null).map((t) => ({ id: t.id, name: t.name, slug: t.slug, color: t.color }));
    return { id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt ?? "", content: p.content, coverImageUrl: p.coverImageUrl ?? "", status: p.status, isFeatured: p.isFeatured, allowComment: p.allowComment, viewCount: p.viewCount, likeCount: p.likeCount, commentCount: p.commentCount, readingTime: p.readingTime, publishedAt: p.publishedAt ?? "", category: catResult, tags: tagResults };
  }

  private formatMockProject(p: MockProject) {
    return { id: p.id, title: p.title, slug: p.slug, description: p.description, type: p.type, coverImageUrl: p.coverImageUrl ?? "", screenshots: p.screenshots, techStack: p.techStack, features: p.features, highlights: p.highlights, demoUrl: p.demoUrl ?? "", githubUrl: p.githubUrl ?? "", isFeatured: p.isFeatured, viewCount: p.viewCount, tags: [] };
  }

  private formatPost(p: Record<string, unknown>) {
    const post = p as { id: string; title: string; slug: string; excerpt: string | null; content: string; coverImageUrl: string | null; status: string; isFeatured: boolean; allowComment: boolean; viewCount: number; likeCount: number; readingTime: number; publishedAt: Date | null; category?: { id: string; name: string; slug: string; description: string | null; color: string | null } | null; tags?: Array<{ tag: { id: string; name: string; slug: string; color: string | null } }> };
    return { id: post.id, title: post.title, slug: post.slug, excerpt: post.excerpt ?? "", content: post.content, coverImageUrl: post.coverImageUrl ?? null, status: post.status, isFeatured: post.isFeatured, allowComment: post.allowComment, viewCount: post.viewCount, likeCount: post.likeCount, commentCount: 0, readingTime: post.readingTime, publishedAt: post.publishedAt?.toISOString() ?? "", category: post.category ?? { id: "", name: "未分类", slug: "uncategorized", description: "", color: "#6366f1" }, tags: (post.tags ?? []).map((pt) => pt.tag) };
  }

  private formatProject(p: Record<string, unknown>) {
    const proj = p as { id: string; title: string; slug: string; description: string; type: string; coverImageUrl: string | null; screenshots: unknown; techStack: unknown; features: unknown; highlights: unknown; demoUrl: string | null; githubUrl: string | null; isFeatured: boolean; viewCount: number; tags?: Array<{ tag: { id: string; name: string; slug: string; color: string | null } }> };
    return { id: proj.id, title: proj.title, slug: proj.slug, description: proj.description, type: proj.type as "personal" | "commercial" | "open_source", coverImageUrl: proj.coverImageUrl ?? "", screenshots: proj.screenshots as Array<{ url: string; caption: string }>, techStack: proj.techStack as string[], features: proj.features as string[], highlights: proj.highlights as Array<{ title: string; content: string }>, demoUrl: proj.demoUrl ?? "", githubUrl: proj.githubUrl ?? "", isFeatured: proj.isFeatured, viewCount: proj.viewCount, tags: (proj.tags ?? []).map((pt) => pt.tag) };
  }

  private generateSlug(title: string) { return title.toLowerCase().replace(/[^a-z0-9一-龥]+/g, "-").replace(/^-|-$/g, "").slice(0, 100); }
}
