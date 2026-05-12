import { getBlogPosts, getProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export async function GET() {
  const [posts, projects] = await Promise.all([getBlogPosts(), getProjects()]);

  const body = [
    `# ${siteConfig.name}`,
    "",
    siteConfig.description,
    "",
    "## Projects",
    ...projects.map((project) => `- ${project.title}: ${project.description}`),
    "",
    "## Writing",
    ...posts.map((post) => `- [${post.title}](${siteConfig.url}/blog/${post.slug})`),
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
