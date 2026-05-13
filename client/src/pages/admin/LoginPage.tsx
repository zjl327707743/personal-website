import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Input } from "../../components/ui";
import { useAuthStore } from "../../stores/authStore";

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [form, setForm] = useState({ username: "carlo", password: "changeme" });
  const [error, setError] = useState("");

  return (
    <main className="login-page">
      <Card highlighted>
        <h1>管理员登录</h1>
        <p className="muted">JWT 认证，默认账号请在生产环境初始化后立即修改。</p>
        <div className="form-grid">
          <Input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Button
            onClick={async () => {
              try {
                await login(form.username, form.password);
                navigate("/admin");
              } catch {
                setError("用户名或密码错误 / 账号被禁用");
              }
            }}
          >
            登录
          </Button>
          {error ? <p className="error-text">{error}</p> : null}
        </div>
      </Card>
    </main>
  );
}
