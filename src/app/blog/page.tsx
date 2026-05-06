"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ParticleBackground } from "@/components/three/ParticleBackground";
import { Card } from "@/components/ui/Card";

const blogPosts = [
  {
    title: "Building Performant Web Apps with Next.js 15",
    excerpt:
      "Exploring the latest features and optimizations in Next.js 15 for building blazing-fast web applications.",
    date: "2026-04-15",
    readTime: "5 min read",
    slug: "nextjs-15-performance",
  },
  {
    title: "The Art of Clean Architecture",
    excerpt:
      "How to structure your projects for scalability and maintainability from day one.",
    date: "2026-03-28",
    readTime: "7 min read",
    slug: "clean-architecture",
  },
  {
    title: "Mastering TypeScript: Advanced Patterns",
    excerpt:
      "Diving deep into conditional types, mapped types, and template literal types.",
    date: "2026-03-10",
    readTime: "8 min read",
    slug: "advanced-typescript",
  },
];

export default function BlogPage() {
  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              Thoughts, tutorials, and insights on software development.
            </p>
          </motion.div>

          <div className="mt-12 space-y-6">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <a href={`/blog/${post.slug}`}>
                  <Card className="group">
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-semibold text-zinc-100 transition-colors group-hover:text-indigo-400">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-indigo-400">
                      Read more <ArrowRight size={12} />
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
