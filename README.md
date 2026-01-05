# Kymo Admin

基于 React 19 + Vite 7 + TailwindCSS 4 构建的现代化后台管理系统。

## 技术栈

| 类别     | 技术                                          |
| -------- | --------------------------------------------- |
| 框架     | React 19, TypeScript 5.9                      |
| 构建     | Vite 7, SWC                                   |
| 样式     | TailwindCSS 4, Radix UI, Shadcn UI (new-york) |
| 路由     | TanStack Router (文件路由)                    |
| 状态管理 | Zustand (客户端), TanStack Query (服务端)     |
| 表单     | React Hook Form, Zod 4                        |
| 表格     | TanStack Table                                |
| HTTP     | Axios                                         |
| 图表     | Recharts                                      |
| 图标     | Lucide React                                  |
| 国际化   | i18next, react-i18next                        |
| 测试     | Vitest, Testing Library                       |

## 环境要求

- Node.js >= 22.0.0
- pnpm >= 10.0.0

## 快速开始

```bash
# 安装依赖
pnpm install

# 配置环境变量
cp .env.example .env

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

## 可用脚本

| 命令                 | 说明                     |
| -------------------- | ------------------------ |
| `pnpm dev`           | 启动开发服务器           |
| `pnpm build`         | 构建生产版本             |
| `pnpm analyze`       | 构建并生成打包分析报告   |
| `pnpm preview`       | 预览生产构建             |
| `pnpm lint`          | 运行 ESLint 检查         |
| `pnpm format`        | 使用 Prettier 格式化代码 |
| `pnpm format:check`  | 检查代码格式             |
| `pnpm knip`          | 检测未使用的代码和依赖   |
| `pnpm test`          | 运行测试                 |
| `pnpm test:ui`       | 运行测试 (带 UI 界面)    |
| `pnpm test:coverage` | 运行测试并生成覆盖率报告 |

## 项目结构

```
├── .claude/              # Claude Code 配置目录
├── .husky/               # Git Hooks 配置
│   ├── commit-msg        # 提交信息校验钩子
│   └── pre-commit        # 提交前检查钩子
├── .vscode/              # VSCode 配置
│   ├── extensions.json   # 推荐扩展
│   └── settings.json     # 编辑器设置
├── build/                # 构建配置和插件
│   ├── graph.ts          # ASCII Logo 图形
│   ├── info.ts           # 构建信息展示
│   ├── plugins.ts        # Vite 插件配置
│   └── utils.ts          # 构建工具函数
├── public/               # 静态资源
│   ├── images/           # 图片资源
│   └── locales/          # i18n 翻译文件
├── src/
│   ├── assets/           # 静态资源 (图片、SVG 组件)
│   │   ├── brand-icons/  # 品牌图标组件
│   │   └── custom/       # 自定义图标组件
│   ├── components/       # 通用组件
│   │   ├── ui/           # Shadcn UI 基础组件
│   │   ├── layout/       # 布局组件 (Header, Sidebar, Main)
│   │   └── data-table/   # 数据表格组件
│   ├── config/           # 配置文件
│   ├── context/          # React Context Providers
│   ├── features/         # 功能模块 (按业务划分)
│   │   ├── apps/         # 应用模块
│   │   ├── auth/         # 认证模块
│   │   ├── chats/        # 聊天模块
│   │   ├── dashboard/    # 仪表盘
│   │   ├── errors/       # 错误页面
│   │   ├── settings/     # 设置页面
│   │   ├── tasks/        # 任务管理
│   │   └── users/        # 用户管理
│   ├── hooks/            # 自定义 Hooks
│   ├── i18n/             # 国际化配置
│   ├── lib/              # 工具函数
│   │   └── api/          # API 相关工具
│   ├── routes/           # TanStack Router 文件路由
│   ├── stores/           # Zustand 状态管理
│   ├── styles/           # 全局样式
│   ├── test/             # 测试配置和工具
│   └── types/            # TypeScript 类型定义
├── CLAUDE.md             # Claude Code 指导文档
├── README.md             # 项目说明文档
└── [配置文件]            # 各种配置文件 (详见下方说明)
```

## 根目录配置文件说明

### 包管理和环境配置

| 文件             | 说明                                                                    |
| ---------------- | ----------------------------------------------------------------------- |
| `package.json`   | 项目依赖和脚本配置，定义 Node.js >= 22.0.0, pnpm >= 10.0.0              |
| `pnpm-lock.yaml` | pnpm 依赖锁定文件，确保依赖版本一致性                                   |
| `.npmrc`         | npm/pnpm 配置：启用 engine-strict, auto-install-peers, shamefully-hoist |
| `.nvmrc`         | Node.js 版本锁定文件，指定使用 Node.js 22                               |
| `.env.example`   | 环境变量示例文件，包含 `VITE_API_BASE_URL` 配置                         |

### TypeScript 配置

| 文件                 | 说明                                                               |
| -------------------- | ------------------------------------------------------------------ |
| `tsconfig.json`      | TypeScript 根配置，引用 app 和 node 两个子配置，定义路径别名 `@/*` |
| `tsconfig.app.json`  | 应用代码配置：target ES2020, strict 模式, React JSX 支持           |
| `tsconfig.node.json` | Node.js 代码配置 (vite.config.ts)：target ES2022                   |

### 构建工具配置

| 文件              | 说明                                                        |
| ----------------- | ----------------------------------------------------------- |
| `vite.config.ts`  | Vite 配置：路径别名、构建输出、Vitest 测试配置              |
| `index.html`      | HTML 入口文件，包含 SEO meta 标签、Open Graph、Google Fonts |
| `components.json` | Shadcn UI 配置：new-york 样式、组件别名、图标库 (lucide)    |

### 代码质量工具

| 文件                   | 说明                                                       |
| ---------------------- | ---------------------------------------------------------- |
| `eslint.config.js`     | ESLint 扁平化配置：React/TypeScript/a11y 规则              |
| `.prettierrc`          | Prettier 配置：单引号、无分号、import 排序、Tailwind 排序  |
| `.prettierignore`      | Prettier 忽略文件配置                                      |
| `knip.config.ts`       | Knip 配置：检测未使用代码，忽略 ui/data-table/types 等目录 |
| `commitlint.config.js` | Commitlint 配置：Conventional Commits 规范                 |

### Git 配置

| 文件         | 说明                                                        |
| ------------ | ----------------------------------------------------------- |
| `.gitignore` | Git 忽略文件：node_modules, dist, .env, reports, IDE 配置等 |

## 路由结构

采用 TanStack Router 文件路由约定：

```
src/routes/
├── __root.tsx           # 根路由，包含全局 providers
├── _authenticated/      # 需要认证的路由布局组
│   ├── dashboard/       # 仪表盘
│   ├── tasks/           # 任务管理
│   ├── users/           # 用户管理
│   ├── apps/            # 应用模块
│   ├── chats/           # 聊天模块
│   └── settings/        # 设置页面
├── (auth)/              # 认证相关页面 (无布局)
│   ├── sign-in.tsx      # 登录
│   ├── sign-up.tsx      # 注册
│   ├── forgot-password.tsx # 忘记密码
│   └── otp.tsx          # OTP 验证
└── (errors)/            # 错误页面 (无布局)
    ├── 401.tsx          # 未授权
    ├── 403.tsx          # 禁止访问
    ├── 404.tsx          # 页面不存在
    ├── 500.tsx          # 服务器错误
    └── 503.tsx          # 服务维护
```

## Context Providers

项目使用 React Context 管理全局状态：

| Provider            | 文件                             | 说明                                                    |
| ------------------- | -------------------------------- | ------------------------------------------------------- |
| `ThemeProvider`     | `context/theme-provider.tsx`     | 主题切换 (light/dark/system)，支持 View Transitions API |
| `FontProvider`      | `context/font-provider.tsx`      | 字体设置                                                |
| `DirectionProvider` | `context/direction-provider.tsx` | RTL/LTR 文本方向                                        |
| `LayoutProvider`    | `context/layout-provider.tsx`    | 布局配置 (sidebar variant, collapsible mode)            |
| `SearchProvider`    | `context/search-provider.tsx`    | 全局搜索状态                                            |

## 状态管理

- **Zustand** (`src/stores/auth-store.ts`) - 认证状态管理，token 存储在 cookie
- **TanStack Query** - 服务端状态缓存和同步，配置了自动重试、错误处理

## 自定义 Hooks

| Hook               | 文件                           | 说明              |
| ------------------ | ------------------------------ | ----------------- |
| `useDialogState`   | `hooks/use-dialog-state.tsx`   | 对话框状态管理    |
| `useMobile`        | `hooks/use-mobile.tsx`         | 移动端检测        |
| `useTableUrlState` | `hooks/use-table-url-state.ts` | 表格 URL 状态同步 |

## 工具函数

| 文件                          | 说明                             |
| ----------------------------- | -------------------------------- |
| `lib/utils.ts`                | 通用工具函数 (cn, formatDate 等) |
| `lib/cookies.ts`              | Cookie 操作工具                  |
| `lib/handle-server-error.ts`  | 服务端错误处理                   |
| `lib/show-submitted-data.tsx` | 表单提交数据展示 (开发调试用)    |

## 代码规范

项目使用以下工具保证代码质量：

- **ESLint** - 代码检查，包含 React Hooks、TypeScript、a11y 规则
- **Prettier** - 代码格式化，自动排序 imports 和 Tailwind 类名
- **Husky** - Git Hooks，pre-commit 运行 lint-staged
- **lint-staged** - 暂存文件检查，自动修复 ESLint 和 Prettier 问题
- **Commitlint** - 提交信息规范
- **Knip** - 检测未使用的代码和依赖

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
feat     # 新功能
fix      # 修复 bug
docs     # 文档变更
style    # 代码格式 (不影响功能)
refactor # 重构
perf     # 性能优化
test     # 测试相关
build    # 构建系统变更
ci       # CI 配置变更
chore    # 其他杂项
revert   # 回滚提交
```

## 测试

项目使用 Vitest + Testing Library 进行单元测试和组件测试：

```bash
# 运行测试
pnpm test

# 运行测试 (带 UI 界面)
pnpm test:ui

# 运行测试并生成覆盖率报告
pnpm test:coverage
```

测试配置：

- 测试环境：jsdom
- 测试文件：`src/**/*.{test,spec}.{ts,tsx}`
- 排除目录：`node_modules`, `dist`, `src/components/ui`
- 覆盖率报告：text, json, html

## 构建分析

项目集成了 rollup-plugin-visualizer 进行打包分析：

```bash
# 构建并打开分析报告
pnpm analyze
```

分析报告生成在 `reports/bundle-analysis.html`，包含：

- 文件大小分析 (原始/gzip/brotli)
- 依赖关系可视化
- Treemap 视图

## VSCode 配置

项目包含 VSCode 配置，保存时自动：

- 运行 ESLint 修复
- 使用 Prettier 格式化

### 推荐安装扩展

- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [Auto Rename Tag](https://marketplace.visualstudio.com/items?itemName=formulahendry.auto-rename-tag)
- [Code Spell Checker](https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker)
- [Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens)
- [ES7+ React/Redux/React-Native snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets)

## 路径别名

使用 `@/` 指向 `src/` 目录：

```typescript
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
```

## 国际化

项目使用 i18next 进行国际化：

- 翻译文件位置：`public/locales/{locale}/{namespace}.json`
- 支持语言：中文 (zh-CN)、英文 (en)
- 自动语言检测：i18next-browser-languagedetector
- 翻译文件懒加载：i18next-http-backend

## Shadcn UI 组件

项目使用 Shadcn UI (new-york 样式)，部分组件已针对 RTL 支持进行修改。

**注意**：直接使用 `npx shadcn@latest add` 更新可能会覆盖 RTL 修改。已修改的组件包括：

- scroll-area
- sonner
- separator
- alert-dialog
- calendar
- command
- dialog
- dropdown-menu
- select
- table
- sheet
- sidebar
- switch

## 主题配置

主题变量定义在 `src/styles/theme.css`，使用 TailwindCSS 4 的 `@theme` 语法。

支持以下主题模式：

- `light` - 亮色主题
- `dark` - 暗色主题
- `system` - 跟随系统

主题切换支持 View Transitions API 动画效果。

## License

MIT
