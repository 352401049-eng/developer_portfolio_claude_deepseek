import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";

/**
 * PUT /api/admin/projects/sort
 * Updates project sort order in bulk.
 * Body: { orderedIds: string[] }
 *
 * Assigns sortOrder 0, 1, 2... to the IDs in the order they appear.
 */
export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const { orderedIds } = (await request.json()) as { orderedIds: string[] };

    if (!Array.isArray(orderedIds)) {
      return NextResponse.json(
        { error: "orderedIds must be an array", code: 400 },
        { status: 400 }
      );
    }

    // Update each project's sortOrder in a transaction
    await prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.project.update({
          where: { id },
          data: { sortOrder: index },
        })
      )
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "更新排序失败", code: 500 },
      { status: 500 }
    );
  }
}
