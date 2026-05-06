"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { ParticleBackground } from "@/components/three/ParticleBackground";

const blogContent: Record<
  string,
  { title: string; date: string; readTime: string; content: string }
> = {
  "nextjs-15-performance": {
    title: "Building Performant Web Apps with Next.js 15",
    date: "2026-04-15",
    readTime: "5 min read",
    content:
      "Next.js 15 brings a host of performance improvements... This article explores the key features and how to leverage them in your projects.",
  },
  "clean-architecture": {
    title: "The Art of Clean Architecture",
    date: "2026-03-28",
    readTime: "7 min read",
    content:
      "Clean architecture is about separation of concerns... Learn how to structure your applications for long-term maintainability.",
  },
  "advanced-typescript": {
    title: "Mastering TypeScript: Advanced Patterns",
    date: "2026-03-10",
    readTime: "8 min read",
    content:
      "TypeScript offers powerful type-level programming features... This guide covers advanced patterns used in production codebases.",
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = blogContent[slug];

  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="/blog"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <ArrowLeft size={14} /> Back to blog
            </a>

            {post ? (
              <>
                <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  {post.title}
                </h1>
                <div className="mt-8 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-8 backdrop-blur-xl">
                  <p className="text-base leading-relaxed text-zinc-300">
                    {post.content}
                  </p>
                </div>
              </>
            ) : (
              <div className="mt-12 text-center">
                <h1 className="text-2xl font-semibold text-zinc-400">
                  Post not found
                </h1>
                <p className="mt-2 text-zinc-500">
                  The article you&apos;re looking for doesn&apos;t exist.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
