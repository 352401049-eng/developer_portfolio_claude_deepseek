export const siteConfig = {
  name: "开发者作品集",
  description: "展示编程作品与技术能力的个人作品集网站。",
  url: process.env.NEXTAUTH_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export const navigationItems = [
  { label: "关于", href: "#about" },
  { label: "项目", href: "#projects" },
] as const;

export const adminNavItems = [
  { label: "仪表盘", href: "/admin", icon: "LayoutDashboard" },
  { label: "项目管理", href: "/admin/projects", icon: "FolderKanban" },
  { label: "个人信息", href: "/admin/profile", icon: "UserCircle" },
  { label: "系统设置", href: "/admin/settings", icon: "Settings" },
] as const;
