"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { ParticleBackground } from "@/components/three/ParticleBackground";
import { Card } from "@/components/ui/Card";
import { personalInfo } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              A collection of projects I&apos;ve built and contributed to.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {personalInfo.projects.map((project, index) => (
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
        </div>
      </div>
    </>
  );
}
