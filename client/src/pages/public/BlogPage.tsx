import { Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, Card, Input, Section, Skeleton } from "../../components/ui";
import { useAsync } from "../../hooks/useAsync";
import { publicApi } from "../../services/publicApi";

export function BlogPage() {
  const [params, setParams] = useSearchParams();
  const query = Object.fromEntries(params.entries());
  const { data, loading } = useAsync(async () => {
    const [posts, categories, tags] = await Promise.all([
      publicApi.posts(query),
      publicApi.categories(),
      publicApi.tags(),
    ]);
    return { posts, categories: categories.data, tags: tags.data };
  }, [params.toString()]);

  if (loading || !data) return <Skeleton />;

  return (
    <Section title="博客" subtitle="分类、标签、搜索、分页与 Markdown 文章体系">
      <div className="filter-bar">
        <button className={!query.category ? "active-filter" : ""} onClick={() => setParams({})}>全部</button>
        {data.categories.map((category) => (
          <button
            key={category.id}
            className={query.category === category.slug ? "active-filter" : ""}
            onClick={() => setParams({ category: category.slug })}
          >
            {category.name}
          </button>
        ))}
        <label className="search-box">
          <Search size={16} />
          <Input
            placeholder="搜索文章..."
            defaultValue={query.search ?? ""}
            onKeyDown={(event) => {
              if (event.key === "Enter") setParams({ search: event.currentTarget.value });
            }}
          />
        </label>
      </div>
      <div className="tag-row">
        {data.tags.map((tag) => (
          <button key={tag.id} onClick={() => setParams({ tag: tag.slug })}>
            <Badge tone="accent">{tag.name}</Badge>
          </button>
        ))}
      </div>
      <div className="post-grid">
        {data.posts.data.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`}>
            <Card interactive>
              <img className="cover" src={post.coverImageUrl} alt={post.title} loading="lazy" />
              <Badge tone="primary">{post.category.name}</Badge>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <p className="muted">{post.publishedAt} · {post.readingTime} 分钟 · {post.viewCount} 阅读</p>
              <div className="tag-row">{post.tags.map((tag) => <Badge key={tag.id}>{tag.name}</Badge>)}</div>
            </Card>
          </Link>
        ))}
      </div>
      <p className="muted">第 {data.posts.pagination?.page} 页 / 共 {data.posts.pagination?.totalPages} 页</p>
    </Section>
  );
}
