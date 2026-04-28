import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/admin/ProjectForm";

interface EditProjectPageProps {
  params: { id: string };
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const project = await prisma.project.findFirst({
    where: {
      id: params.id,
      deletedAt: null,
    },
  });

  if (!project) {
    notFound();
  }

  const tags = JSON.parse(project.tags) as string[];

  return (
    <div>
      <h1 className="mb-6 text-h2">编辑项目</h1>
      <ProjectForm
        initialData={{
          ...project,
          tags,
          createdAt: project.createdAt.toISOString(),
          updatedAt: project.updatedAt.toISOString(),
        }}
      />
    </div>
  );
}
