import { Card, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function DashboardPage() {
  const { data, loading } = useAsync(async () => (await publicApi.stats()).data, []);
  if (loading || !data) return <Skeleton />;
  return (
    <div className="admin-page">
      <h2>仪表盘</h2>
      <div className="feature-grid">
        <Card><strong>{data.totalViews}</strong><p>访问量</p></Card>
        <Card><strong>{data.totalPosts}</strong><p>文章数</p></Card>
        <Card><strong>{data.totalComments}</strong><p>评论数</p></Card>
        <Card><strong>{data.totalProjects}</strong><p>项目数</p></Card>
      </div>
    </div>
  );
}
