import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Button({
  children,
  variant = "primary",
  loading = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
}) {
  return (
    <motion.span
      whileHover={{ scale: props.disabled ? 1 : 1.02 }}
      whileTap={{ scale: props.disabled ? 1 : 0.98 }}
      className="button-motion"
    >
      <button className={`btn btn-${variant}`} disabled={loading || props.disabled} {...props}>
        {loading ? <span className="spinner" /> : null}
        {children}
      </button>
    </motion.span>
  );
}

export function Card({
  children,
  interactive = false,
  highlighted = false,
}: {
  children: ReactNode;
  interactive?: boolean;
  highlighted?: boolean;
}) {
  return (
    <motion.div
      whileHover={interactive ? { y: -4 } : undefined}
      className={`card ${interactive ? "card-interactive" : ""} ${highlighted ? "card-highlighted" : ""}`}
    >
      {children}
    </motion.div>
  );
}

export function Badge({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: "primary" | "accent" | "slate" | "green";
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="section">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="section-header"
      >
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </motion.div>
      {children}
    </section>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="input" {...props} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="input textarea" {...props} />;
}

export function Skeleton() {
  return (
    <div className="stack">
      <div className="skeleton h-8 w-40" />
      <div className="skeleton h-24 w-full" />
      <div className="skeleton h-24 w-full" />
    </div>
  );
}
