import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Input, Skeleton, Textarea } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { adminApi } from "../../services/adminApi";
import { publicApi } from "../../services/publicApi";
import { useAuthStore } from "../../stores/authStore";

export function PostEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isNew = !id || id === "new";

  const { data, loading } = useAsync(async () => {
    const [categoriesRes, tagsRes] = await Promise.all([
      publicApi.categories(),
      publicApi.tags(),
    ]);
    let post = {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImageUrl: "",
      categoryId: "",
      status: "draft" as string,
      isFeatured: false,
      allowComment: true,
    };
    if (!isNew && id) {
      const res = await adminApi.post(id);
      const p = res.data;
      post = {
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        content: p.content,
        coverImageUrl: p.coverImageUrl,
        categoryId: p.category?.id ?? "",
        status: p.status,
        isFeatured: p.isFeatured,
        allowComment: p.allowComment,
      };
    }
    return { post, categories: categoriesRes.data, tags: tagsRes.data };
  }, [id]);

  const [form, setForm] = useState<Record<string, string | boolean>>({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  // Sync data to form state once loaded
  const resolved = data
    ? {
        title: String(form.title ?? data.post.title),
        slug: String(form.slug ?? data.post.slug),
        excerpt: String(form.excerpt ?? data.post.excerpt),
        content: String(form.content ?? data.post.content),
        coverImageUrl: String(form.coverImageUrl ?? data.post.coverImageUrl),
        categoryId: String(form.categoryId ?? data.post.categoryId),
        status: String(form.status ?? data.post.status),
        isFeatured: Boolean(form.isFeatured ?? data.post.isFeatured),
        allowComment: Boolean(form.allowComment ?? data.post.allowComment),
      }
    : null;

  if (loading || !data) return <Skeleton />;

  const handleSave = async (status: string) => {
    setSaving(true);
    setFeedback("");
    try {
      const payload = {
        ...resolved,
        status,
        authorId: user?.id,
      };
      if (isNew) {
        await adminApi.createPost(payload);
        setFeedback("文章已创建");
      } else if (id) {
        await adminApi.updatePost(id, payload);
        setFeedback("文章已更新");
      }
      if (status === "published") navigate("/admin/posts");
    } catch (err) {
      setFeedback("保存失败：" + (err instanceof Error ? err.message : "未知错误"));
    } finally {
      setSaving(false);
    }
  };

  const set = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="admin-page">
      <h2>{isNew ? "新建文章" : `编辑: ${data.post.title}`}</h2>
      <div className="editor-grid">
        <Card>
          <div className="form-grid">
            <Input
              placeholder="文章标题"
              value={resolved?.title ?? ""}
              onChange={(e) => set("title", e.target.value)}
            />
            <Input
              placeholder="slug"
              value={resolved?.slug ?? ""}
              onChange={(e) => set("slug", e.target.value)}
            />
            <Input
              placeholder="摘要"
              value={resolved?.excerpt ?? ""}
              onChange={(e) => set("excerpt", e.target.value)}
            />
            <Input
              placeholder="封面图 URL"
              value={resolved?.coverImageUrl ?? ""}
              onChange={(e) => set("coverImageUrl", e.target.value)}
            />
            <Textarea
              placeholder="Markdown 正文"
              rows={18}
              value={resolved?.content ?? ""}
              onChange={(e) => set("content", e.target.value)}
            />
            <div className="form-grid">
              <label>
                <select
                  className="input"
                  value={resolved?.categoryId ?? ""}
                  onChange={(e) => set("categoryId", e.target.value)}
                >
                  <option value="">选择分类</option>
                  {data.categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="card-actions">
              <Button loading={saving} onClick={() => handleSave("published")}>发布</Button>
              <Button variant="secondary" loading={saving} onClick={() => handleSave("draft")}>保存草稿</Button>
              <Button variant="ghost" onClick={() => navigate("/admin/posts")}>取消</Button>
            </div>
            {feedback ? <p className="muted">{feedback}</p> : null}
          </div>
        </Card>
        <Card highlighted>
          <h3>SEO 元数据</h3>
          <p className="muted">设置文章标题、描述、标签和评论开关，提升搜索引擎可见性。</p>
        </Card>
      </div>
    </div>
  );
}
