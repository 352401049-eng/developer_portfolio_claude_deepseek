import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/projects
 * Public endpoint — returns published projects for display.
 * Ordered by isFeatured (desc), then sortOrder (desc).
 */
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: {
        isPublished: true,
        deletedAt: null,
      },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "desc" }],
    });

    const parsed = projects.map((p) => ({
      ...p,
      tags: JSON.parse(p.tags),
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
      deletedAt: p.deletedAt?.toISOString() ?? null,
    }));

    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(
      { error: "获取项目列表失败", code: 500 },
      { status: 500 }
    );
  }
}
