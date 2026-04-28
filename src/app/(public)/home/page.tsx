import { prisma } from "@/lib/prisma";
import { HeroSection } from "@/components/public/HeroSection";
import { AboutSection } from "@/components/public/AboutSection";
import { ProjectsSection } from "@/components/public/ProjectsSection";
import type { Profile } from "@/features/profile/types";
import type { Project as ProjectType } from "@/features/projects/types";

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function HomePage() {
  // Fetch profile
  const profileRecord = await prisma.profile.findFirst();
  const profile: Profile | null = profileRecord
    ? {
        name: profileRecord.name,
        titleLine: profileRecord.titleLine,
        bio: profileRecord.bio,
        avatarUrl: profileRecord.avatarUrl,
        socialLinks: JSON.parse(profileRecord.socialLinks),
        skills: JSON.parse(profileRecord.skills),
        experiences: JSON.parse(profileRecord.experiences),
      }
    : null;

  // Fetch published projects
  const projectRecords = await prisma.project.findMany({
    where: {
      isPublished: true,
      deletedAt: null,
    },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "desc" }],
  });

  const projects: ProjectType[] = projectRecords.map((p) => ({
    ...p,
    tags: JSON.parse(p.tags),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return (
    <>
      <HeroSection profile={profile} />
      <AboutSection profile={profile} />
      <ProjectsSection projects={projects} />
    </>
  );
}
