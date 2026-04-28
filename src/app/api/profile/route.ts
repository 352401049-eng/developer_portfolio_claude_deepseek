import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/profile
 * Public endpoint — returns the profile for display on the portfolio.
 * Assumes single-user setup: returns the first profile found.
 */
export async function GET() {
  try {
    const profile = await prisma.profile.findFirst();

    if (!profile) {
      return NextResponse.json({ error: "个人信息未找到" }, { status: 404 });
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
