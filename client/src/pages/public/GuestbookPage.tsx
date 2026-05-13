import { useState } from "react";
import { Button, Card, Input, Section, Skeleton, Textarea } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function GuestbookPage() {
  const { data, loading } = useAsync(async () => (await publicApi.messages()).data, []);
  const [form, setForm] = useState({ authorName: "", authorEmail: "", content: "" });

  if (loading || !data) return <Skeleton />;

  return (
    <Section title="留言板" subtitle="访客留言、管理员回复与审核机制">
      <Card highlighted>
        <div className="form-grid">
          <Input placeholder="名字" value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} />
          <Input placeholder="邮箱（可选）" value={form.authorEmail} onChange={(e) => setForm({ ...form, authorEmail: e.target.value })} />
          <Textarea placeholder="想说的话" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          <Button onClick={() => publicApi.createMessage(form)}>提交留言</Button>
        </div>
      </Card>
      <div className="feature-grid">
        {data.map((message) => (
          <Card key={message.id} interactive>
            <h3>{message.authorName}</h3>
            <p>{message.content}</p>
            <p className="muted">{message.createdAt} · {message.likeCount} likes</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
