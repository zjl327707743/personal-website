import { ExternalLink } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, Button, Card, Section, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function ProjectsPage() {
  const [params, setParams] = useSearchParams();
  const query = Object.fromEntries(params.entries());
  const { data, loading } = useAsync(async () => (await publicApi.projects(query)).data, [params.toString()]);
  if (loading || !data) return <Skeleton />;

  return (
    <Section title="项目作品集" subtitle="问题 → 方案 → 成果的故事化项目叙事">
      <div className="filter-bar">
        {["personal", "commercial", "open_source"].map((type) => (
          <button key={type} onClick={() => setParams({ type })}>{type}</button>
        ))}
      </div>
      <div className="project-grid">
        {data.map((project) => (
          <Card key={project.id} interactive>
            <img className="cover" src={project.coverImageUrl} alt={project.title} loading="lazy" />
            <Badge tone="primary">{project.type}</Badge>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-row">{project.techStack.map((tech) => <Badge key={tech}>{tech}</Badge>)}</div>
            <div className="card-actions">
              <a href={project.demoUrl}><Button variant="secondary"><ExternalLink size={16} /> 演示</Button></a>
              <a href={project.githubUrl}><Button variant="ghost">源码</Button></a>
              <Link to={`/projects/${project.slug}`}><Button>详情</Button></Link>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
