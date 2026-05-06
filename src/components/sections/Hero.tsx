"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ChevronDown } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    "Full-Stack Developer",
    "UI/UX Enthusiast",
    "Open Source Contributor",
    "Tech Innovator",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  } as const;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex max-w-4xl flex-col items-center text-center"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="mb-4 text-sm font-medium tracking-[0.3em] text-indigo-400 uppercase"
        >
          Welcome to my corner of the web
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="bg-gradient-to-r from-zinc-100 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Animated title */}
        <motion.div variants={itemVariants} className="mt-6 h-10">
          <motion.p
            key={titleIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-xl text-zinc-400 sm:text-2xl"
          >
            {titles[titleIndex]}
          </motion.p>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg"
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" onClick={() => {
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }}>
            View My Work
          </Button>
          <Button variant="secondary" size="lg" onClick={() => {
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}>
            Get In Touch
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={24} className="text-zinc-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
