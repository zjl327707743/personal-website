import { ExternalLink } from "lucide-react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Section, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const { data, loading } = useAsync(async () => (await publicApi.project(slug)).data, [slug]);
  if (loading || !data) return <Skeleton />;

  return (
    <Section title={data.title} subtitle={`${data.type} · ${data.viewCount} views`}>
      <div className="screenshot-strip">
        {data.screenshots.map((item) => (
          <figure key={item.url}>
            <img src={item.url} alt={item.caption} loading="lazy" />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="content-grid">
        <Card highlighted>
          <h3>项目概述</h3>
          <p>{data.description}</p>
          <div className="tag-row">{data.techStack.map((tech) => <Badge key={tech} tone="accent">{tech}</Badge>)}</div>
          <div className="card-actions">
            <a href={data.demoUrl}><Button><ExternalLink size={16} /> 访问在线演示</Button></a>
            <a href={data.githubUrl}><Button variant="secondary">查看源代码</Button></a>
          </div>
        </Card>
        <Card>
          <h3>核心功能</h3>
          <ul>{data.features.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
      </div>
      <div className="feature-grid">
        {data.highlights.map((item) => (
          <Card key={item.title} interactive>
            <h3>{item.title}</h3>
            <p>{item.content}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
