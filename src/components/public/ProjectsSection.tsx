import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/features/projects/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="mx-auto max-w-content px-6 py-section">
      <h2 className="mb-8 text-h2">项目作品</h2>

      {projects.length === 0 ? (
        <p className="text-[var(--color-muted)]">暂无项目展示。</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              summary={project.summary}
              tags={project.tags}
              slug={project.slug}
              coverUrl={project.coverUrl}
            />
          ))}
        </div>
      )}
    </section>
  );
}
