"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex"
    >
      <button
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
          variant === "primary" &&
            "bg-indigo-500 text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:bg-indigo-400",
          variant === "secondary" &&
            "border border-zinc-700/50 text-zinc-300 hover:border-indigo-500/50 hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)]",
          variant === "ghost" &&
            "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50",
          size === "sm" && "px-4 py-1.5 text-sm",
          size === "md" && "px-6 py-2.5 text-base",
          size === "lg" && "px-8 py-3 text-lg",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </motion.div>
  );
}
