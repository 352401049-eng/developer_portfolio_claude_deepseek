import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectDetail } from "@/components/public/ProjectDetail";

interface ProjectPageProps {
  params: { slug: string };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await prisma.project.findFirst({
    where: {
      slug: params.slug,
      isPublished: true,
      deletedAt: null,
    },
  });

  if (!project) {
    notFound();
  }

  // Parse JSON fields
  const tags = JSON.parse(project.tags) as string[];

  return (
    <ProjectDetail
      project={{
        ...project,
        tags,
        createdAt: project.createdAt.toISOString(),
        updatedAt: project.updatedAt.toISOString(),
      }}
    />
  );
}
