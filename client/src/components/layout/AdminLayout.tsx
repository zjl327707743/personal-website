import { LogOut } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

const adminLinks = [
  { to: "/admin", label: "仪表盘" },
  { to: "/admin/posts", label: "文章" },
  { to: "/admin/posts/new", label: "新建文章" },
  { to: "/admin/projects", label: "项目" },
  { to: "/admin/comments", label: "评论" },
  { to: "/admin/messages", label: "留言" },
  { to: "/admin/contacts", label: "联系表单" },
  { to: "/admin/categories", label: "分类" },
  { to: "/admin/tags", label: "标签" },
  { to: "/admin/links", label: "友链" },
  { to: "/admin/settings", label: "配置" },
];

export function AdminLayout() {
  const { user, logout } = useAuthStore();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h1>Carlo CMS</h1>
        <nav>
          {adminLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/admin"}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section className="admin-content">
        <header className="admin-topbar">
          <span>欢迎回来，{user?.displayName ?? "Carlo"}</span>
          <button className="ghost-link" onClick={logout}>
            <LogOut size={16} /> 登出
          </button>
        </header>
        <Outlet />
      </section>
    </div>
  );
}
