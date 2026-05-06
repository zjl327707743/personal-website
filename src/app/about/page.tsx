"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/three/ParticleBackground";
import { personalInfo } from "@/lib/data";

export default function AboutPage() {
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
                About Me
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              Learn more about my background, interests, and what drives me.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 space-y-8"
          >
            <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-8 backdrop-blur-xl">
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                {personalInfo.description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800/30 bg-zinc-900/20 p-6 backdrop-blur-xl">
                <h2 className="mb-4 text-lg font-semibold text-zinc-100">
                  What I Value
                </h2>
                <ul className="space-y-3">
                  {[
                    "Writing clean, maintainable code",
                    "Continuous learning and growth",
                    "Building products that make a difference",
                    "Collaborating with talented teams",
                    "Open source and community contribution",
                  ].map((value) => (
                    <li key={value} className="flex items-start gap-3 text-sm text-zinc-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      {value}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-800/30 bg-zinc-900/20 p-6 backdrop-blur-xl">
                <h2 className="mb-4 text-lg font-semibold text-zinc-100">
                  When I&apos;m Not Coding
                </h2>
                <ul className="space-y-3">
                  {[
                    "Exploring new tech and frameworks",
                    "Contributing to open source projects",
                    "Reading about system design",
                    "Hiking and outdoor adventures",
                    "Experimenting with side projects",
                  ].map((hobby) => (
                    <li key={hobby} className="flex items-start gap-3 text-sm text-zinc-400">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      {hobby}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
