"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { BlogPost } from "@/lib/types";

export function BlogIndex({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="mt-12 space-y-6">
      {posts.map((post, index) => (
        <motion.div
          key={post.slug}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link href={`/blog/${post.slug}`}>
            <Card className="group">
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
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
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-800/50 bg-zinc-900/60 px-3 py-1 text-xs font-medium text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-indigo-400">
                Read more <ArrowRight size={12} />
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
