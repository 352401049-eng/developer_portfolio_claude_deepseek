# 个人作品集网站 — 技术设计文档

> 版本：v1.0 | 日期：2026-04-28 | 状态：草案

---

## 1. 技术栈选择

### 1.1 整体架构

全栈 **Next.js** 应用（App Router），单一代码仓库同时承载：

- 面向访客的静态生成/服务端渲染页面（展示层）
- 面向管理员的控制台（SPA + API 路由）
- 一组 RESTful API 供两端共享调用

### 1.2 详细选型

| 层            | 技术                                                      | 版本/说明                                                   | 选型理由                                                     |
| ------------- | --------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| 框架          | **Next.js**                                               | 14+ (App Router)                                            | 前后端一体化，SSG/ISR 保证展示性能，API Routes 承载后台逻辑  |
| 语言          | **TypeScript**                                            | 5.x, strict 模式                                            | 类型安全，长期维护成本低                                     |
| 样式          | **Tailwind CSS**                                          | 3.x                                                         | 原子化 CSS 快速构建一致视觉，与简约设计高度契合              |
| 数据库 ORM    | **Prisma**                                                | 5.x                                                         | 类型安全查询，迁移管理便捷                                   |
| 数据库        | **SQLite** (MVP) → **PostgreSQL** (生产)                  | SQLite 用于本地零配置开发；后期切换仅需改 datasource 连接串 |                                                              |
| 认证          | **NextAuth.js v5**                                        | Credentials Provider                                        | 单用户密码登录，Session 持久化 7 天，中间件保护 `/admin`     |
| Markdown 编辑 | **@uiw/react-md-editor**                                  | —                                                           | 后台分栏编辑/预览，内置工具栏                                |
| Markdown 渲染 | **react-markdown + remark-gfm**                           | —                                                           | 安全（默认不解析 HTML），支持 GFM 表格/删除线                |
| 图标库        | **Lucide React**                                          | 最新                                                        | 轻量、Tree-shaking，图标风格统一                             |
| 动画          | **framer-motion**                                         | 11.x                                                        | 声明式页面滚动渐入、卡片 hover 微交互                        |
| 文件上传      | **Vercel Blob** (生产) / **本地 `public/uploads`** (开发) | —                                                           | 头像、封面图存储；限制图片类型与大小，前端使用 Next.js `<Image>` 优化 |
| 拖拽排序      | **@hello-pangea/dnd** (react-beautiful-dnd 的维护分支)    | —                                                           | 后台项目列表拖拽排序，支持 Strict Mode                       |
| 图表 (v1.1)   | **Recharts**                                              | 2.x                                                         | 轻量，React 组件化，用于访问统计可视化                       |
| 部署          | **Vercel**                                                | Hobby 免费额度                                              | 与 Next.js 深度集成，自动 CI/CD，边缘缓存                    |

### 1.3 备选方案对比

- **纯静态 + Headless CMS**：初期更快，但需要额外服务依赖，自定义能力受限，且无法实现自定义统计等深度功能。
- **前后端分离 (Go/Rust + React)**：性能优异，但开发周期长，对个人站点投入产出比低。

结论：**Next.js 全栈方案** 在开发效率、维护成本、性能三者间取得最佳平衡。

---

## 2. 项目结构

采用按**功能模块**（Feature-based）组织代码，而非纯按文件类型。这便于后期扩展功能而不产生交叉依赖混乱。

```
/
├── src/
│   ├── app/                      # Next.js App Router 页面与布局
│   │   ├── (public)/             # 访客展示层 (路由组，不改变 URL)
│   │   │   ├── layout.tsx        # 公共布局（Header/Footer）
│   │   │   ├── page.tsx          # 首页（Hero + 关于我 + 项目网格）
│   │   │   └── projects/
│   │   │       └── [slug]/page.tsx  # 项目详情页
│   │   ├── admin/                # 后台控制台
│   │   │   ├── layout.tsx        # 后台整体布局（侧边栏 + 内容区）
│   │   │   ├── page.tsx          # 仪表盘（概览）
│   │   │   ├── projects/         # 项目管理页面
│   │   │   │   ├── page.tsx      # 列表视图
│   │   │   │   └── [id]/edit/page.tsx  # 编辑项目
│   │   │   ├── profile/          # 个人信息编辑
│   │   │   ├── stats/            # 访问统计（v1.1）
│   │   │   └── settings/         # 系统设置
│   │   ├── api/                  # API 路由层
│   │   │   ├── profile/route.ts  # GET 公开个人信息
│   │   │   ├── projects/route.ts # GET 公开项目列表
│   │   │   ├── projects/[slug]/route.ts  # GET 项目详情
│   │   │   ├── admin/            # 鉴权后的管理 API
│   │   │   │   ├── profile/route.ts
│   │   │   │   ├── projects/route.ts     # POST (新建) + GET (列表)
│   │   │   │   ├── projects/[id]/route.ts  # PUT, DELETE
│   │   │   │   ├── projects/sort/route.ts  # PUT 批量更新排序
│   │   │   │   ├── upload/route.ts        # 文件上传
│   │   │   │   ├── settings/route.ts
│   │   │   │   └── stats/route.ts         # 统计获取 (v1.1)
│   │   │   ├── auth/             # NextAuth 接管
│   │   │   │   └── [...nextauth]/route.ts
│   │   │   └── track/route.ts    # 访问记录上报 (v1.1)
│   │   └── globals.css           # Tailwind 全局样式 & 自定义CSS变量
│   ├── components/               # 可复用组件
│   │   ├── ui/                   # 通用UI原子组件 (Button, Input, Modal, Card...)
│   │   ├── public/               # 访客侧组件
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   └── Footer.tsx
│   │   └── admin/                # 后台组件
│   │       ├── AdminSidebar.tsx
│   │       ├── ProjectForm.tsx   # 新建/编辑表单
│   │       ├── SkillManager.tsx
│   │       └── SortableProjectList.tsx
│   ├── features/                 # 功能模块（业务逻辑、hooks、类型）
│   │   ├── profile/              
│   │   │   ├── api.ts            # 调用个人信息 API 的客户端函数
│   │   │   └── types.ts
│   │   ├── projects/
│   │   │   ├── api.ts
│   │   │   ├── hooks.ts          # 项目相关hooks（useProjects等）
│   │   │   └── types.ts
│   │   ├── auth/
│   │   │   ├── config.ts         # NextAuth 配置
│   │   │   └── middleware.ts     # 鉴权中间件
│   │   └── stats/                # (v1.1)
│   ├── lib/                      # 工具函数与服务端逻辑
│   │   ├── prisma.ts             # Prisma Client 单例
│   │   ├── markdown.ts           # Markdown 渲染/安全处理
│   │   ├── upload.ts             # 文件上传处理（验证、存储）
│   │   ├── analytics.ts          # 统计记录辅助函数 (v1.1)
│   │   └── utils.ts
│   ├── config/                   # 网站默认配置常量
│   │   └── site.ts
│   └── middleware.ts             # Next.js 全局中间件（路由保护、统计拦截）
├── prisma/
│   └── schema.prisma             # 数据库模型定义
├── public/                       # 静态资源（上传文件、Favicon等）
│   └── uploads/                  # 本地开发上传目录
├── docs/                         # 技术文档
├── .env.local                    # 环境变量（本地）
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

**关键组织原则：**

- **`app/`** 只处理路由与数据获取，不写业务逻辑。
- **`components/`** 按使用场景拆分（公开/管理），避免循环引用。
- **`features/`** 封装每个业务域的数据获取 hooks 和类型，方便多页面复用。
- **`lib/`** 纯函数/服务端代码，供 API Route 或 Server Components 调用。
- **`middleware.ts`** 全局处理：拦截后台路径未登录请求，并通过 `X-Forwarded-For` 等记录基础访问信息。

---

## 3. 数据模型

使用 Prisma Schema 定义，以 **SQLite** 为起点设计，同时兼容 PostgreSQL。

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"     // 切换为 "postgresql" 仅需修改此处与连接字符串
  url      = env("DATABASE_URL")
}

// 单用户 (仅用于认证)
model User {
  id           String   @id @default(cuid())
  username     String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  profile      Profile?
}

// 个人信息 (1:1)
model Profile {
  id        String   @id @default(cuid())
  userId    String   @unique
  user      User     @relation(fields: [userId], references: [id])
  name      String
  titleLine String
  bio       String   // Markdown 文本
  avatarUrl String?
  socialLinks Json   // [{ platform: string, url: string, icon: string }]
  skills    Json     // [{ name: string, category: string }]
  experiences Json   // [{ type: 'work'|'edu', title: string, org: string, startDate: string, endDate?: string, description?: string }]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// 项目
model Project {
  id          String    @id @default(cuid())
  slug        String    @unique   // URL 友好标识 (自动生成或自定义)
  title       String
  summary     String
  description String    // Markdown
  coverUrl    String?
  tags        Json      // string[]
  githubUrl   String?
  demoUrl     String?
  isPublished Boolean   @default(false)
  isFeatured  Boolean   @default(false)
  sortOrder   Int       @default(0)  // 数值越大越靠前，支持拖拽排序
  deletedAt   DateTime?               // 软删除标记
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

// 系统设置 (键值对)
model SiteSetting {
  key       String @id
  value     String // 可存 JSON string
  updatedAt DateTime @updatedAt
}

// 页面访问记录 (v1.1+)
model PageView {
  id        String   @id @default(cuid())
  path      String
  referrer  String?
  userAgent String?
  ipHash    String?  // SHA-256 哈希后的 IP，匿名化
  timestamp DateTime @default(now())
}
```

### 字段设计说明

- **JSON 字段**：`tags`, `socialLinks`, `skills`, `experiences` 采用 `Json` 类型，避免多个关联表，简化单用户场景的查询与更新。前端直接序列化/反序列化，后台校验结构。
- **软删除**：`Project.deletedAt` 为 `null` 表示正常，非空表示已进入回收站。查询时全局过滤 `WHERE deletedAt IS NULL`。
- **排序**：`sortOrder` 整数，后台拖拽后调用批量更新接口，传入新的项目 ID 顺序数组，后端按顺序重新赋值 0,1,2...，实现无间隙排序。
- **IP 哈希**：统计时对 IP 加盐哈希存储，满足隐私合规，同时支持 UV 去重计算。
- **Slug 唯一性**：新建项目时可基于标题自动生成 slug（使用 `slugify` 库），并保证唯一，用于公开详情页路由。

---

## 4. 关键技术点

### 4.1 认证与中间件保护

**技术栈：** NextAuth.js v5 (Credentials Provider) + bcrypt

**流程：**

1. 使用 `NextAuth` 配置，provider 为 `credentials`，只验证用户名/密码（从 `User` 表查询，bcrypt 比对）。
2. Session 策略使用 JWT，设置 `maxAge: 7 * 24 * 60 * 60` 保持7天登录态。
3. 在项目根目录的 `middleware.ts` 中检查所有 `/admin` 开头的路径：
   ```ts
   export { auth as middleware } from "@/features/auth/config"
   export const config = { matcher: ["/admin/:path*"] }
   ```
   未登录请求重定向到登录页面（`/admin/login`）。
4. 登录页面本身独立，不暴露任何后台功能，输入错误无提示具体原因，防止枚举攻击。

**安全加固：**

- 密码使用 `bcrypt`（至少 10 轮哈希），不存储明文。
- 引入 `csrf` 防护：NextAuth 内置 CSRF token，前后端交互均携带。
- 敏感操作（如删除项目）在服务端再次校验 Session。

### 4.2 Markdown 编辑器与安全渲染

**后台编辑端：**

- 使用 `@uiw/react-md-editor`，提供分栏实时预览与标准工具栏。
- 编辑器与表单状态（React Hook Form + Zod 校验）集成，确保 Markdown 字符串有效性。
- 项目描述和简介字段均可编辑，内容自动保存至数据库。

**前台渲染 + XSS 防护：**

- 使用 `react-markdown` 配合 `remark-gfm` 插件。
- **安全关键**：`react-markdown` 默认不渲染原始 HTML 标签，任何 `<script>` 会被转义为文本，天然防止 XSS。但注意如果启用 `rehype-raw` 插件则会引入风险，本设计**禁止使用**该插件。
- 所有呈现的 Markdown 内容在服务端无需额外过滤，保证渲染管道唯一、可审计。

### 4.3 文件上传 (头像 & 项目封面图)

**前后端流程：**

1. 前端使用 `<input type="file" accept="image/*">` 选择图片，支持拖拽区域（react-dropzone 或简单实现）。
2. 选择后前端进行客户端预检：
   - 文件大小 ≤ 2MB
   - MIME 类型仅允许 `image/jpeg`, `image/png`, `image/webp`
3. 通过 `FormData` 发送到 `POST /api/admin/upload`。
4. 服务端再次校验：
   - 使用 `sharp` 库解析文件头判断真实类型，防止伪造 MIME。
   - 大小再次检查。
   - 生产环境：上传至 Vercel Blob (`@vercel/blob`) ，获得公开 URL；开发环境：写入 `public/uploads/` 并返回相对路径。
5. 返回 URL 后，前端将其填入表单的 `avatarUrl` 或 `coverUrl` 字段并保存。

**图片优化：**

- 所有图片展示使用 Next.js `<Image>` 组件，自动生成 srcSet、懒加载、模糊占位（placeholder="blur" 可由 sharp 生成 base64）。
- 上传时可利用 `sharp` 将图片尺寸统一限制（如 800px 宽），减少存储和加载负担。

### 4.4 项目管理中的拖拽排序

**场景：** 后台项目列表页面，允许管理员拖拽调整项目在首页的展示顺序，同时影响 `isFeatured` 精选项目的优先排列逻辑（精选 > 排序值）。

**实现方案：**

- 使用 `@hello-pangea/dnd` 库（`react-beautiful-dnd` 的 React 18+ 兼容版）。
- 组件基于 `DragDropContext` + `Droppable` + `Draggable` 构成。
- 拖拽结束事件 `onDragEnd` 中依据新的顺序更新本地状态，并调用 `PUT /api/admin/projects/sort` 接口，传入新的项目 ID 顺序数组。
- 后端接口：
  - 接收 `{ orderedIds: string[] }`
  - 在事务中遍历 `orderedIds`，按索引分配 `sortOrder` 值（0, 1, 2...），批量更新。
  - 前端可实现**乐观更新**：拖拽后立刻更新 UI，接口失败则回滚显示错误。

**精选项目处理：**

- 展示逻辑：前端（公开页面）查询时，先按 `isFeatured` 降序 (true排前面)，再按 `sortOrder` 降序。这样精选项目总是优先，同时内部仍可控次序。

### 4.5 轻量级访问统计 (自建，v1.1)

**设计目标：** 不依赖任何第三方 SDK，数据自主可控。

**数据采集方案：**

- 在 `layout.tsx`（公共根布局）中嵌入一个客户端组件 `PageViewTracker`，使用 `usePathname()` 监听路由变化，每次变化后调用 `POST /api/track`，提交 `{ path, referrer: document.referrer }`。
- 首次加载（SSR 或静态页面）的 PV 也可由 `Tracker` 在客户端 `useEffect` 补录。
- 服务端 API Route (`/api/track`) 实现：
  - 获取请求头中的 `User-Agent`，从 `X-Forwarded-For` 取匿名化 IP（使用 `SHA-256(IP + 固定盐)` 生成 `ipHash`）。
  - 存入 `PageView` 表，不存储原始 IP。
  - 为避免阻塞页面渲染，API 调用采用异步非阻塞（浏览器 `navigator.sendBeacon` 或简单的 `fetch` 不 await）。
- 去重策略：UV 基于 `ipHash + path + 日期` 做聚合，每日一条，可用定时任务或查询时 `DISTINCT`。

**数据查询：**

- 管理后台 `/admin/stats` 通过 API 获取聚合后的数据，接口返回：总 PV/UV、今日 PV/UV、30 天趋势（按天分组统计 PV）、来源分布（referrer 分组）、热门页面等。数据库查询使用 Prisma 的 `groupBy`。
- 图表使用 `Recharts` 展示折线图、饼图。

### 4.6 性能优化策略

- **展示层 SSG/ISR**：公开页面（首页、项目详情）使用 `generateStaticParams` 预生成项目页面，配合 `revalidate` 增量再生成，确保内容编辑后自动更新。
- **图片优化**：所有展示图片均通过 Next/Image 组件，现代格式转换（WebP）、响应式尺寸。
- **字体与无阻塞加载**：使用 `next/font` 加载自托管字体（如 Inter），消除第三方请求，并利用 `font-display: swap`。
- **后台代码分割**：后台控制台页面通过动态 `import()` 加载编辑器、图表等重组件，减少首屏 JS 体积。
- **API 响应压缩**：Next.js 内置 gzip/brotli 自动处理。
- **缓存策略**：对公开 API（profile, projects）设置 `Cache-Control` 头，配合 Vercel 边缘缓存。

### 4.7 SEO 与元数据管理

- 使用 Next.js 的 `generateMetadata` API 在每个页面动态生成 `<title>`, `description`, `openGraph` 等标签。
- 从 `SiteSetting` 表获取全局 `title`, `description`，与页面级数据合并。
- 项目详情页的 OG 标签包含项目名称、简介及封面图（若存在），提升社交分享体验。
- 自动生成 `sitemap.xml` 和 `robots.txt`（通过 `next-sitemap` 或路由手动实现），包含所有公开项目页面。

### 4.8 错误处理与优雅降级

- **API 错误统一格式**：所有 API Route 返回 `{ error: string, code: number }`。客户端包装 fetch 函数，统一拦截非 2xx 响应并抛出类型化错误。
- **前端 Error Boundary**：在每个页面段（公共布局、后台布局）包裹 `error.tsx`，捕获渲染异常，展示友好提示与重试按钮。
- **外部依赖降级**：
  - 项目封面图加载失败：`<Image>` 的 `onError` 回调替换为占位色块（项目名称首字母等）。
  - GitHub API 动态拉取 Star 数（v1.1）：若请求失败（网络问题或 API 限流），静默忽略，仅显示无数据状态，不影响页面整体。

### 4.9 安全要点总结

| 风险         | 措施                                                         |
| ------------ | ------------------------------------------------------------ |
| 认证绕过     | 所有后台 API 和页面均通过 NextAuth 中间件保护，服务端二次校验 session |
| XSS          | Markdown 渲染不使用 `rehype-raw`；所有用户输入（如项目标题）在渲染前进行 React 默认转义 |
| 文件上传漏洞 | 限制类型、大小，服务端使用 `sharp` 分析真实格式并重命名文件，不保留原始文件名 |
| 敏感信息泄露 | `.env` 所有秘钥不提交，数据库连接字符串仅环境变量注入；API 响应不返回密码哈希 |
| CSRF         | NextAuth 内置 CSRF token，所有 mutation 请求（POST/PUT/DELETE）自动校验 |

---

## 5. 部署与运维简述

- **部署平台：** Vercel，关联 GitHub 仓库，推送 `main` 分支自动部署。
- **环境变量管理：** 数据库连接串、NextAuth Secret、Vercel Blob Token 等通过 Vercel Dashboard 配置，本地使用 `.env.local`。
- **数据库迁移：** 使用 `prisma migrate deploy` 在生产构建步骤执行（在 `postinstall` 脚本或 Vercel 构建命令中）。
- **监控：** Vercel 内置基础性能分析，配合自定义统计观察访问趋势。错误日志可通过 Vercel Logs 查看。

---

> 本技术设计文档覆盖 MVP 核心实现要求，并为后续版本（统计、暗色模式等）预留了扩展点。开发过程中将严格按照此方案执行，确保一致性、安全性与可维护性。