import type { Profile } from "@/features/profile/types";

const categoryColors: Record<string, string> = {
  "前端": "bg-blue-50 text-blue-700",
  "后端": "bg-green-50 text-green-700",
  "工具": "bg-purple-50 text-purple-700",
  "云服务": "bg-orange-50 text-orange-700",
};

interface AboutSectionProps {
  profile: Profile | null;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const bio = profile?.bio || "暂无个人简介。";
  const skills = profile?.skills || [];

  // Group skills by category
  const groupedSkills = skills.reduce<Record<string, typeof skills>>(
    (acc, skill) => {
      const cat = skill.category || "其他";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {}
  );

  return (
    <section id="about" className="mx-auto max-w-content px-6 py-section">
      <h2 className="mb-8 text-h2">关于我</h2>

      <div className="mb-10 max-w-2xl text-[var(--color-foreground)] leading-relaxed">
        {bio.split("\n\n").map((paragraph, i) => (
          <p key={i} className="mb-4">{paragraph}</p>
        ))}
      </div>

      {/* Skills grouped by category */}
      {Object.keys(groupedSkills).length > 0 && (
        <div className="space-y-6">
          {Object.entries(groupedSkills).map(([category, catSkills]) => (
            <div key={category}>
              <h3 className="mb-3 text-sm font-medium text-[var(--color-muted)]">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      categoryColors[category] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
