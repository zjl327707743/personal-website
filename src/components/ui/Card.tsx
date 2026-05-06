"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  const Component = hover ? motion.div : "div";
  const hoverProps = hover
    ? ({
        whileHover: { y: -5 },
        transition: { type: "spring" as const, stiffness: 300, damping: 20 },
      } as const)
    : {};

  return (
    <Component
      className={cn(
        "group relative rounded-2xl border border-zinc-800/50 bg-zinc-900/40 p-6 backdrop-blur-xl",
        "hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]",
        "transition-all duration-500",
        className
      )}
      {...hoverProps}
    >
      {children}
    </Component>
  );
}
