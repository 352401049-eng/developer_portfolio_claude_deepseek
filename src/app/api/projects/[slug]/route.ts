import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/projects/[slug]
 * Public endpoint — returns a single published project by slug.
 */
export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const project = await prisma.project.findFirst({
      where: {
        slug: params.slug,
        isPublished: true,
        deletedAt: null,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: "项目未找到", code: 404 },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ...project,
      tags: JSON.parse(project.tags),
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "获取项目详情失败", code: 500 },
      { status: 500 }
    );
  }
}
