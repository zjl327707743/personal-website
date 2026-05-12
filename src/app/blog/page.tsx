import { ParticleBackground } from "@/components/three/ParticleBackground";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { getBlogPosts } from "@/lib/content";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              Thoughts, tutorials, and insights on software development.
            </p>
          </div>

          <BlogIndex posts={posts} />
        </div>
      </div>
    </>
  );
}
