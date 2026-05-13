import { Heart, MessageCircle, Share2 } from "lucide-react";
import { useParams } from "react-router-dom";
import { MarkdownRenderer } from "../../components/MarkdownRenderer";
import { Badge, Button, Card, Input, Section, Skeleton, Textarea } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { publicApi } from "../../services/publicApi";
import { useState } from "react";

export function PostDetailPage() {
  const { slug = "" } = useParams();
  const progress = useScrollProgress();
  const [comment, setComment] = useState({ authorName: "", authorEmail: "", content: "" });
  const { data, loading } = useAsync(async () => {
    const post = await publicApi.post(slug);
    const comments = await publicApi.comments(post.data.post.id);
    return { ...post.data, comments: comments.data };
  }, [slug]);

  if (loading || !data) return <Skeleton />;

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress * 100}%` }} />
      <Section title={data.post.title} subtitle={`${data.post.publishedAt} · ${data.post.readingTime} 分钟 · ${data.post.viewCount} 阅读`}>
        <div className="tag-row">
          <Badge tone="primary">{data.post.category.name}</Badge>
          {data.post.tags.map((tag) => <Badge key={tag.id} tone="accent">{tag.name}</Badge>)}
        </div>
        <div className="article-actions">
          <Button onClick={() => publicApi.likePost(data.post.slug)}><Heart size={16} /> {data.post.likeCount}</Button>
          <Button variant="secondary"><Share2 size={16} /> 分享</Button>
        </div>
        <div className="article-layout">
          <MarkdownRenderer content={data.post.content} />
          <aside className="toc-card">
            <strong>目录导航</strong>
            <a href="#overview">项目概述</a>
            <a href="#implementation">实现方案</a>
            <a href="#result">结果</a>
          </aside>
        </div>
        <div className="pager">
          {data.prevPost ? <a href={`/blog/${data.prevPost.slug}`}>上一篇：{data.prevPost.title}</a> : <span />}
          {data.nextPost ? <a href={`/blog/${data.nextPost.slug}`}>下一篇：{data.nextPost.title}</a> : <span />}
        </div>
        <Card highlighted>
          <h3><MessageCircle size={18} /> 评论区</h3>
          <div className="form-grid">
            <Input placeholder="名字" value={comment.authorName} onChange={(e) => setComment({ ...comment, authorName: e.target.value })} />
            <Input placeholder="邮箱" value={comment.authorEmail} onChange={(e) => setComment({ ...comment, authorEmail: e.target.value })} />
            <Textarea placeholder="评论内容（支持 Markdown）" value={comment.content} onChange={(e) => setComment({ ...comment, content: e.target.value })} />
            <Button onClick={() => publicApi.createComment({ postId: data.post.id, parentId: null, ...comment })}>提交评论</Button>
          </div>
          {data.comments.map((item) => <p key={item.id} className="comment-item">{item.authorName}: {item.content}</p>)}
        </Card>
      </Section>
    </>
  );
}
