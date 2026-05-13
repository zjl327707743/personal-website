export type ApiResponse<T> = {
  code: number;
  message: string;
  data: T;
  pagination?: Pagination;
  timestamp: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ThemeMode = "dark" | "light" | "system";

export type Skill = {
  id: string;
  name: string;
  category: "frontend" | "backend" | "devops" | "database" | "tools";
  level: number;
  color: string;
};

export type Experience = {
  id: string;
  type: "work" | "education" | "achievement";
  organization: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
};

export type Profile = {
  fullName: string;
  jobTitle: string;
  rotatingTitles: string[];
  subtitle: string;
  bio: string;
  location: string;
  avatarUrl: string;
  resumeUrl: string;
  socialLinks: Record<string, string>;
  skills: Skill[];
  experiences: Experience[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  order: number;
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  color: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  category: Category;
  tags: Tag[];
  status: "draft" | "published" | "archived";
  isFeatured: boolean;
  allowComment: boolean;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  readingTime: number;
  publishedAt: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  type: "personal" | "commercial" | "open_source";
  coverImageUrl: string;
  screenshots: Array<{ url: string; caption: string }>;
  techStack: string[];
  features: string[];
  highlights: Array<{ title: string; content: string }>;
  demoUrl: string;
  githubUrl: string;
  isFeatured: boolean;
  viewCount: number;
};

export type Comment = {
  id: string;
  postId: string;
  parentId: string | null;
  authorName: string;
  authorEmail: string;
  authorAvatar: string;
  content: string;
  status: "pending" | "approved" | "rejected";
  likeCount: number;
  createdAt: string;
  children?: Comment[];
};

export type PublicMessage = {
  id: string;
  authorName: string;
  content: string;
  status: "pending" | "approved" | "rejected";
  likeCount: number;
  createdAt: string;
};

export type SiteStats = {
  totalViews: number;
  totalPosts: number;
  totalComments: number;
  totalProjects: number;
  subscribers: number;
  popularPosts: Array<{ title: string; slug: string; views: number }>;
  viewsTrend: Array<{ day: string; views: number }>;
};
