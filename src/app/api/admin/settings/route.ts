import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/admin/settings
 * Returns all site settings as a key-value object.
 */
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const settings = await prisma.siteSetting.findMany();
    const result: Record<string, string> = {};
    for (const s of settings) {
      result[s.key] = s.value;
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "获取设置失败", code: 500 },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/settings
 * Updates site settings. Body is key-value pairs.
 */
export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, string>;

    // Upsert each setting
    const operations = Object.entries(body).map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    );

    await prisma.$transaction(operations);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "保存设置失败", code: 500 },
      { status: 500 }
    );
  }
}
