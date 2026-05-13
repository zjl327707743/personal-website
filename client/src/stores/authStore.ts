import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "../services/api";

type AdminUser = {
  id: string;
  username: string;
  displayName: string;
  role: "admin" | "editor";
};

type AuthState = {
  user: AdminUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  refreshAuth: () => Promise<void>;
  logout: () => void;
};

type LoginResponse = {
  data: {
    accessToken: string;
    refreshToken: string;
    user: AdminUser;
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      async login(username, password) {
        const response = await api.post<unknown, LoginResponse>("/auth/login", { username, password });
        set({
          user: response.data.user,
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
          isAuthenticated: true,
        });
      },
      async refreshAuth() {
        const refreshToken = get().refreshToken;
        if (!refreshToken) throw new Error("Missing refresh token");
        const response = await api.post<unknown, LoginResponse>("/auth/refresh", { refreshToken });
        set({
          user: response.data.user,
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
          isAuthenticated: true,
        });
      },
      logout() {
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      },
    }),
    { name: "pw2-auth" },
  ),
);
