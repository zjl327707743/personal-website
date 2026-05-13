import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "./components/layout/PublicLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { useAuthStore } from "./stores/authStore";
import { HomePage } from "./pages/public/HomePage";
import { AboutPage } from "./pages/public/AboutPage";
import { BlogPage } from "./pages/public/BlogPage";
import { PostDetailPage } from "./pages/public/PostDetailPage";
import { ProjectsPage } from "./pages/public/ProjectsPage";
import { ProjectDetailPage } from "./pages/public/ProjectDetailPage";
import { ContactPage } from "./pages/public/ContactPage";
import { GuestbookPage } from "./pages/public/GuestbookPage";
import { StatsDashboard } from "./pages/public/StatsDashboard";
import { LoginPage } from "./pages/admin/LoginPage";
import { DashboardPage } from "./pages/admin/DashboardPage";
import { ResourcePage } from "./pages/admin/ResourcePage";
import { PostEditorPage } from "./pages/admin/PostEditorPage";

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <AdminLayout /> : <Navigate to="/admin/login" replace />;
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/blog", element: <BlogPage /> },
      { path: "/blog/:slug", element: <PostDetailPage /> },
      { path: "/projects", element: <ProjectsPage /> },
      { path: "/projects/:slug", element: <ProjectDetailPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/guestbook", element: <GuestbookPage /> },
      { path: "/stats", element: <StatsDashboard /> },
    ],
  },
  {
    path: "/admin/login",
    element: <LoginPage />,
  },
  {
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "posts", element: <ResourcePage title="文章管理" resource="posts" /> },
      { path: "posts/new", element: <PostEditorPage /> },
      { path: "posts/:id", element: <PostEditorPage /> },
      { path: "projects", element: <ResourcePage title="项目管理" resource="projects" /> },
      { path: "projects/new", element: <ResourcePage title="新建项目" resource="projects" editor /> },
      { path: "projects/:id", element: <ResourcePage title="编辑项目" resource="projects" editor /> },
      { path: "comments", element: <ResourcePage title="评论审核" resource="comments" /> },
      { path: "messages", element: <ResourcePage title="留言管理" resource="messages" /> },
      { path: "contacts", element: <ResourcePage title="联系表单" resource="contacts" /> },
      { path: "categories", element: <ResourcePage title="分类管理" resource="categories" /> },
      { path: "tags", element: <ResourcePage title="标签管理" resource="tags" /> },
      { path: "links", element: <ResourcePage title="友链管理" resource="friend-links" /> },
      { path: "settings", element: <ResourcePage title="站点配置" resource="configs" editor /> },
    ],
  },
]);
