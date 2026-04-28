# 开发者作品集

一个带有内置 CMS 的全栈个人作品集网站。基于 Next.js、TypeScript、Tailwind CSS、Prisma 和 NextAuth.js 构建。

## 功能特性

- **前台展示**：Hero 区、关于我、项目展示
- **后台控制台**：可视化管理项目、个人信息和系统设置
- **身份认证**：单用户密码登录，登录态保持 7 天
- **Markdown 支持**：项目描述和个人简介均支持 Markdown 撰写
- **响应式设计**：从 320px 手机端到 2560px 4K 屏幕均有良好体验

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 14+ (App Router) |
| 语言 | TypeScript（strict 模式） |
| 样式 | Tailwind CSS |
| 数据库 | SQLite（开发）→ PostgreSQL（生产） |
| ORM | Prisma |
| 认证 | NextAuth.js v5 |
| 图标 | Lucide React |
| 动画 | framer-motion |

## 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装步骤

```bash
# 克隆仓库
git clone <repo-url>
cd developer-portfolio

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 根据需要编辑 .env 中的配置

# 初始化数据库
npx prisma migrate dev --name init

# 填充示例数据
npx prisma db seed

# 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看作品集。

### 默认管理员账号

- **地址**：http://localhost:3000/admin/login
- **用户名**：`admin`
- **密码**：`admin123`

**注意**：首次登录后请立即修改默认密码。

## 项目结构

```
src/
├── app/           # Next.js App Router 页面与 API 路由
│   ├── (public)/  # 前台展示页面
│   ├── admin/     # 后台控制台页面
│   └── api/       # REST API 接口
├── components/    # 可复用 UI 组件
│   ├── ui/        # 原子组件（Button、Input、Card、Modal）
│   ├── public/    # 前台组件
│   └── admin/     # 后台组件
├── features/      # 业务逻辑模块
│   ├── auth/      # 认证配置与中间件
│   ├── profile/   # 个人信息类型与 API
│   └── projects/  # 项目类型、API 与 hooks
├── lib/           # 工具函数与服务端逻辑
└── config/        # 站点默认配置
```

## 可用脚本

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 运行 ESLint 检查
npm run format       # 运行 Prettier 格式化
npm run db:migrate   # 执行数据库迁移
npm run db:push      # 推送 Schema 到数据库
npm run db:studio    # 打开 Prisma Studio
npm run db:seed      # 填充示例数据
```

## 环境变量

| 变量 | 说明 |
|------|------|
| `DATABASE_URL` | 数据库连接字符串 |
| `NEXTAUTH_SECRET` | Session 加密密钥 |
| `NEXTAUTH_URL` | 应用根 URL |
| `UPLOAD_DIR` | 本地文件上传目录（仅开发环境） |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob 令牌（生产环境） |

## 部署

项目已针对 Vercel 部署优化：

1. 推送代码到 GitHub
2. 在 Vercel 中导入仓库
3. 配置环境变量
4. 一键部署

生产环境建议将数据库迁移至 PostgreSQL。修改 `DATABASE_URL` 并将 Prisma provider 从 `sqlite` 改为 `postgresql` 即可。
