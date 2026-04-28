import { Github, Linkedin, Mail, FileText } from "lucide-react";
import type { Profile } from "@/features/profile/types";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github size={20} />,
  linkedin: <Linkedin size={20} />,
  email: <Mail size={20} />,
  blog: <FileText size={20} />,
};

interface HeroSectionProps {
  profile: Profile | null;
}

export function HeroSection({ profile }: HeroSectionProps) {
  // Fallback when no profile exists yet
  const name = profile?.name || "开发者";
  const titleLine = profile?.titleLine || "全栈工程师 · 创造优秀产品";
  const socialLinks = profile?.socialLinks || [];

  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
      {/* Avatar */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
        <span className="text-3xl font-bold">
          {name[0]}
        </span>
      </div>

      {/* Name */}
      <h1 className="mb-3 text-h1">{name}</h1>

      {/* Title Line */}
      <p className="mb-8 max-w-md text-lg text-[var(--color-muted)]">
        {titleLine}
      </p>

      {/* Social Links */}
      {socialLinks.length > 0 && (
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-[var(--color-muted)] transition-colors hover:bg-gray-100 hover:text-[var(--color-foreground)]"
              aria-label={link.platform}
            >
              {iconMap[link.icon] || <FileText size={20} />}
            </a>
          ))}
        </div>
      )}

      {/* Scroll indicator */}
      <div className="mt-16 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[var(--color-muted)]"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
