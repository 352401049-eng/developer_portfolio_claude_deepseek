import Link from "next/link";

interface ProjectCardProps {
  title: string;
  summary: string;
  tags: string[];
  slug: string;
  coverUrl?: string | null;
}

export function ProjectCard({ title, summary, tags, slug, coverUrl }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block rounded-lg border border-[var(--color-border)] bg-white transition-transform hover:scale-[1.02]"
    >
      {/* Cover image or placeholder */}
      <div className="flex h-40 items-center justify-center rounded-t-lg bg-gradient-to-br from-gray-100 to-gray-200">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={title}
            className="h-full w-full rounded-t-lg object-cover"
          />
        ) : (
          <span className="text-3xl font-bold text-gray-300">
            {title[0].toUpperCase()}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="mb-1 text-h3 group-hover:text-[var(--color-accent)] transition-colors">
          {title}
        </h3>
        <p className="mb-3 line-clamp-2 text-sm text-[var(--color-muted)]">
          {summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              +{tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
