# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 常用命令

```bash
pnpm dev           # 启动开发服务器
pnpm build         # 构建生产版本 (tsc -b && vite build)
pnpm analyze       # 构建并生成打包分析报告
pnpm lint          # 运行 ESLint
pnpm format        # 使用 Prettier 格式化代码
pnpm format:check  # 检查代码格式
pnpm knip          # 检测未使用的代码
pnpm test          # 运行测试
pnpm test:ui       # 运行测试 (带 UI 界面)
pnpm test:coverage # 运行测试并生成覆盖率报告
```

## 技术栈

- **React 19** + **TypeScript 5.9** + **Vite 7**
- **TanStack Router** - 文件路由系统，自动生成 `routeTree.gen.ts`，支持自动代码分割
- **TanStack Query** - 服务端状态管理，配置了自动重试和错误处理
- **TanStack Table** - 数据表格
- **Zustand** - 客户端状态管理，token 存储在 cookie
- **Shadcn UI** (new-york 样式) + **TailwindCSS 4** + **Radix UI**
- **Zod 4** - 表单验证
- **Axios** - HTTP 请求
- **i18next** + **react-i18next** - 国际化
- **Vitest** + **Testing Library** - 单元测试和组件测试
- **Recharts** - 图表
- **Lucide React** - 图标库

## 项目架构

### 目录结构

```
├── build/                # 构建配置和 Vite 插件
│   ├── plugins.ts        # Vite 插件列表 (Router, React SWC, Tailwind, 性能监控)
│   ├── info.ts           # 构建/开发信息展示
│   ├── utils.ts          # 构建工具函数
│   └── graph.ts          # ASCII Logo
├── public/
│   ├── images/           # 静态图片
│   └── locales/          # i18n 翻译文件 ({locale}/{namespace}.json)
├── src/
│   ├── assets/           # React 组件形式的图标
│   │   ├── brand-icons/  # 品牌图标 (Discord, GitHub, Slack 等)
│   │   └── custom/       # 自定义图标 (主题、布局、方向)
│   ├── components/
│   │   ├── ui/           # Shadcn UI 基础组件 (部分已修改支持 RTL)
│   │   ├── layout/       # 布局组件 (Header, Main, AppSidebar, NavGroup)
│   │   └── data-table/   # 数据表格组件 (pagination, toolbar, filters)
│   ├── config/           # 配置文件 (fonts.ts)
│   ├── context/          # React Context Providers
│   ├── features/         # 功能模块 (按业务划分)
│   ├── hooks/            # 自定义 Hooks
│   ├── i18n/             # i18next 配置
│   ├── lib/              # 工具函数和 API
│   ├── routes/           # TanStack Router 文件路由
│   ├── stores/           # Zustand 状态管理
│   ├── styles/           # 全局样式和主题
│   ├── test/             # 测试配置和工具
│   └── types/            # TypeScript 类型定义
```

### 路由结构 (`src/routes/`)

采用 TanStack Router 文件路由约定：

| 文件/目录 | 说明 |
| --------- | ---- |
| `__root.tsx` | 根路由，包含全局 QueryClientProvider 和 Devtools |
| `_authenticated/` | 需要认证的路由布局组，使用 `AuthenticatedLayout` |
| `_authenticated/dashboard/` | 仪表盘 |
| `_authenticated/tasks/` | 任务管理 (含完整的表格 CRUD 示例) |
| `_authenticated/users/` | 用户管理 |
| `_authenticated/apps/` | 应用模块 |
| `_authenticated/chats/` | 聊天模块 |
| `_authenticated/settings/` | 设置页面 (profile, account, appearance, display, notifications) |
| `(auth)/` | 认证相关页面 (sign-in, sign-up, forgot-password, otp) |
| `(errors)/` | 错误页面 (401, 403, 404, 500, 503) |

### 功能模块 (`src/features/`)

按功能划分的模块目录，每个功能包含自己的组件、数据和逻辑：

| 模块 | 说明 |
| ---- | ---- |
| `apps/` | 应用模块 |
| `auth/` | 认证表单组件 |
| `chats/` | 聊天模块 |
| `dashboard/` | 仪表盘 |
| `errors/` | 错误页面组件 |
| `settings/` | 设置页面 (profile, account, appearance, display, notifications) |
| `tasks/` | 任务管理 (含完整的表格 CRUD 示例) |
| `users/` | 用户管理 |

### 组件层级 (`src/components/`)

| 目录 | 说明 |
| ---- | ---- |
| `ui/` | Shadcn UI 基础组件 (部分组件已针对 RTL 支持进行修改) |
| `layout/` | 布局组件 (Header, Main, AppSidebar, NavGroup, NavUser, TeamSwitcher, TopNav) |
| `data-table/` | 可复用的数据表格组件 (column-header, faceted-filter, pagination, toolbar, view-options) |

### Context Providers (`src/context/`)

| Provider | 说明 |
| -------- | ---- |
| `ThemeProvider` | 主题切换 (light/dark/system)，支持 View Transitions API 动画 |
| `FontProvider` | 字体设置 |
| `DirectionProvider` | RTL/LTR 文本方向 |
| `LayoutProvider` | 布局配置 (sidebar variant, collapsible mode) |
| `SearchProvider` | 全局搜索状态 |

### 状态管理

| 类型 | 位置 | 说明 |
| ---- | ---- | ---- |
| Zustand | `src/stores/auth-store.ts` | 认证状态，token 存储在 cookie |
| TanStack Query | `src/main.tsx` | API 数据缓存和同步，配置了自动重试和错误处理 |

### 自定义 Hooks (`src/hooks/`)

| Hook | 说明 |
| ---- | ---- |
| `useDialogState` | 对话框状态管理 |
| `useMobile` | 移动端检测 |
| `useTableUrlState` | 表格 URL 状态同步 |

### 工具函数 (`src/lib/`)

| 文件 | 说明 |
| ---- | ---- |
| `utils.ts` | 通用工具函数 (cn, formatDate 等) |
| `cookies.ts` | Cookie 操作工具 |
| `handle-server-error.ts` | 服务端错误处理 |
| `show-submitted-data.tsx` | 表单提交数据展示 (开发调试用) |
| `api/` | API 相关工具 |

## 根目录配置文件说明

### 包管理和环境

| 文件 | 说明 |
| ---- | ---- |
| `package.json` | 项目依赖和脚本，Node.js >= 22.0.0, pnpm >= 10.0.0 |
| `pnpm-lock.yaml` | pnpm 依赖锁定文件 |
| `.npmrc` | pnpm 配置：`engine-strict=true`, `auto-install-peers=true`, `shamefully-hoist=true` |
| `.nvmrc` | Node.js 版本锁定：22 |
| `.env.example` | 环境变量示例：`VITE_API_BASE_URL` |

### TypeScript 配置

| 文件 | 说明 |
| ---- | ---- |
| `tsconfig.json` | 根配置，引用 app 和 node 子配置，定义路径别名 `@/*` |
| `tsconfig.app.json` | 应用代码：target ES2020, strict 模式, React JSX, 路径别名 |
| `tsconfig.node.json` | Node.js 代码 (vite.config.ts)：target ES2022 |

### 构建工具

| 文件 | 说明 |
| ---- | ---- |
| `vite.config.ts` | Vite 配置：路径别名 `@/`，构建输出配置，Vitest 测试配置 |
| `index.html` | HTML 入口：SEO meta 标签, Open Graph, Google Fonts (Inter, Manrope) |
| `components.json` | Shadcn UI 配置：new-york 样式, lucide 图标, 组件别名 |

### 代码质量

| 文件 | 说明 |
| ---- | ---- |
| `eslint.config.js` | ESLint 扁平化配置：React/TypeScript/a11y/TanStack Query 规则 |
| `.prettierrc` | Prettier：单引号, 无分号, import 排序, Tailwind 类名排序 |
| `.prettierignore` | Prettier 忽略：只格式化 src, 配置文件等 |
| `knip.config.ts` | Knip：忽略 ui/data-table/types/i18n/build 目录 |
| `commitlint.config.js` | Conventional Commits 规范 |

### Git

| 文件 | 说明 |
| ---- | ---- |
| `.gitignore` | 忽略：node_modules, dist, .env, reports, coverage, IDE 配置 |
| `.husky/pre-commit` | 运行 `pnpm exec lint-staged` |
| `.husky/commit-msg` | 运行 `pnpm exec commitlint --edit $1` |

### VSCode

| 文件 | 说明 |
| ---- | ---- |
| `.vscode/settings.json` | 保存时格式化, ESLint 自动修复, Tailwind CSS 配置, i18n-ally 配置 |
| `.vscode/extensions.json` | 推荐扩展：Prettier, ESLint, Tailwind CSS, Error Lens 等 |

## 关键约定

### 路径别名

使用 `@/` 指向 `src/` 目录：
```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

### 页面组件结构

典型的 feature 页面组件结构：
```tsx
<FeatureProvider>
  <Header fixed>
    <Search />
    <ThemeSwitch />
    <ProfileDropdown />
  </Header>
  <Main>
    {/* 页面内容 */}
  </Main>
  <FeatureDialogs />
</FeatureProvider>
```

### 测试文件

- 测试文件位置：与源文件同目录，命名为 `*.test.ts` 或 `*.test.tsx`
- 测试工具：`src/test/test-utils.tsx` 提供带 QueryClient 的 render 函数
- 测试配置：`src/test/setup.ts` 配置 jest-dom 扩展

### 国际化

- 翻译文件位置：`public/locales/{locale}/{namespace}.json`
- VSCode i18n-ally 已配置，支持自动检测和提取

### Shadcn 组件修改说明

部分 UI 组件已针对 RTL 支持进行修改，直接使用 `npx shadcn@latest add` 更新可能会覆盖这些修改。已修改的组件包括：

- scroll-area, sonner, separator
- alert-dialog, calendar, command, dialog
- dropdown-menu, select, table
- sheet, sidebar, switch

### CSS 变量

主题变量定义在 `src/styles/theme.css`，使用 TailwindCSS 4 的 `@theme` 语法。

### 构建插件

`build/plugins.ts` 中定义了以下 Vite 插件：

| 插件 | 说明 |
| ---- | ---- |
| `welcomePlugin` | 显示启动/构建欢迎信息 |
| `tanstackRouter` | TanStack Router 自动代码分割 |
| `react-swc` | React SWC 快速编译 |
| `tailwindcss` | Tailwind CSS 支持 |
| `performancePlugin` | 开发环境性能监控 |
| `removeConsole` | 生产构建移除 console (保留 warn/error) |
| `buildInfoPlugin` | 构建统计信息 |
| `visualizer` | Bundle 分析报告 |

## 提交规范

遵循 Conventional Commits 规范：

| 类型 | 说明 |
| ---- | ---- |
| `feat` | 新功能 |
| `fix` | 修复 bug |
| `docs` | 文档变更 |
| `style` | 代码格式 (不影响功能) |
| `refactor` | 重构 |
| `perf` | 性能优化 |
| `test` | 测试相关 |
| `build` | 构建系统或外部依赖变更 |
| `ci` | CI 配置变更 |
| `chore` | 其他杂项 |
| `revert` | 回滚提交 |

## 测试

```bash
pnpm test          # 运行测试 (watch 模式)
pnpm test:ui       # 运行测试 (带 UI 界面)
pnpm test:coverage # 运行测试并生成覆盖率报告
```

测试配置 (vite.config.ts)：
- 环境：jsdom
- 测试文件：`src/**/*.{test,spec}.{ts,tsx}`
- 排除：`node_modules`, `dist`, `src/components/ui`
- 覆盖率：v8 provider, 输出 text/json/html
