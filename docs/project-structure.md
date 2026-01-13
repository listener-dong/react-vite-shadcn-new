# 项目结构规范

本文档定义了 Kymo Admin 项目的目录结构、模块划分原则和文件命名约定。

## 目录

- [整体结构](#整体结构)
- [源码目录详解](#源码目录详解)
- [路径别名](#路径别名)
- [功能模块划分](#功能模块划分)
- [文件命名约定](#文件命名约定)
- [新增模块指南](#新增模块指南)

---

## 整体结构

```
kymo-admin/
├── .husky/                    # Git 钩子配置
├── build/                     # 构建相关配置
│   └── plugins/               # Vite 插件配置
├── docs/                      # 项目文档
├── public/                    # 静态资源（不经过构建）
├── src/                       # 源代码
│   ├── assets/                # 静态资源（经过构建处理）
│   ├── components/            # 通用组件
│   ├── config/                # 应用配置
│   ├── context/               # React Context
│   ├── features/              # 功能模块
│   ├── hooks/                 # 自定义 Hooks
│   ├── i18n/                  # 国际化配置
│   ├── lib/                   # 工具函数库
│   ├── routes/                # 路由定义
│   ├── stores/                # 状态管理
│   ├── styles/                # 全局样式
│   ├── test/                  # 测试工具
│   ├── types/                 # 类型声明
│   └── main.tsx               # 应用入口
├── .prettierrc                # Prettier 配置
├── commitlint.config.js       # Commit 规范配置
├── eslint.config.js           # ESLint 配置
├── knip.config.ts             # 未使用代码检测配置
├── package.json               # 项目依赖
├── tsconfig.json              # TypeScript 配置
├── tsconfig.app.json          # 应用 TS 配置
├── tsconfig.node.json         # Node 环境 TS 配置
└── vite.config.ts             # Vite 配置
```

---

## 源码目录详解

### `src/assets/` - 静态资源

存放需要经过 Vite 处理的静态资源：

```
assets/
├── brand-icons/               # 品牌图标组件
│   ├── icon-discord.tsx
│   ├── icon-github.tsx
│   └── ...
└── custom/                    # 自定义图标组件
    ├── icon-dir.tsx
    ├── icon-theme-dark.tsx
    └── ...
```

### `src/components/` - 通用组件

```
components/
├── ui/                        # Shadcn UI 基础组件
│   ├── button.tsx
│   ├── dialog.tsx
│   ├── form.tsx
│   └── ...
├── layout/                    # 布局组件
│   ├── app-sidebar.tsx
│   ├── authenticated-layout.tsx
│   ├── header.tsx
│   ├── main.tsx
│   ├── nav-group.tsx
│   ├── nav-user.tsx
│   └── ...
├── data-table/                # 数据表格组件
│   ├── column-header.tsx
│   ├── faceted-filter.tsx
│   ├── pagination.tsx
│   ├── toolbar.tsx
│   └── view-options.tsx
├── command-menu.tsx           # 命令菜单
├── confirm-dialog.tsx         # 确认对话框
├── date-picker.tsx            # 日期选择器
├── password-input.tsx         # 密码输入框
├── profile-dropdown.tsx       # 用户下拉菜单
├── search.tsx                 # 搜索组件
└── theme-switch.tsx           # 主题切换
```

#### 组件分类说明

| 目录 | 用途 | 特点 |
|------|------|------|
| `ui/` | Shadcn UI 基础组件 | 无业务逻辑，高复用性 |
| `layout/` | 页面布局组件 | 控制页面结构和导航 |
| `data-table/` | 表格相关组件 | 配合 TanStack Table 使用 |
| 根目录 | 业务通用组件 | 包含一定业务逻辑 |

### `src/context/` - React Context

```
context/
├── direction-provider.tsx     # RTL/LTR 方向
├── font-provider.tsx          # 字体设置
├── layout-provider.tsx        # 布局配置
├── search-provider.tsx        # 搜索状态
└── theme-provider.tsx         # 主题切换
```

### `src/features/` - 功能模块

按业务功能划分的模块目录，每个功能包含自己的组件、数据和逻辑：

```
features/
├── auth/                      # 认证模块
│   ├── auth-layout.tsx
│   ├── sign-in/
│   │   ├── index.tsx
│   │   └── components/
│   ├── sign-up/
│   ├── forgot-password/
│   └── otp/
├── dashboard/                 # 仪表盘模块
│   ├── index.tsx
│   └── components/
│       ├── analytics.tsx
│       ├── analytics-chart.tsx
│       ├── overview.tsx
│       └── recent-sales.tsx
├── tasks/                     # 任务管理模块（完整 CRUD 示例）
│   ├── index.tsx
│   ├── components/
│   │   ├── tasks-provider.tsx
│   │   ├── tasks-dialogs.tsx
│   │   ├── tasks-table.tsx
│   │   ├── tasks-columns.tsx
│   │   └── ...
│   └── data/
│       ├── schema.ts
│       ├── data.tsx
│       └── tasks.ts
├── users/                     # 用户管理模块
├── settings/                  # 设置模块
│   ├── index.tsx
│   ├── components/
│   ├── profile/
│   ├── account/
│   ├── appearance/
│   ├── display/
│   └── notifications/
├── apps/                      # 应用模块
├── chats/                     # 聊天模块
└── errors/                    # 错误页面
    ├── general-error.tsx
    ├── not-found-error.tsx
    ├── forbidden.tsx
    ├── unauthorized-error.tsx
    └── maintenance-error.tsx
```

### `src/hooks/` - 自定义 Hooks

```
hooks/
├── use-dialog-state.tsx       # 对话框状态管理
├── use-mobile.tsx             # 移动端检测
└── ...
```

### `src/lib/` - 工具函数库

```
lib/
├── utils.ts                   # 通用工具函数
├── utils.test.ts              # 工具函数测试
├── cookies.ts                 # Cookie 操作
├── handle-server-error.ts     # 服务端错误处理
├── show-submitted-data.ts     # 表单提交展示
└── api/                       # API 相关（如有）
```

### `src/routes/` - 路由定义

采用 TanStack Router 文件路由约定：

```
routes/
├── __root.tsx                 # 根路由
├── _authenticated/            # 需认证的路由布局组
│   ├── route.tsx              # 布局组件
│   ├── index.tsx              # 首页 (Dashboard)
│   ├── apps/
│   ├── chats/
│   ├── errors/
│   ├── help-center/
│   ├── settings/
│   │   ├── route.tsx          # 设置布局
│   │   ├── index.tsx          # 设置首页 (profile)
│   │   ├── account.tsx
│   │   ├── appearance.tsx
│   │   ├── display.tsx
│   │   └── notifications.tsx
│   ├── tasks/
│   └── users/
├── (auth)/                    # 认证相关（无需登录）
│   ├── sign-in.tsx
│   ├── sign-in-2.tsx
│   ├── sign-up.tsx
│   ├── forgot-password.tsx
│   └── otp.tsx
└── (errors)/                  # 错误页面
    ├── 401.tsx
    ├── 403.tsx
    ├── 404.tsx
    ├── 500.tsx
    └── 503.tsx
```

### `src/stores/` - 状态管理

```
stores/
├── auth-store.ts              # 认证状态
└── auth-store.test.ts         # 状态测试
```

### `src/styles/` - 全局样式

```
styles/
├── index.css                  # 样式入口
└── theme.css                  # 主题变量
```

### `src/test/` - 测试工具

```
test/
├── setup.ts                   # 测试环境配置
└── test-utils.tsx             # 测试工具函数
```

### `src/types/` - 类型声明

```
types/
├── i18next.d.ts               # i18next 类型扩展
└── tanstack-table.d.ts        # TanStack Table 类型扩展
```

---

## 路径别名

项目配置了 `@/` 作为 `src/` 目录的别名，在 `tsconfig.json` 中定义：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 使用规范

```typescript
// ✅ 推荐：使用路径别名
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/theme-provider'
import { Dashboard } from '@/features/dashboard'

// ❌ 避免：使用相对路径跨层级引用
import { Button } from '../../../components/ui/button'

// ✅ 允许：同模块内使用相对路径
import { TasksProvider } from './components/tasks-provider'
import { type Task } from '../data/schema'
```

---

## 功能模块划分

### 模块结构规范

每个功能模块应遵循以下结构：

```
feature-name/
├── index.tsx                  # 模块入口/主页面
├── components/                # 模块专用组件
│   ├── feature-provider.tsx   # 模块 Context Provider
│   ├── feature-dialogs.tsx    # 模块对话框集合
│   ├── feature-table.tsx      # 表格组件
│   ├── feature-columns.tsx    # 表格列定义
│   └── ...
└── data/                      # 数据和类型
    ├── schema.ts              # Zod Schema 和类型定义
    ├── data.ts                # 静态数据/配置
    └── [feature-name].ts      # 模拟数据
```

### 模块示例：tasks

```
tasks/
├── index.tsx                  # 任务页面主组件
├── components/
│   ├── tasks-provider.tsx     # TasksContext 和 useTasks
│   ├── tasks-dialogs.tsx      # 包含所有对话框
│   ├── tasks-table.tsx        # 任务表格
│   ├── tasks-columns.tsx      # 表格列配置
│   ├── tasks-primary-buttons.tsx
│   ├── tasks-mutate-drawer.tsx
│   ├── tasks-import-dialog.tsx
│   ├── tasks-multi-delete-dialog.tsx
│   └── data-table-row-actions.tsx
│   └── data-table-bulk-actions.tsx
└── data/
    ├── schema.ts              # Task 类型定义
    ├── data.tsx               # 静态配置（状态、优先级等）
    └── tasks.ts               # 模拟任务数据
```

### 页面组件结构

典型的功能页面组件结构：

```tsx
export function Tasks() {
  return (
    <TasksProvider>
      {/* 页面头部 */}
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <LanguageSwitch />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      {/* 主内容区 */}
      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Tasks</h2>
            <p className='text-muted-foreground'>
              Here&apos;s a list of your tasks!
            </p>
          </div>
          <TasksPrimaryButtons />
        </div>
        <TasksTable data={tasks} />
      </Main>

      {/* 模块对话框 */}
      <TasksDialogs />
    </TasksProvider>
  )
}
```

---

## 文件命名约定

### 通用规则

| 类型 | 规则 | 示例 |
|------|------|------|
| 普通文件 | kebab-case | `auth-store.ts`, `handle-server-error.ts` |
| 组件文件 | kebab-case | `button.tsx`, `profile-dropdown.tsx` |
| Hook 文件 | use-前缀 + kebab-case | `use-dialog-state.tsx` |
| 测试文件 | 原文件名.test | `utils.test.ts`, `auth-store.test.ts` |
| 类型声明 | .d.ts 后缀 | `i18next.d.ts` |
| 配置文件 | 工具名.config | `vite.config.ts`, `knip.config.ts` |

### 路由文件特殊规则

| 类型 | 文件名 | 用途 |
|------|--------|------|
| 根路由 | `__root.tsx` | 应用根布局 |
| 布局路由 | `route.tsx` | 嵌套布局定义 |
| 索引路由 | `index.tsx` | 目录默认页面 |
| 动态路由 | `$param.tsx` | 动态参数路由 |
| 布局组 | `_prefix/` | 不影响 URL 的布局组 |
| 路由组 | `(group)/` | 不影响 URL 的路由组 |

### 模块内文件命名

```
# 模块主文件
index.tsx

# Provider 组件
[module-name]-provider.tsx     # tasks-provider.tsx

# 对话框组件
[module-name]-dialogs.tsx      # tasks-dialogs.tsx
[module-name]-[action]-dialog.tsx  # tasks-import-dialog.tsx

# 表格相关
[module-name]-table.tsx        # tasks-table.tsx
[module-name]-columns.tsx      # tasks-columns.tsx
data-table-row-actions.tsx     # 通用表格行操作

# 数据文件
schema.ts                      # 类型定义
data.ts / data.tsx             # 静态配置
[module-name].ts               # 模拟数据
```

---

## 新增模块指南

### 步骤 1：创建功能模块目录

```bash
src/features/new-feature/
├── index.tsx
├── components/
│   └── new-feature-provider.tsx
└── data/
    └── schema.ts
```

### 步骤 2：定义数据 Schema

```typescript
// src/features/new-feature/data/schema.ts
import { z } from 'zod'

export const newFeatureSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: z.enum(['active', 'inactive'])
})

export type NewFeature = z.infer<typeof newFeatureSchema>
```

### 步骤 3：创建 Provider

```typescript
// src/features/new-feature/components/new-feature-provider.tsx
import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type NewFeature } from '../data/schema'

type DialogType = 'create' | 'update' | 'delete'

type ContextType = {
  open: DialogType | null
  setOpen: (str: DialogType | null) => void
  currentRow: NewFeature | null
  setCurrentRow: React.Dispatch<React.SetStateAction<NewFeature | null>>
}

const NewFeatureContext = React.createContext<ContextType | null>(null)

export function NewFeatureProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<DialogType>(null)
  const [currentRow, setCurrentRow] = useState<NewFeature | null>(null)

  return (
    <NewFeatureContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </NewFeatureContext>
  )
}

export const useNewFeature = () => {
  const context = React.useContext(NewFeatureContext)
  if (!context) {
    throw new Error('useNewFeature must be used within NewFeatureProvider')
  }
  return context
}
```

### 步骤 4：创建路由文件

```typescript
// src/routes/_authenticated/new-feature/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { NewFeature } from '@/features/new-feature'

export const Route = createFileRoute('/_authenticated/new-feature/')({
  component: NewFeature
})
```

### 步骤 5：创建主页面组件

```typescript
// src/features/new-feature/index.tsx
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { NewFeatureProvider } from './components/new-feature-provider'

export function NewFeature() {
  return (
    <NewFeatureProvider>
      <Header fixed>
        {/* 页面头部内容 */}
      </Header>
      <Main>
        {/* 页面主体内容 */}
      </Main>
    </NewFeatureProvider>
  )
}
```

---

## 常见问题

### Q: 组件应该放在 `components/` 还是 `features/`？

- **通用组件** → `src/components/`：可被多个模块复用
- **功能组件** → `src/features/xxx/components/`：仅被特定模块使用

### Q: 工具函数应该放在哪里？

- **通用工具** → `src/lib/`：如 `cn()`, `sleep()`, cookie 操作
- **模块专用** → `src/features/xxx/`：模块内部辅助函数

### Q: 如何判断是否需要创建新模块？

创建新模块的条件：
1. 功能相对独立，有自己的页面/路由
2. 包含多个相关组件
3. 有自己的数据模型和状态管理
4. 预计会继续扩展
