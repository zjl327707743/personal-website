import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "./components/layout/PublicLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { useAuthStore } from "./stores/authStore";

// Public pages — lazy loaded
const HomePage = lazy(() => import("./pages/public/HomePage").then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("./pages/public/AboutPage").then((m) => ({ default: m.AboutPage })));
const BlogPage = lazy(() => import("./pages/public/BlogPage").then((m) => ({ default: m.BlogPage })));
const PostDetailPage = lazy(() => import("./pages/public/PostDetailPage").then((m) => ({ default: m.PostDetailPage })));
const ProjectsPage = lazy(() => import("./pages/public/ProjectsPage").then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import("./pages/public/ProjectDetailPage").then((m) => ({ default: m.ProjectDetailPage })));
const ContactPage = lazy(() => import("./pages/public/ContactPage").then((m) => ({ default: m.ContactPage })));
const GuestbookPage = lazy(() => import("./pages/public/GuestbookPage").then((m) => ({ default: m.GuestbookPage })));
const StatsDashboard = lazy(() => import("./pages/public/StatsDashboard").then((m) => ({ default: m.StatsDashboard })));

// Admin pages — lazy loaded
const LoginPage = lazy(() => import("./pages/admin/LoginPage").then((m) => ({ default: m.LoginPage })));
const DashboardPage = lazy(() => import("./pages/admin/DashboardPage").then((m) => ({ default: m.DashboardPage })));
const ResourcePage = lazy(() => import("./pages/admin/ResourcePage").then((m) => ({ default: m.ResourcePage })));
const PostEditorPage = lazy(() => import("./pages/admin/PostEditorPage").then((m) => ({ default: m.PostEditorPage })));

function PageLoader() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
      <p style={{ opacity: 0.5 }}>加载中...</p>
    </div>
  );
}

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <AdminLayout /> : <Navigate to="/admin/login" replace />;
}

export const router = createBrowserRouter([
  {
    element: (
      <Suspense fallback={<PageLoader />}>
        <PublicLayout />
      </Suspense>
    ),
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
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: "/admin",
    element: (
      <Suspense fallback={<PageLoader />}>
        <ProtectedRoute />
      </Suspense>
    ),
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
