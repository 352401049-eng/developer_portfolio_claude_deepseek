import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";

/**
 * PUT /api/admin/projects/[id]
 * Updates an existing project.
 */
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const body = await request.json();

    const project = await prisma.project.update({
      where: { id: params.id },
      data: {
        title: body.title,
        summary: body.summary,
        description: body.description,
        coverUrl: body.coverUrl,
        tags: body.tags ? JSON.stringify(body.tags) : undefined,
        githubUrl: body.githubUrl,
        demoUrl: body.demoUrl,
        isPublished: body.isPublished,
        isFeatured: body.isFeatured,
      },
    });

    return NextResponse.json({
      ...project,
      tags: JSON.parse(project.tags),
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "更新项目失败", code: 500 },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/projects/[id]
 * Soft-deletes a project by setting deletedAt.
 */
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    await prisma.project.update({
      where: { id: params.id },
      data: { deletedAt: new Date() },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "删除项目失败", code: 500 },
      { status: 500 }
    );
  }
}
