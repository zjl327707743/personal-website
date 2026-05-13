import { api } from "./api";
import type { ApiResponse, Post, Project, Comment, PublicMessage, Category, Tag } from "../types/api";

export const adminApi = {
  // Posts
  async posts(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<Post[]>>("/admin/posts", { params });
  },
  async post(id: string) {
    return api.get<unknown, ApiResponse<Post>>(`/admin/posts/${id}`);
  },
  async createPost(data: Record<string, unknown>) {
    return api.post<unknown, ApiResponse<Post>>("/admin/posts", data);
  },
  async updatePost(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<Post>>(`/admin/posts/${id}`, data);
  },
  async deletePost(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/posts/${id}`);
  },

  // Projects
  async projects(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<Project[]>>("/admin/projects", { params });
  },
  async project(id: string) {
    return api.get<unknown, ApiResponse<Project>>(`/admin/projects/${id}`);
  },
  async createProject(data: Record<string, unknown>) {
    return api.post<unknown, ApiResponse<Project>>("/admin/projects", data);
  },
  async updateProject(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<Project>>(`/admin/projects/${id}`, data);
  },
  async deleteProject(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/projects/${id}`);
  },

  // Comments
  async comments(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<Comment[]>>("/admin/comments", { params });
  },
  async updateComment(id: string, data: { status: string }) {
    return api.patch<unknown, ApiResponse<Comment>>(`/admin/comments/${id}`, data);
  },
  async deleteComment(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/comments/${id}`);
  },

  // Messages
  async messages(params?: Record<string, string | number>) {
    return api.get<unknown, ApiResponse<PublicMessage[]>>("/admin/messages", { params });
  },
  async updateMessage(id: string, data: { status: string }) {
    return api.patch<unknown, ApiResponse<PublicMessage>>(`/admin/messages/${id}`, data);
  },

  // Contacts
  async contacts() {
    return api.get<unknown, ApiResponse<unknown[]>>("/admin/contacts");
  },
  async updateContact(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<unknown>>(`/admin/contacts/${id}`, data);
  },

  // Categories
  async categories() {
    return api.get<unknown, ApiResponse<Category[]>>("/admin/categories");
  },
  async createCategory(data: Record<string, unknown>) {
    return api.post<unknown, ApiResponse<Category>>("/admin/categories", data);
  },
  async updateCategory(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<Category>>(`/admin/categories/${id}`, data);
  },
  async deleteCategory(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/categories/${id}`);
  },

  // Tags
  async tags() {
    return api.get<unknown, ApiResponse<Tag[]>>("/admin/tags");
  },
  async createTag(data: Record<string, unknown>) {
    return api.post<unknown, ApiResponse<Tag>>("/admin/tags", data);
  },
  async updateTag(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<Tag>>(`/admin/tags/${id}`, data);
  },
  async deleteTag(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/tags/${id}`);
  },

  // Friend links
  async friendLinks() {
    return api.get<unknown, ApiResponse<unknown[]>>("/admin/friend-links");
  },
  async createFriendLink(data: Record<string, unknown>) {
    return api.post<unknown, ApiResponse<unknown>>("/admin/friend-links", data);
  },
  async updateFriendLink(id: string, data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<unknown>>(`/admin/friend-links/${id}`, data);
  },
  async deleteFriendLink(id: string) {
    return api.delete<unknown, ApiResponse<{ deleted: boolean }>>(`/admin/friend-links/${id}`);
  },

  // Configs
  async configs() {
    return api.get<unknown, ApiResponse<Record<string, unknown>>>("/admin/configs");
  },
  async updateConfigs(data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<Record<string, unknown>>>("/admin/configs/batch", data);
  },

  // Profile
  async profile() {
    return api.get<unknown, ApiResponse<unknown>>("/admin/profile");
  },
  async updateProfile(data: Record<string, unknown>) {
    return api.patch<unknown, ApiResponse<unknown>>("/admin/profile", data);
  },

  // Analytics
  async analytics() {
    return api.get<unknown, ApiResponse<unknown>>("/admin/analytics/overview");
  },
};
