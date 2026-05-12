"use client";

import { motion } from "framer-motion";
import { Code2, Sparkles, Zap } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Profile } from "@/lib/types";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and well-documented code",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing for speed, efficiency, and smooth UX",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Exploring cutting-edge tech to build better solutions",
  },
];

export function About({ profile }: { profile: Profile }) {
  return (
    <SectionWrapper id="about" className="px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="About Me"
          subtitle="A glimpse into who I am and what I do"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="relative rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-8 backdrop-blur-xl">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-indigo-500/50 via-cyan-500/50 to-transparent" />
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                {profile.description}
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm text-zinc-500">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
                Available for opportunities
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group flex items-start gap-4 rounded-xl border border-zinc-800/30 bg-zinc-900/20 p-5 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/30 hover:bg-zinc-900/40"
              >
                <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
                  <item.icon size={18} />
                </div>
                <div>
                  <h3 className="mb-1 font-medium text-zinc-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-500">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
