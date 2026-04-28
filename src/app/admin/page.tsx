import { redirect } from "next/navigation";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const projectCount = await prisma.project.count({
    where: { deletedAt: null },
  });

  const publishedCount = await prisma.project.count({
    where: { isPublished: true, deletedAt: null },
  });

  return (
    <div>
      <h1 className="mb-2 text-h2">仪表盘</h1>
      <p className="mb-8 text-[var(--color-muted)]">
        欢迎回来，{session?.user?.name || "管理员"}。
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">项目总数</p>
          <p className="mt-1 text-3xl font-bold">{projectCount}</p>
        </div>

        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">已发布</p>
          <p className="mt-1 text-3xl font-bold">{publishedCount}</p>
        </div>

        <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
          <p className="text-sm text-[var(--color-muted)]">草稿</p>
          <p className="mt-1 text-3xl font-bold">{projectCount - publishedCount}</p>
        </div>
      </div>
    </div>
  );
}
