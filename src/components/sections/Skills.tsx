"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Skill } from "@/lib/types";

export function Skills({ skills }: { skills: Skill[] }) {
  return (
    <SectionWrapper id="skills" className="px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Skills & Tools"
          subtitle="Technologies I work with daily"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-zinc-800/40 bg-zinc-900/30 p-4 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/40 hover:shadow-[0_0_25px_rgba(99,102,241,0.15)]"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 -translate-y-full bg-gradient-to-b from-indigo-500/10 to-transparent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative z-10">
                <p className="text-center text-sm font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors">
                  {skill.name}
                </p>
                {/* Skill bar */}
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                  />
                </div>
                <p className="mt-1 text-right text-[10px] text-zinc-600">
                  {skill.level}%
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
