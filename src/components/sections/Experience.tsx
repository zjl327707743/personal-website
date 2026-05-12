"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ExperienceItem } from "@/lib/types";

function TimelineItem({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative pl-10 pb-12 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-[11px] top-3 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent last:hidden" />

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-500/30 bg-zinc-900"
      >
        <div className="h-2 w-2 rounded-full bg-indigo-500" />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <span className="inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-400">
          {item.period}
        </span>
        <h3 className="mt-2 text-lg font-semibold text-zinc-100">
          {item.role}
        </h3>
        <p className="text-sm font-medium text-indigo-400/80">{item.company}</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {item.description}
        </p>
      </motion.div>
    </div>
  );
}

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  return (
    <SectionWrapper id="experience" className="px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          title="Experience"
          subtitle="My professional journey"
        />

        <div className="relative rounded-2xl border border-zinc-800/30 bg-zinc-900/20 p-6 backdrop-blur-xl sm:p-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
          <div className="flex items-center gap-3 mb-8">
            <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
              <Briefcase size={16} />
            </div>
            <span className="text-sm font-medium text-zinc-400">Career Timeline</span>
          </div>
          {experience.map((item, index) => (
            <TimelineItem key={item.company} item={item} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
