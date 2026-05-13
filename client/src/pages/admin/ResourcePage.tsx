import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, Input, Skeleton, Textarea } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { adminApi } from "../../services/adminApi";

type ResourceType = "posts" | "projects" | "comments" | "messages" | "contacts" | "categories" | "tags" | "friend-links" | "configs";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getLoader(resource: ResourceType): () => Promise<any> {
  switch (resource) {
    case "posts": return async () => (await adminApi.posts()).data;
    case "projects": return async () => (await adminApi.projects()).data;
    case "comments": return async () => (await adminApi.comments()).data;
    case "messages": return async () => (await adminApi.messages()).data;
    case "contacts": return async () => (await adminApi.contacts()).data;
    case "categories": return async () => (await adminApi.categories()).data;
    case "tags": return async () => (await adminApi.tags()).data;
    case "friend-links": return async () => (await adminApi.friendLinks()).data;
    case "configs": return async () => (await adminApi.configs()).data;
    default: return async () => [];
  }
}

const resourceLabels: Record<string, { newLabel: string; newPath: string }> = {
  posts: { newLabel: "新建文章", newPath: "/admin/posts/new" },
  projects: { newLabel: "新建项目", newPath: "/admin/projects/new" },
};

export function ResourcePage({
  title,
  resource,
  editor = false,
}: {
  title: string;
  resource: string;
  editor?: boolean;
}) {
  const resType = resource as ResourceType;
  const [refreshKey, setRefreshKey] = useState(0);
  const { data, loading } = useAsync<unknown>(getLoader(resType), [resource, refreshKey]);

  if (loading || data === null || data === undefined) return <Skeleton />;

  const items = Array.isArray(data) ? (data as unknown[]) : [];
  const configObj = !Array.isArray(data) ? (data as Record<string, unknown>) : null;
  const labelInfo = resourceLabels[resource];

  const handleStatusChange = async (item: Record<string, unknown>, status: string) => {
    if (resType === "comments") await adminApi.updateComment(item.id as string, { status });
    else if (resType === "messages") await adminApi.updateMessage(item.id as string, { status });
    setRefreshKey((k) => k + 1);
  };

  const handleDelete = async (id: string) => {
    if (resType === "posts") await adminApi.deletePost(id);
    else if (resType === "projects") await adminApi.deleteProject(id);
    else if (resType === "comments") await adminApi.deleteComment(id);
    else if (resType === "categories") await adminApi.deleteCategory(id);
    else if (resType === "tags") await adminApi.deleteTag(id);
    else if (resType === "friend-links") await adminApi.deleteFriendLink(id);
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="admin-page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2>{title}</h2>
        {labelInfo ? (
          <Link to={labelInfo.newPath}><Button>{labelInfo.newLabel}</Button></Link>
        ) : null}
        {resType === "categories" ? (
          <CategoryForm onCreated={() => setRefreshKey((k) => k + 1)} />
        ) : null}
        {resType === "tags" ? (
          <TagForm onCreated={() => setRefreshKey((k) => k + 1)} />
        ) : null}
      </div>

      {editor && configObj ? (
        <ConfigEditor config={configObj} onSaved={() => setRefreshKey((k) => k + 1)} />
      ) : null}

      {items.length === 0 && !editor ? (
        <Card highlighted><p className="muted">暂无数据</p></Card>
      ) : null}

      <div className="admin-table">
        {items.map((raw) => {
          const item = raw as Record<string, unknown>;
          return (
          <div key={item.id as string}>
            <span>
              {resType === "posts" || resType === "projects" ? (
                <Link to={`/admin/${resource}/${item.id}`}>{(item.title ?? item.name) as string}</Link>
              ) : (
                <><strong>{(item.name ?? item.authorName ?? item.subject ?? item.url) as string}</strong>
                  <p className="muted">{(item.content ?? item.message ?? item.email ?? "") as string}</p></>
              )}
            </span>
            <span>
              <Badge tone={
                (item.status as string) === "published" || (item.status as string) === "approved" || (item.status as string) === "active"
                  ? "green"
                  : (item.status as string) === "pending" ? "accent" : "slate"
              }>
                {(item.status as string) ?? "N/A"}
              </Badge>
            </span>
            <span className="card-actions">
              {(resType === "comments" || resType === "messages") && (item.status as string) === "pending" ? (
                <Button variant="secondary" onClick={() => handleStatusChange(item, "approved")}>通过</Button>
              ) : null}
              <Button variant="ghost" onClick={() => handleDelete(item.id as string)}>删除</Button>
            </span>
          </div>
          );
        })}
      </div>
    </div>
  );
}

function CategoryForm({ onCreated }: { onCreated: () => void }) {
  const [form, setForm] = useState({ name: "", slug: "", color: "#6366f1" });
  const handleCreate = async () => {
    await adminApi.createCategory(form);
    onCreated();
    setForm({ name: "", slug: "", color: "#6366f1" });
  };
  return (
    <div className="card-actions" style={{ display: "flex", gap: 8 }}>
      <Input placeholder="名称" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ width: 120 }} />
      <Input placeholder="slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} style={{ width: 120 }} />
      <Button variant="secondary" onClick={handleCreate}>新增</Button>
    </div>
  );
}

function TagForm({ onCreated }: { onCreated: () => void }) {
  const [form, setForm] = useState({ name: "", slug: "", color: "#22d3ee" });
  const handleCreate = async () => {
    await adminApi.createTag(form);
    onCreated();
    setForm({ name: "", slug: "", color: "#22d3ee" });
  };
  return (
    <div className="card-actions" style={{ display: "flex", gap: 8 }}>
      <Input placeholder="名称" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ width: 120 }} />
      <Input placeholder="slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} style={{ width: 120 }} />
      <Button variant="secondary" onClick={handleCreate}>新增</Button>
    </div>
  );
}

function ConfigEditor({ config, onSaved }: { config: Record<string, unknown>; onSaved: () => void }) {
  const [text, setText] = useState(JSON.stringify(config, null, 2));
  const handleSave = async () => {
    try {
      await adminApi.updateConfigs(JSON.parse(text));
      onSaved();
    } catch {
      // invalid JSON
    }
  };
  return (
    <Card>
      <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={16} />
      <Button onClick={handleSave}>保存配置</Button>
    </Card>
  );
}
