# Kymo Admin 前端开发规范

本目录包含 Kymo Admin 项目的前端开发规范文档，旨在确保代码质量、团队协作效率和项目可维护性。

## 技术栈概览

| 类别 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建工具 | Vite 7 |
| 路由 | TanStack Router（文件路由系统） |
| 服务端状态 | TanStack Query |
| 客户端状态 | Zustand |
| UI 组件库 | Shadcn UI (new-york 样式) + Radix UI |
| 样式 | TailwindCSS 4 |
| 表单验证 | React Hook Form + Zod |
| HTTP 客户端 | Axios |
| 测试 | Vitest + Testing Library |
| 代码质量 | ESLint + Prettier + Husky + Commitlint |

## 规范文档目录

### 基础规范

| 文档 | 描述 |
|------|------|
| [代码风格规范](./code-style.md) | TypeScript、ESLint、Prettier 配置和命名规范 |
| [项目结构规范](./project-structure.md) | 目录结构、模块划分和文件命名约定 |

### 开发规范

| 文档 | 描述 |
|------|------|
| [组件开发规范](./component-guide.md) | React 组件编写规范和最佳实践 |
| [路由规范](./routing.md) | TanStack Router 文件路由使用规范 |
| [状态管理规范](./state-management.md) | Zustand、TanStack Query、Context 使用指南 |
| [样式规范](./styling.md) | TailwindCSS 4、主题配置和响应式设计 |
| [表单验证规范](./form-validation.md) | React Hook Form 和 Zod 使用规范 |

### 工程化规范

| 文档 | 描述 |
|------|------|
| [测试规范](./testing.md) | Vitest 配置和测试最佳实践 |
| [Git 工作流规范](./git-workflow.md) | 分支管理、Commit 规范和代码审查 |

## 快速入门

### 环境要求

```bash
Node.js >= 22.0.0
pnpm >= 10.0.0
```

### 常用命令

```bash
# 开发
pnpm dev           # 启动开发服务器

# 构建
pnpm build         # 构建生产版本
pnpm analyze       # 构建并生成打包分析报告

# 代码质量
pnpm lint          # 运行 ESLint
pnpm format        # 使用 Prettier 格式化代码
pnpm format:check  # 检查代码格式
pnpm knip          # 检测未使用的代码

# 测试
pnpm test          # 运行测试
pnpm test:ui       # 运行测试 (带 UI 界面)
pnpm test:coverage # 运行测试并生成覆盖率报告
```

### 路径别名

项目使用 `@/` 作为 `src/` 目录的别名：

```typescript
// 正确
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// 避免
import { Button } from '../../../components/ui/button'
```

## 核心原则

1. **类型安全** - 启用 TypeScript 严格模式，优先使用类型推断
2. **组件化** - 遵循单一职责原则，保持组件简洁
3. **一致性** - 遵循项目约定的代码风格和目录结构
4. **可测试** - 编写可测试的代码，关键逻辑需有测试覆盖
5. **可访问性** - 遵循 WCAG 可访问性指南

## 相关资源

- [TanStack Router 文档](https://tanstack.com/router)
- [TanStack Query 文档](https://tanstack.com/query)
- [Shadcn UI 文档](https://ui.shadcn.com)
- [TailwindCSS 4 文档](https://tailwindcss.com)
- [Zod 文档](https://zod.dev)
