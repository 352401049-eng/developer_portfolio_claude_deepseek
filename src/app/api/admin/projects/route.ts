import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";
import slugifyLib from "slugify";

/**
 * GET /api/admin/projects
 * Admin endpoint — returns all projects including unpublished, excluding soft-deleted.
 */
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const projects = await prisma.project.findMany({
      where: { deletedAt: null },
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

/**
 * POST /api/admin/projects
 * Creates a new project. Generates a unique slug from the title.
 */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const body = await request.json();

    // Generate a unique slug
    let baseSlug = slugifyLib(body.title, { lower: true, strict: true });
    let slug = baseSlug;

    // Ensure slug uniqueness
    let counter = 1;
    while (await prisma.project.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Get the next sort order (place at the end)
    const maxOrder = await prisma.project.aggregate({
      _max: { sortOrder: true },
    });
    const nextOrder = (maxOrder._max.sortOrder ?? -1) + 1;

    const project = await prisma.project.create({
      data: {
        slug,
        title: body.title,
        summary: body.summary || "",
        description: body.description || "",
        coverUrl: body.coverUrl,
        tags: JSON.stringify(body.tags || []),
        githubUrl: body.githubUrl,
        demoUrl: body.demoUrl,
        isPublished: body.isPublished ?? false,
        isFeatured: body.isFeatured ?? false,
        sortOrder: nextOrder,
      },
    });

    return NextResponse.json(
      {
        ...project,
        tags: JSON.parse(project.tags),
        createdAt: project.createdAt.toISOString(),
        updatedAt: project.updatedAt.toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "创建项目失败", code: 500 },
      { status: 500 }
    );
  }
}
