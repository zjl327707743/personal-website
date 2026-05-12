import { getBlogPosts } from "@/lib/content";

export async function GET() {
  const posts = await getBlogPosts();
  return Response.json({ posts });
}
