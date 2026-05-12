import { getBlogPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export async function GET() {
  const posts = await getBlogPosts();

  return Response.json({
    version: "https://jsonfeed.org/version/1.1",
    title: siteConfig.name,
    home_page_url: siteConfig.url,
    feed_url: `${siteConfig.url}/feed.json`,
    description: siteConfig.description,
    items: posts.map((post) => ({
      id: `${siteConfig.url}/blog/${post.slug}`,
      url: `${siteConfig.url}/blog/${post.slug}`,
      title: post.title,
      content_text: post.content,
      summary: post.excerpt,
      date_published: new Date(post.date).toISOString(),
      tags: post.tags,
    })),
  });
}
