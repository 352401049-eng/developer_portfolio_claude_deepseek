export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  category: string;
}

export interface Experience {
  type: "work" | "edu";
  title: string;
  org: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface Profile {
  name: string;
  titleLine: string;
  bio: string;
  avatarUrl: string | null;
  socialLinks: SocialLink[];
  skills: Skill[];
  experiences: Experience[];
}
