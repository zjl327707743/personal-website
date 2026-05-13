import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { ParticleBackground } from "../../components/ParticleBackground";
import { SkillRadar } from "../../components/SkillRadar";
import { Badge, Button, Card, Section, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { useCountUp } from "../../hooks/useCountUp";
import { publicApi } from "../../services/publicApi";

export function HomePage() {
  const { data, loading } = useAsync(async () => {
    const [profile, posts, projects, stats] = await Promise.all([
      publicApi.profile(),
      publicApi.posts({ limit: 3 }),
      publicApi.projects({ limit: 3 }),
      publicApi.stats(),
    ]);
    return { profile: profile.data, posts: posts.data, projects: projects.data, stats: stats.data };
  }, []);
  const [titleIndex, setTitleIndex] = useState(0);
  const activeTitle = data?.profile.rotatingTitles[titleIndex] ?? "Full-Stack Developer";

  useEffect(() => {
    const timer = setInterval(() => {
      if (!data?.profile.rotatingTitles.length) return;
      setTitleIndex((index) => (index + 1) % data.profile.rotatingTitles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [data?.profile.rotatingTitles]);

  const counters = useMemo(
    () => ({
      views: data?.stats.totalViews ?? 0,
      posts: data?.stats.totalPosts ?? 0,
      projects: data?.stats.totalProjects ?? 0,
    }),
    [data],
  );
  const views = useCountUp(counters.views);
  const posts = useCountUp(counters.posts);
  const projects = useCountUp(counters.projects);

  if (loading || !data) return <Skeleton />;

  return (
    <>
      <ParticleBackground />
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className="hero-copy"
        >
          <p className="eyebrow">你好，我叫 {data.profile.fullName}</p>
          <h1>{data.profile.subtitle}</h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeTitle}
              className="typed-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {activeTitle}
              <span className="cursor">|</span>
            </motion.p>
          </AnimatePresence>
          <div className="hero-actions">
            <Link to="/about"><Button>关于我</Button></Link>
            <Link to="/projects"><Button variant="secondary">项目</Button></Link>
            <Link to="/blog"><Button variant="ghost">博客</Button></Link>
          </div>
        </motion.div>
        <motion.aside className="avatar-panel" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}>
          <img src={data.profile.avatarUrl} alt={data.profile.fullName} />
          <div className="social-row">
            <a href={data.profile.socialLinks.github}>GH</a>
            <a href={data.profile.socialLinks.linkedin}>LI</a>
            <a href={data.profile.socialLinks.twitter}>TW</a>
          </div>
        </motion.aside>
      </section>

      <Section title="技能雷达图" subtitle="Frontend / Backend / DevOps / Database / Tools 五维能力展示">
        <div className="split-grid">
          <SkillRadar skills={data.profile.skills} />
          <div className="skill-cloud">
            {data.profile.skills.map((skill) => (
              <Badge key={skill.id} tone={skill.category === "frontend" ? "primary" : "accent"}>
                {skill.name} · {skill.level}
              </Badge>
            ))}
          </div>
        </div>
      </Section>

      <Section title="精选内容" subtitle="最新文章、精选项目与公开数据">
        <div className="feature-grid">
          <Card highlighted>
            <h3>最新文章</h3>
            {data.posts.map((post) => (
              <Link className="list-link" key={post.id} to={`/blog/${post.slug}`}>
                {post.title}<ArrowRight size={14} />
              </Link>
            ))}
          </Card>
          <Card highlighted>
            <h3>精选项目</h3>
            {data.projects.map((project) => (
              <Link className="list-link" key={project.id} to={`/projects/${project.slug}`}>
                {project.title}<ArrowRight size={14} />
              </Link>
            ))}
          </Card>
          <Card highlighted>
            <h3>公开数据</h3>
            <div className="stats-row"><strong>{views}</strong><span>访问量</span></div>
            <div className="stats-row"><strong>{posts}</strong><span>文章</span></div>
            <div className="stats-row"><strong>{projects}</strong><span>项目</span></div>
          </Card>
        </div>
      </Section>
    </>
  );
}
