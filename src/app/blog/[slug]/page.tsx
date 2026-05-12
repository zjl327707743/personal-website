import { notFound } from "next/navigation";
import { ParticleBackground } from "@/components/three/ParticleBackground";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { getBlogPost, getBlogPosts } from "@/lib/content";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-3xl">
          <BlogPostView post={post} />
        </div>
      </div>
    </>
  );
}
