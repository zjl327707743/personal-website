import { api } from "./api";
import type {
  ApiResponse,
  Category,
  Comment,
  Post,
  Profile,
  Project,
  PublicMessage,
  SiteStats,
  Tag,
} from "../types/api";

export const publicApi = {
  async profile() {
    return api.get<unknown, ApiResponse<Profile>>("/public/profile");
  },
  async posts(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<Post[]>>("/public/posts", { params });
  },
  async post(slug: string) {
    return api.get<unknown, ApiResponse<{ post: Post; prevPost?: Post; nextPost?: Post }>>(`/public/posts/${slug}`);
  },
  async likePost(slug: string) {
    return api.post<unknown, ApiResponse<{ likeCount: number }>>(`/public/posts/${slug}/like`);
  },
  async projects(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<Project[]>>("/public/projects", { params });
  },
  async project(slug: string) {
    return api.get<unknown, ApiResponse<Project>>(`/public/projects/${slug}`);
  },
  async categories() {
    return api.get<unknown, ApiResponse<Category[]>>("/public/categories");
  },
  async tags() {
    return api.get<unknown, ApiResponse<Tag[]>>("/public/tags");
  },
  async comments(postId: string) {
    return api.get<unknown, ApiResponse<Comment[]>>("/public/comments", { params: { postId } });
  },
  async createComment(payload: Record<string, string | null>) {
    return api.post<unknown, ApiResponse<Comment>>("/public/comments", payload);
  },
  async messages() {
    return api.get<unknown, ApiResponse<PublicMessage[]>>("/public/messages");
  },
  async createMessage(payload: Record<string, string>) {
    return api.post<unknown, ApiResponse<PublicMessage>>("/public/messages", payload);
  },
  async contact(payload: Record<string, string>) {
    return api.post<unknown, ApiResponse<{ ok: true }>>("/public/contact", payload);
  },
  async subscribe(email: string) {
    return api.post<unknown, ApiResponse<{ ok: true }>>("/public/subscribers", { email });
  },
  async stats() {
    return api.get<unknown, ApiResponse<SiteStats>>("/public/stats");
  },
  async search(q: string) {
    return api.get<unknown, ApiResponse<Array<Post | Project>>>("/public/search", { params: { q } });
  },
};
