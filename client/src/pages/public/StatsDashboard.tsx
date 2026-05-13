import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, Section, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function StatsDashboard() {
  const { data, loading } = useAsync(async () => (await publicApi.stats()).data, []);
  if (loading || !data) return <Skeleton />;

  return (
    <Section title="实时数据仪表板" subtitle="公开展示网站访问量、热门文章、项目与订阅影响力">
      <div className="feature-grid">
        <Card><strong>{data.totalViews}</strong><p>总访问量</p></Card>
        <Card><strong>{data.totalPosts}</strong><p>文章数</p></Card>
        <Card><strong>{data.totalComments}</strong><p>评论数</p></Card>
        <Card><strong>{data.subscribers}</strong><p>订阅者</p></Card>
      </div>
      <Card>
        <h3>最近访问趋势</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data.viewsTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(161,161,170,.2)" />
            <XAxis dataKey="day" stroke="var(--color-text-secondary)" />
            <YAxis stroke="var(--color-text-secondary)" />
            <Tooltip />
            <Bar dataKey="views" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Section>
  );
}
