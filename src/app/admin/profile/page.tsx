import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth } from "@/features/auth/config";
import { ProfileEditor } from "@/components/admin/ProfileEditor";

export default async function AdminProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { profile: true },
  });

  const profile = user?.profile;

  return (
    <div>
      <h1 className="mb-6 text-h2">个人信息</h1>
      <ProfileEditor
        initialData={
          profile
            ? {
                name: profile.name,
                titleLine: profile.titleLine,
                bio: profile.bio,
                avatarUrl: profile.avatarUrl,
                socialLinks: JSON.parse(profile.socialLinks),
                skills: JSON.parse(profile.skills),
                experiences: JSON.parse(profile.experiences),
              }
            : undefined
        }
      />
    </div>
  );
}
