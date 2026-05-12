"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/types";

export function BlogPostView({ post }: { post: BlogPost }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
      >
        <ArrowLeft size={14} /> Back to blog
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500">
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
      <div className="mt-5 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <article className="mt-8 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-8 backdrop-blur-xl">
        <p className="text-base leading-relaxed text-zinc-300">{post.content}</p>
      </article>
    </motion.div>
  );
}
