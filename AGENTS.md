# AGENTS.md

> 本项目指导文件，定义 AI 代理和开发者在项目中的协作规则。
> 版本：v1.0 | 日期：2026-04-28

---

## 1. 项目概述

**个人作品集网站** — 一个面向开发者的全栈作品展示平台。同一份代码同时服务：
- **前端展示层**：访客看到的精致作品集（Hero、关于我、项目展示）
- **后台控制台**：可视化的内容管理系统（项目/个人信息/统计管理）

**技术栈**：Next.js 14+ (App Router) + TypeScript (strict) + Tailwind CSS + Prisma + SQLite/PostgreSQL + NextAuth.js

**部署**：Vercel（免费额度）

---

## 2. 开发规范

### 2.1 目录结构原则

严格遵循功能模块组织（Feature-based），禁止按文件类型堆叠：

src/
├── app/           # 仅路由与页面布局，不放业务逻辑
├── components/    # 可复用 UI 组件，按 public / admin / ui 分组
├── features/      # 业务模块 (profile, projects, auth, stats) — API 客户端、hooks、类型定义
├── lib/           # 纯工具函数、服务端逻辑 (prisma client, markdown 处理, upload 等)
├── config/        # 默认配置常量
└── middleware.ts  # 全局路由保护与基础统计拦截
- **组件拆分**：页面组件（`app/`）负责数据获取与布局组合；业务逻辑封装到对应的 `features/` 模块中；通用 UI 原子组件（Button、Modal 等）放入 `components/ui/`。
- **文件命名**：统一使用 **PascalCase** 命名组件和类，**camelCase** 命名工具函数和变量，**kebab-case** 命名目录（保留路由组目录 `(public)` 等约定除外）。

### 2.2 分支与提交规范

- 分支策略：`main` → 生产分支（部署到 Vercel）；功能开发在 `feature/xxx` 分支，修复在 `fix/xxx`，完成后通过 PR 合并。
- 提交信息格式：`type(scope): 描述`，例如 `feat(projects): 添加拖拽排序功能`。类型包括：`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`。

### 2.3 环境变量

所有敏感配置**绝不**硬编码或提交到仓库。使用 `.env.local` 存放本地秘密，并通过 `.env.example` 提供键名模板。生产环境通过 Vercel Dashboard 注入。

关键变量：
- `DATABASE_URL` — 数据库连接字符串
- `NEXTAUTH_SECRET` — 加密 session 的密钥
- `NEXTAUTH_URL` — 应用根 URL
- `BLOB_READ_WRITE_TOKEN`（生产环境文件上传用）

---

## 3. 代码风格

### 3.1 TypeScript

- 启用 `strict` 模式，禁用 `any`。如需暂时绕过必须注释说明原因，且范围最小化。
- 所有 API 接口、组件 Props 必须定义显式类型或接口，使用 `interface` 而非 `type` 表示对象结构（除非必须用联合类型）。
- 服务端数据查询（Prisma）结果类型自动推导，不重复声明。

### 3.2 Tailwind CSS

- 优先使用原子类构建布局，仅在复杂状态或自定义值需求时通过 `@apply` 抽取组件类。
- 颜色、间距、字体大小遵循设计系统（可查看 `tailwind.config.ts` 中的扩展）。
- 避免内联 `style` 属性，除非是动态计算值（如动画中的 transform）。
- 响应式顺序：`mobile-first`，最小断点 `sm` (640px) 起步，逐渐向上适配。

### 3.3 组件规范

- 组件导出默认使用 `export default function ComponentName() {}`，内部 hooks 靠顶声明。
- 服务端组件与客户端组件明确区分：
  - 需要交互、状态、浏览器 API 的组件添加 `'use client'` 指令。
  - 数据获取组件保持服务端组件，通过 props 将数据传入客户端组件。
- 事件处理函数命名：`handle` + 动作，如 `handleDelete`、`handleSortEnd`。
- 禁止在组件内直接写 API 调用，使用 `features/` 中封装好的 hooks（如 `useProjects`）来获取数据和管理状态。

### 3.4 数据获取

- 公开页面数据优先使用 **服务端数据获取**（Server Components 内直接 `await` 调用 Prisma 或 API），提升首屏性能。
- 后台控制台采用客户端数据请求模式，使用自定义 hooks（基于 `swr` 或 `react-query`，若引入）管理请求状态。
- 所有与后端交互的 API 调用封装在 `features/<domain>/api.ts` 中，输入输出类型严格定义。
- 数据突变（POST/PUT/DELETE）后必须重新验证相关数据（使用 `mutate` 或路由刷新），保证界面一致性。

---

## 4. 测试要求

### 4.1 单元测试

- 对关键工具函数、认证逻辑、数据验证函数编写单元测试（使用 Vitest + Testing Library）。
- 覆盖：markdown 安全渲染、文件上传校验、排序算法、权限中间件等。
- 要求：MVP 阶段核心链路测试覆盖率 ≥ 60%。

### 4.2 集成/端到端测试

- 使用 Playwright 或 Cypress 测试关键用户流程：
  - 管理员登录 → 新增项目 → 编辑项目 → 拖拽排序 → 发布前后对比
  - 访客浏览首页、项目详情、社交链接点击
- 测试环境：本地运行全栈应用，数据库使用 SQLite（可重置）。

### 4.3 测试运行

- 代码提交前必须通过所有现有测试。在 CI 中配置自动化测试（如有）。
- 新增功能必须附带相应测试，否则不予合并。

---

## 5. 安全注意事项

### 5.1 认证与鉴权

- 后台路由（`/admin/*`）和 API（`/api/admin/*`）**必须**经过 NextAuth 中间件验证。新增此类路由时，必须检查 `middleware.ts` 的匹配规则是否包含。
- 服务端 API 不能仅依赖客户端状态，每次写操作必须从 session 中再次验证用户身份。

### 5.2 XSS 防护

- Markdown 渲染**只能**使用 `react-markdown`，且严禁启用 `rehype-raw` 插件。用户输入的 HTML 代码应被转义显示为纯文本。
- 任何由用户生成内容（如项目标题、简介）直接渲染时，React 默认转义已足够，但禁止使用 `dangerouslySetInnerHTML`。

### 5.3 文件上传安全

- 上传接口必须：
  1. 检查文件类型（MIME + 文件头魔术数字），仅允许 `image/jpeg`, `image/png`, `image/webp`。
  2. 限制文件大小 ≤ 2MB。
  3. 使用 `sharp` 处理并重命名文件，不保留原始文件名。
  4. 上传目录或 Blob 路径禁止执行任何脚本。

### 5.4 敏感数据

- 密码必须使用 `bcrypt`（≥ 10 轮）哈希存储。
- 日志和错误响应中不能泄露密码、数据库结构、栈信息（生产环境关闭详细错误）。
- IP 地址仅以哈希形式存储于访问统计，不记录原始 IP。

---

## 6. 性能与可维护性

### 6.1 图片优化

- 所有用户上传的图片必须通过 Next.js `<Image>` 组件渲染，设置 `width`/`height` 或 `fill`，并始终提供 `alt` 属性。
- 上传时服务端可利用 `sharp` 限制最大宽度（如 800px），减少存储和加载开销。

### 6.2 动画

- 仅使用 `framer-motion` 实现可控动画（页面渐入、hover 效果），避免重排/重绘。
- 不滥用动画，保持页面响应轻快。

### 6.3 目录与代码清洁

- 删除无用导入和死代码（使用 ESLint 插件 `unused-imports`）。
- 每个文件有明确责任，长度不宜超过 300 行（组件过大部分提取子组件或 hooks）。
- 复杂逻辑必须添加注释，业务模块需补充简要说明 README（可选）。

---

## 7. 注意事项

### 7.1 软删除

- 删除项目时只设置 `deletedAt`，**不执行物理删除**。所有公开查询必须过滤 `deletedAt IS NULL`。回收站功能（v1.2）实现前，后台列表也过滤已删除项目。
- 恢复功能：将 `deletedAt` 置为 `null` 即可。

### 7.2 排序逻辑

- 项目排序依据：`isFeatured` 降序优先，然后 `sortOrder` 降序。拖拽排序仅更新 `sortOrder` 字段，且数值从 0 开始连续无间隔。
- 前台展示与后台列表使用相同的排序逻辑，由 `features/projects/api.ts` 中的函数统一处理。

### 7.3 访问统计 (v1.1)

- 统计数据上报采用轻量级方式：客户端 `useEffect` 内 `fetch`（可异步发送），不阻塞页面。
- 任何时候都不使用第三方统计 SDK，保护访客隐私。

### 7.4 SEO 与元数据

- 每个公开页面必须导出 `metadata` 或使用 `generateMetadata`，动态填充标题、描述、Open Graph 信息。
- 项目详情页的 og:image 应使用项目封面图（若有），否则使用默认站点图片。

### 7.5 开发环境

- 项目使用 SQLite 作为开发数据库，本地零配置启动。
- 运行 `npm run dev` 前确保执行 `npx prisma migrate dev` 初始化数据库。
- 文件上传在开发环境中保存到 `public/uploads`，并自动被 `.gitignore` 忽略上传内容。

---

## 8. 协作指引

当 AI 代理或新开发者加入项目时，请遵循以下流程：

1. 阅读项目根目录的 `README.md`（包含本地搭建步骤）。
2. 理解本 `AGENTS.md` 中定义的规则和架构。
3. 在编码前，如果是新功能，先查阅 PRD 和技术设计文档，明确规格和边界。
4. 遵循 **模块化开发**：先从 `features/` 定义所需类型和 API 接口，再实现页面和组件。
5. 所有改动必须通过代码检查（ESLint + TypeScript 编译）后方可提交。

---

> 以上规则用于保证代码质量和项目一致性，开发中发现不合理或无覆盖的点，请与维护者讨论后更新本文档。