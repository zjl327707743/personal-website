import "server-only";

import { personalInfo } from "@/lib/data";
import type { BlogPost, ContactSubmission, Profile, Project } from "@/lib/types";
import { siteConfig } from "@/lib/site";

const posts: BlogPost[] = [
  {
    title: "Designing a Backend for a Personal Website",
    excerpt:
      "A practical blueprint for turning a static portfolio into a useful backend-for-frontend system.",
    date: "2026-05-12",
    readTime: "6 min read",
    slug: "personal-website-backend",
    tags: ["Next.js", "Backend", "Architecture"],
    content:
      "A personal website becomes much more useful when content, contact, feeds, and analytics are handled by a small backend layer. In this project, the frontend reads through a server-side content repository and public route handlers expose profile, project, and writing data. The same pattern can later swap the local source for Vercel Postgres, Vercel KV, GitHub, Notion, or a headless CMS without rewriting the UI.",
  },
  {
    title: "Building Performant Web Apps with Next.js",
    excerpt:
      "How server components, route handlers, caching, and streaming fit together in modern Next.js apps.",
    date: "2026-04-15",
    readTime: "5 min read",
    slug: "nextjs-performance",
    tags: ["Next.js", "Performance"],
    content:
      "Modern Next.js performance starts with moving data access to server components, keeping client components focused on interaction, and using route handlers for public endpoints. The result is a site that ships less JavaScript, keeps secrets on the server, and still feels lively where animation or interactivity matters.",
  },
  {
    title: "The Art of Clean Architecture",
    excerpt:
      "How to structure projects so features can evolve without turning every change into a rewrite.",
    date: "2026-03-28",
    readTime: "7 min read",
    slug: "clean-architecture",
    tags: ["Architecture", "TypeScript"],
    content:
      "Clean architecture is mostly about direction of dependency. UI components should depend on stable data contracts, server modules should own external integrations, and validation should sit close to the boundary where data enters the system. That separation keeps small apps pleasant and large apps survivable.",
  },
  {
    title: "Mastering TypeScript: Advanced Patterns",
    excerpt:
      "Useful TypeScript patterns for safer application contracts and clearer component APIs.",
    date: "2026-03-10",
    readTime: "8 min read",
    slug: "advanced-typescript",
    tags: ["TypeScript", "DX"],
    content:
      "TypeScript shines when it models the shape of your product instead of only annotating variables. Shared domain types, discriminated unions, and narrow API response types make it easier to change backend behavior while keeping frontend code honest.",
  },
];

export async function getProfile(): Promise<Profile> {
  return {
    name: personalInfo.name,
    title: personalInfo.title,
    subtitle: personalInfo.subtitle,
    email: personalInfo.email,
    location: personalInfo.location,
    description: personalInfo.description,
    socials: { ...personalInfo.socials },
    skills: personalInfo.skills.map((skill) => ({ ...skill })),
    experience: personalInfo.experience.map((item) => ({ ...item })),
    rotatingTitles: [
      personalInfo.title,
      "Backend-minded Product Builder",
      "Interactive Web Specialist",
      "AI Tooling Explorer",
    ],
    projects: personalInfo.projects.map((project, index) => ({
      ...project,
      tags: [...project.tags],
      featured: index < 4,
    })),
  };
}

export async function getProjects(): Promise<Project[]> {
  const profile = await getProfile();
  return profile.projects;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.featured);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const blogPosts = await getBlogPosts();
  return blogPosts.find((post) => post.slug === slug);
}

export async function deliverContactMessage(submission: ContactSubmission) {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    console.info("Contact submission received", {
      name: submission.name,
      email: submission.email,
      messageLength: submission.message.length,
    });
    return { provider: "console" as const };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: siteConfig.contactFrom,
      to: siteConfig.contactTo,
      reply_to: submission.email,
      subject: `Portfolio message from ${submission.name}`,
      text: [
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        "",
        submission.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to deliver contact message");
  }

  return { provider: "resend" as const };
}
