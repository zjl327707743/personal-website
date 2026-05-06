import { Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/SocialIcons";
import { personalInfo } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-zinc-800/50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo */}
          <div className="text-sm text-zinc-500">
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              CZ
            </span>
            .dev
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-zinc-500 transition-all duration-300 hover:text-zinc-100 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-zinc-500 transition-all duration-300 hover:text-zinc-100 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={personalInfo.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-zinc-500 transition-all duration-300 hover:text-zinc-100 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            >
              <TwitterIcon size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p className="flex items-center gap-1 text-sm text-zinc-600">
            &copy; {currentYear} Carlo Zhao. Built with{" "}
            <Heart size={12} className="text-red-500/70" />
          </p>
        </div>
      </div>
    </footer>
  );
}
