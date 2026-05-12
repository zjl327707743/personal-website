import type { ContactSubmission } from "@/lib/types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactSubmission(input: unknown): ContactSubmission {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid contact payload");
  }

  const payload = input as Record<string, unknown>;
  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim().toLowerCase();
  const message = String(payload.message ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    throw new Error("Name must be between 2 and 80 characters");
  }

  if (!emailPattern.test(email) || email.length > 120) {
    throw new Error("Please provide a valid email address");
  }

  if (message.length < 10 || message.length > 3000) {
    throw new Error("Message must be between 10 and 3000 characters");
  }

  return { name, email, message };
}
