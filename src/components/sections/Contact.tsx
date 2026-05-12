"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/SocialIcons";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/lib/types";

export function Contact({ profile }: { profile: Profile }) {
  const contactInfo = [
    { icon: Mail, label: "Email", value: profile.email },
    { icon: MapPin, label: "Location", value: profile.location },
  ];
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formState),
    });
    const payload = (await response.json()) as { message?: string; error?: string };

    if (!response.ok) {
      setStatus("error");
      setFeedback(payload.error ?? "Unable to send your message right now.");
      return;
    }

    setStatus("sent");
    setFeedback(payload.message ?? "Thanks. Your message has been received.");
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <SectionWrapper id="contact" className="px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Get In Touch"
          subtitle="Have a project in mind? Let's build something great together"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-4 rounded-xl border border-zinc-800/30 bg-zinc-900/20 p-5 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/30"
                >
                  <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm text-zinc-300">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-8 flex items-center gap-3">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Social
              </p>
              <div className="h-px flex-1 bg-zinc-800/50" />
            </div>
            <div className="mt-4 flex gap-3">
              {[
                { icon: GithubIcon, href: profile.socials.github },
                { icon: LinkedinIcon, href: profile.socials.linkedin },
                { icon: TwitterIcon, href: profile.socials.twitter },
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-zinc-800/30 bg-zinc-900/20 p-3 text-zinc-500 backdrop-blur-xl transition-all duration-300 hover:border-indigo-500/30 hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="relative rounded-2xl border border-zinc-800/50 bg-zinc-900/40 p-8 backdrop-blur-xl"
            >
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <div className="space-y-6">
                {/* Name */}
                <div className="group">
                  <label className="mb-2 block text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800/50 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 backdrop-blur-xl transition-all duration-300 focus:border-indigo-500/50 focus:outline-none focus:ring-1 focus:ring-indigo-500/20"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div className="group">
                  <label className="mb-2 block text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800/50 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 backdrop-blur-xl transition-all duration-300 focus:border-indigo-500/50 focus:outline-none focus:ring-1 focus:ring-indigo-500/20"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {/* Message */}
                <div className="group">
                  <label className="mb-2 block text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    rows={5}
                    className="w-full resize-none rounded-xl border border-zinc-800/50 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 backdrop-blur-xl transition-all duration-300 focus:border-indigo-500/50 focus:outline-none focus:ring-1 focus:ring-indigo-500/20"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>

                {/* Submit */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={status === "sending"}
                  >
                    <Send size={16} />
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </Button>
                </motion.div>
                {feedback ? (
                  <p
                    className={`text-sm ${
                      status === "error" ? "text-red-400" : "text-green-400"
                    }`}
                  >
                    {feedback}
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
