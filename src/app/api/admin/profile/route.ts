import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/admin/profile
 * Returns the authenticated user's profile for editing.
 */
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: session.user.id },
    });

    if (!profile) {
      return NextResponse.json({ error: "个人信息未找到", code: 404 }, { status: 404 });
    }

    return NextResponse.json({
      name: profile.name,
      titleLine: profile.titleLine,
      bio: profile.bio,
      avatarUrl: profile.avatarUrl,
      socialLinks: JSON.parse(profile.socialLinks),
      skills: JSON.parse(profile.skills),
      experiences: JSON.parse(profile.experiences),
    });
  } catch {
    return NextResponse.json(
      { error: "获取个人信息失败", code: 500 },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/profile
 * Updates the authenticated user's profile.
 */
export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const body = await request.json();

    const profile = await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: {
        name: body.name,
        titleLine: body.titleLine,
        bio: body.bio,
        avatarUrl: body.avatarUrl,
        socialLinks: JSON.stringify(body.socialLinks || []),
        skills: JSON.stringify(body.skills || []),
        experiences: JSON.stringify(body.experiences || []),
      },
      create: {
        userId: session.user.id,
        name: body.name || "",
        titleLine: body.titleLine || "",
        bio: body.bio || "",
        avatarUrl: body.avatarUrl,
        socialLinks: JSON.stringify(body.socialLinks || []),
        skills: JSON.stringify(body.skills || []),
        experiences: JSON.stringify(body.experiences || []),
      },
    });

    return NextResponse.json({
      name: profile.name,
      titleLine: profile.titleLine,
      bio: profile.bio,
      avatarUrl: profile.avatarUrl,
      socialLinks: JSON.parse(profile.socialLinks),
      skills: JSON.parse(profile.skills),
      experiences: JSON.parse(profile.experiences),
    });
  } catch {
    return NextResponse.json(
      { error: "更新个人信息失败", code: 500 },
      { status: 500 }
    );
  }
}
