import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { Button, Card, Input, Section, Skeleton, Textarea } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

const contactSchema = z.object({
  name: z.string().min(2, "名字至少 2 个字符").max(80, "名字不超过 80 个字符"),
  email: z.string().email("请输入有效的邮箱").max(120),
  subject: z.string().min(2, "主题至少 2 个字符").max(200),
  message: z.string().min(10, "消息至少 10 个字符").max(3000, "消息不超过 3000 个字符"),
});

export function ContactPage() {
  const { data, loading } = useAsync(async () => (await publicApi.profile()).data, []);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [feedback, setFeedback] = useState("");

  if (loading || !data) return <Skeleton />;

  return (
    <Section title="联系我" subtitle="表单验证、邮件通知与社交渠道">
      <div className="content-grid">
        <Card highlighted>
          <p><Mail size={18} /> hello@carlozhao.dev</p>
          <p><MapPin size={18} /> {data.location}</p>
          <div className="tag-row">
            {Object.entries(data.socialLinks).map(([key, value]) => <a key={key} href={value}>{key}</a>)}
          </div>
        </Card>
        <Card>
          <div className="form-grid">
            <Input placeholder="名字" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="邮箱" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="主题" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <Textarea placeholder="内容" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <Button
              onClick={async () => {
                const parsed = contactSchema.safeParse(form);
                if (!parsed.success) {
                  setFeedback(parsed.error.issues[0]?.message ?? "请检查表单");
                  return;
                }
                await publicApi.contact(form);
                setFeedback("消息已发送，我会尽快回复。");
              }}
            >
              发送消息
            </Button>
            {feedback ? <p className="muted">{feedback}</p> : null}
          </div>
        </Card>
      </div>
    </Section>
  );
}
