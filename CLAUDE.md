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

- **React 19** + **TypeScript** + **Vite 7**
- **TanStack Router** - 文件路由系统，自动生成 `routeTree.gen.ts`
- **TanStack Query** - 服务端状态管理
- **TanStack Table** - 数据表格
- **Zustand** - 客户端状态管理
- **Shadcn UI** (new-york 样式) + **TailwindCSS 4** + **Radix UI**
- **Zod** - 表单验证
- **Axios** - HTTP 请求
- **Vitest** + **Testing Library** - 单元测试和组件测试
- **Clerk** - 认证 (可选集成)

## 项目架构

### 路由结构 (`src/routes/`)

采用 TanStack Router 文件路由约定：
- `__root.tsx` - 根路由，包含全局 providers、Toaster、DevTools
- `_authenticated/` - 需要认证的路由布局组，使用 `AuthenticatedLayout`
- `(auth)/` - 认证相关页面 (sign-in, sign-up, forgot-password, otp)
- `(errors)/` - 错误页面 (401, 403, 404, 500, 503)
- `clerk/` - Clerk 认证集成路由

### 功能模块 (`src/features/`)

按功能划分的模块目录，每个功能包含自己的组件、数据和逻辑：
- `dashboard/` - 仪表盘
- `tasks/` - 任务管理 (含完整的表格 CRUD 示例)
- `users/` - 用户管理
- `settings/` - 设置页面 (profile, account, appearance, display, notifications)
- `auth/` - 认证表单组件
- `errors/` - 错误页面组件

### 组件层级 (`src/components/`)

- `ui/` - Shadcn UI 基础组件 (部分组件已针对 RTL 支持进行修改)
- `layout/` - 布局组件 (Header, Main, AppSidebar, AuthenticatedLayout)
- `data-table/` - 可复用的数据表格组件 (pagination, toolbar, filters, bulk-actions)

### Context Providers (`src/context/`)

通过 Context 管理的全局状态：
- `ThemeProvider` - 主题切换 (light/dark/system)
- `FontProvider` - 字体设置
- `DirectionProvider` - RTL/LTR 方向
- `LayoutProvider` - 布局配置 (sidebar variant, collapsible mode)
- `SearchProvider` - 全局搜索状态

### 状态管理

- **Zustand** (`src/stores/auth-store.ts`) - 认证状态，token 存储在 cookie
- **TanStack Query** - API 数据缓存和同步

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

### Shadcn 组件修改说明

部分 UI 组件已针对 RTL 支持进行修改，直接使用 `npx shadcn@latest add` 更新可能会覆盖这些修改。已修改的组件包括：scroll-area, sonner, separator, alert-dialog, calendar, command, dialog, dropdown-menu, select, table, sheet, sidebar, switch。

### CSS 变量

主题变量定义在 `src/styles/theme.css`，使用 TailwindCSS 4 的 `@theme` 语法。
