import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("正在填充数据库...");

  // 创建管理员用户（用户名: admin, 密码: admin123）
  const passwordHash = await bcrypt.hash("admin123", 10);

  const user = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      passwordHash,
    },
  });

  console.log(`已创建用户: ${user.username}`);

  // 创建个人信息
  const profile = await prisma.profile.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      name: "张三",
      titleLine: "全栈工程师 · 创造优秀产品",
      bio: "我是一名热爱构建清晰、高性能 Web 应用的开发者。拥有 5 年全栈开发经验，专注于 React、Next.js 和 Node.js 技术栈。\n\n在编程之外，你会在开源社区、技术博客以及探索新技术的过程中找到我。我相信优秀的代码应该像优秀的文章一样——清晰、简洁、有力。\n\n目前正在寻找新的机会，欢迎与我联系。",
      avatarUrl: null,
      socialLinks: JSON.stringify([
        { platform: "GitHub", url: "https://github.com", icon: "github" },
        { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
        { platform: "邮箱", url: "mailto:hello@example.com", icon: "email" },
      ]),
      skills: JSON.stringify([
        { name: "TypeScript", category: "前端" },
        { name: "React", category: "前端" },
        { name: "Next.js", category: "前端" },
        { name: "Tailwind CSS", category: "前端" },
        { name: "Vue.js", category: "前端" },
        { name: "Node.js", category: "后端" },
        { name: "Python", category: "后端" },
        { name: "PostgreSQL", category: "后端" },
        { name: "Prisma", category: "后端" },
        { name: "Redis", category: "后端" },
        { name: "Docker", category: "工具" },
        { name: "Git", category: "工具" },
        { name: "Linux", category: "工具" },
        { name: "AWS", category: "云服务" },
      ]),
      experiences: JSON.stringify([]),
    },
  });

  console.log(`已创建个人信息: ${profile.name}`);

  // 创建示例项目
  const sampleProjects = [
    {
      slug: "task-management-app",
      title: "团队协作任务管理平台",
      summary: "支持实时协作、看板视图和自动化工作流的任务管理系统，帮助团队高效完成项目。",
      description: "## 项目概述\n\n一个功能完善的任务管理平台，专为中小型技术团队设计。支持看板和列表双视图、实时协作编辑、自定义工作流和自动化规则。\n\n## 核心功能\n\n- **实时协作**：基于 WebSocket 的任务实时同步，多人可同时编辑\n- **看板视图**：拖拽式看板管理，支持自定义列和工作流\n- **自动化规则**：当任务状态变更时自动触发通知、分配等操作\n- **团队空间**：多工作区隔离，基于角色的权限控制\n- **活动时间线**：记录所有变更历史，方便追溯\n\n## 技术架构\n\n- **前端**：Next.js 14、TypeScript、Tailwind CSS、Framer Motion\n- **后端**：Next.js API Routes、Prisma ORM\n- **数据库**：PostgreSQL\n- **实时通信**：WebSocket（Socket.io）\n- **认证**：NextAuth.js、OAuth 2.0\n\n## 项目亮点\n\n实现了复杂的前端状态管理和乐观更新策略，确保在实时协作场景下 UI 的流畅体验。后端采用事件驱动架构，将核心业务逻辑与通知、日志等副作用解耦。",
      tags: JSON.stringify(["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "WebSocket"]),
      githubUrl: "https://github.com/example/task-manager",
      demoUrl: "https://task-manager.example.com",
      isPublished: true,
      isFeatured: true,
      sortOrder: 2,
    },
    {
      slug: "dev-blog-platform",
      title: "开发者博客平台",
      summary: "基于 MDX 的静态博客系统，支持自定义组件嵌入、全文搜索和 RSS 订阅。",
      description: "## 项目概述\n\n一个面向开发者的博客平台，将静态网站生成的速度与 MDX 的灵活性完美结合。支持在 Markdown 中嵌入 React 组件，实现丰富的交互式内容。\n\n## 核心功能\n\n- **MDX 内容**：在博客文章中嵌入自定义 React 组件\n- **代码高亮**：基于 Shiki 的语法高亮，支持暗色主题\n- **全文搜索**：基于 FlexSearch 的客户端搜索，无需后端服务\n- **RSS/Atom**：自动生成订阅源\n- **SEO 优化**：动态生成 OG 图片、自动生成 Sitemap\n\n## 技术架构\n\n- **框架**：Next.js（App Router）、Contentlayer\n- **样式**：Tailwind CSS\n- **搜索**：FlexSearch\n- **部署**：Vercel\n\n## 项目亮点\n\n实现了编译时类型安全的 MDX 处理管线，在构建阶段即可检测内容错误。设计了一套灵活的插件架构，支持自定义语法高亮主题和组件库。",
      tags: JSON.stringify(["Next.js", "MDX", "TypeScript", "Tailwind CSS", "Contentlayer"]),
      githubUrl: "https://github.com/example/dev-blog",
      demoUrl: null,
      isPublished: true,
      isFeatured: true,
      sortOrder: 1,
    },
    {
      slug: "api-monitoring-dashboard",
      title: "API 监控仪表盘",
      summary: "实时监控 API 性能指标的仪表盘，支持自定义告警、数据回溯和团队通知。",
      description: "## 项目概述\n\n一个面向后端团队的 API 监控平台，提供实时性能指标可视化、智能告警和历史数据分析。帮助团队在问题影响用户之前快速定位和修复。\n\n## 核心功能\n\n- **实时指标**：请求量、延迟分布、错误率的实时可视化\n- **智能告警**：基于阈值的多级告警，支持 Slack / 邮件 / 飞书通知\n- **历史分析**：7 天 / 30 天数据回溯，趋势分析\n- **自定义仪表盘**：拖拽式布局，自由组合监控面板\n- **团队协作**：支持多人订阅同一告警规则\n\n## 技术架构\n\n- **前端**：React、D3.js、Tailwind CSS\n- **后端**：Node.js、Express\n- **数据库**：TimescaleDB（时序数据）\n- **消息队列**：Redis\n- **部署**：Docker Compose、AWS ECS\n\n## 项目亮点\n\n针对时序数据查询做了大量优化，通过物化视图和预聚合策略将 30 天趋势图查询时间控制在 200ms 以内。前端采用虚拟滚动处理海量日志展示。",
      tags: JSON.stringify(["React", "Node.js", "D3.js", "Docker", "AWS", "Redis"]),
      githubUrl: "https://github.com/example/api-monitor",
      demoUrl: "https://monitor.example.com",
      isPublished: true,
      isFeatured: false,
      sortOrder: 0,
    },
  ];

  for (const projectData of sampleProjects) {
    const project = await prisma.project.upsert({
      where: { slug: projectData.slug },
      update: {},
      create: projectData,
    });
    console.log(`已创建项目: ${project.title}`);
  }

  // 创建默认系统设置
  const defaultSettings = [
    { key: "siteTitle", value: "张三 — 开发者作品集" },
    { key: "siteDescription", value: "全栈工程师，专注于 React、Next.js 和 Node.js。用现代 Web 技术创造优秀产品。" },
    { key: "faviconUrl", value: "" },
  ];

  for (const setting of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }

  console.log("数据填充完成！");
  console.log("\n登录信息：");
  console.log("  地址:     http://localhost:3000/admin/login");
  console.log("  用户名:   admin");
  console.log("  密码:     admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
