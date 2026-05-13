import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useThemeStore } from "../../stores/themeStore";

const links = [
  { to: "/", label: "首页" },
  { to: "/about", label: "关于" },
  { to: "/blog", label: "博客" },
  { to: "/projects", label: "项目" },
  { to: "/guestbook", label: "留言" },
  { to: "/stats", label: "数据" },
  { to: "/contact", label: "联系" },
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useThemeStore();

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">
          Carlo Zhao
        </Link>
        <nav className="desktop-nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="切换主题"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button mobile-only" aria-label="打开菜单" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      {open ? (
        <div className="mobile-menu">
          <button className="icon-button close" aria-label="关闭菜单" onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              style={{ transitionDelay: `${index * 60}ms` }}
              to={link.to}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      ) : null}

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <strong>Carlo Zhao</strong>
          <p>内容创作、项目展示、专业背书、社交互动。</p>
        </div>
        <div className="footer-links">
          <a href="/rss.xml">RSS</a>
          <a href="/llms.txt">LLMs.txt</a>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </footer>
    </>
  );
}
