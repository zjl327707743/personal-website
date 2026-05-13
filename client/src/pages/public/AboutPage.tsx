import { Card, Section, Skeleton } from "../../components/ui";
import { SkillRadar } from "../../components/SkillRadar";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function AboutPage() {
  const { data, loading } = useAsync(async () => (await publicApi.profile()).data, []);
  if (loading || !data) return <Skeleton />;

  return (
    <Section title="关于我" subtitle="个人简介、教育/工作经历、技能树与成就">
      <div className="content-grid">
        <Card highlighted>
          <h3>个人简介</h3>
          <p>{data.bio}</p>
          <p className="muted">所在地：{data.location}</p>
        </Card>
        <SkillRadar skills={data.skills} />
      </div>
      <div className="timeline">
        {data.experiences.map((item) => (
          <Card key={item.id} interactive>
            <p className="eyebrow">{item.period}</p>
            <h3>{item.role} @ {item.organization}</h3>
            <p>{item.description}</p>
            <ul>
              {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
