"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/lib/types";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="flex h-full flex-col">
            <h3 className="text-xl font-semibold text-zinc-100">
              {project.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-800/50 bg-zinc-900/60 px-3 py-1 text-xs font-medium text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4 border-t border-zinc-800/30 pt-4">
              <a
                href={project.link}
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-indigo-400"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
              <a
                href={project.github}
                className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-indigo-400"
              >
                <GithubIcon size={14} /> Source
              </a>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
