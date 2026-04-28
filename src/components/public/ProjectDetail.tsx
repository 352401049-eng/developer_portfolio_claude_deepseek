import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";

interface ProjectDetailProps {
  project: {
    title: string;
    summary: string;
    description: string;
    tags: string[];
    githubUrl: string | null;
    demoUrl: string | null;
    coverUrl: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <article className="mx-auto max-w-content px-6 py-16">
      {/* Back link */}
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
      >
        <ArrowLeft size={16} />
        返回首页
      </Link>

      {/* Cover */}
      <div className="mb-8 flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
        {project.coverUrl ? (
          <img
            src={project.coverUrl}
            alt={project.title}
            className="h-full w-full rounded-lg object-cover"
          />
        ) : (
          <span className="text-5xl font-bold text-gray-300">
            {project.title[0]}
          </span>
        )}
      </div>

      {/* Title & summary */}
      <h1 className="mb-2 text-h1">{project.title}</h1>
      <p className="mb-6 text-lg text-[var(--color-muted)]">{project.summary}</p>

      {/* Tags */}
      <div className="mb-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* External links */}
      <div className="mb-8 flex gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
          >
            <Github size={16} />
            源代码
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm text-white hover:opacity-90 transition-opacity"
          >
            <ExternalLink size={16} />
            在线演示
          </a>
        )}
      </div>

      {/* Description */}
      <div className="prose max-w-none">
        <p>{project.description}</p>
      </div>
    </article>
  );
}
