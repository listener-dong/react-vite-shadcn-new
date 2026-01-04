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
src/
├── assets/          # 静态资源 (图片、SVG 组件)
├── components/      # 通用组件
│   ├── ui/          # Shadcn UI 基础组件
│   ├── layout/      # 布局组件 (Header, Sidebar, Main)
│   └── data-table/  # 数据表格组件
├── config/          # 配置文件
├── context/         # React Context Providers
├── features/        # 功能模块 (按业务划分)
│   ├── auth/        # 认证模块
│   ├── dashboard/   # 仪表盘
│   ├── users/       # 用户管理
│   ├── tasks/       # 任务管理
│   ├── settings/    # 设置页面
│   └── errors/      # 错误页面
├── hooks/           # 自定义 Hooks
├── lib/             # 工具函数
├── routes/          # TanStack Router 文件路由
├── stores/          # Zustand 状态管理
└── styles/          # 全局样式
```

## 路由结构

采用 TanStack Router 文件路由约定：

- `__root.tsx` - 根路由
- `_authenticated/` - 需要认证的路由
- `(auth)/` - 认证相关页面
- `(errors)/` - 错误页面

## 代码规范

项目使用以下工具保证代码质量：

- **ESLint** - 代码检查
- **Prettier** - 代码格式化
- **Husky** - Git Hooks
- **lint-staged** - 暂存文件检查
- **Commitlint** - 提交信息规范

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
feat: 新功能
fix: 修复 bug
docs: 文档变更
style: 代码格式 (不影响功能)
refactor: 重构
perf: 性能优化
test: 测试相关
build: 构建系统变更
ci: CI 配置变更
chore: 其他杂项
revert: 回滚提交
```

## VSCode 配置

项目包含 VSCode 配置，保存时自动：

- 运行 ESLint 修复
- 使用 Prettier 格式化

推荐安装扩展：

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Error Lens

## 路径别名

使用 `@/` 指向 `src/` 目录：

```typescript
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
```
