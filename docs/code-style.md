# 代码风格规范

本文档定义了项目的代码风格规范，包括 TypeScript 编码规范、ESLint 规则、Prettier 配置和命名约定。

## 目录

- [TypeScript 规范](#typescript-规范)
- [枚举与常量](#枚举与常量)
- [函数与方法命名](#函数与方法命名)
- [ESLint 规则](#eslint-规则)
- [Prettier 配置](#prettier-配置)
- [命名规范](#命名规范)
- [导入排序](#导入排序)
- [注释规范](#注释规范)
- [最佳实践](#最佳实践)

---

## TypeScript 规范

### 严格模式

项目启用了 TypeScript 严格模式，配置如下（`tsconfig.app.json`）：

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "noImplicitReturns": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

### 类型定义规范

#### 使用 `type` vs `interface`

| 场景 | 推荐 | 示例 |
|------|------|------|
| 对象类型别名 | `type` | `type User = { name: string }` |
| Props 类型 | `type` | `type ButtonProps = { ... }` |
| 函数类型 | `type` | `type Handler = () => void` |
| 联合类型 | `type` | `type Status = 'pending' \| 'done'` |
| 需要扩展的对象 | `interface` | `interface Config extends BaseConfig` |

```typescript
// ✅ 推荐：使用 type 定义 Props
type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  ref?: React.Ref<HTMLElement>
}

// ✅ 推荐：使用 type 定义联合类型
type TasksDialogType = 'create' | 'update' | 'delete' | 'import'

// ✅ 推荐：使用 type 配合 Zod 推断类型
type Task = z.infer<typeof taskSchema>

// ✅ 推荐：使用 interface 定义可扩展的状态结构
interface AuthState {
  auth: {
    user: AuthUser | null
    setUser: (user: AuthUser | null) => void
    accessToken: string
    setAccessToken: (accessToken: string) => void
  }
}
```

#### 类型导入规范

**必须**使用 `import type` 或内联 `type` 关键字导入类型：

```typescript
// ✅ 推荐：内联 type 导入（项目默认配置）
import { type QueryClient } from '@tanstack/react-query'
import { type Task } from '../data/schema'

// ✅ 也可以：独立 type 导入
import type { ReactElement, ReactNode } from 'react'

// ❌ 避免：混合导入类型和值
import { QueryClient, useQuery } from '@tanstack/react-query'
```

ESLint 配置强制执行此规则：

```javascript
'@typescript-eslint/consistent-type-imports': [
  'error',
  {
    prefer: 'type-imports',
    fixStyle: 'inline-type-imports',
    disallowTypeAnnotations: false
  }
]
```

### 类型推断

优先使用类型推断，避免不必要的类型注解：

```typescript
// ✅ 推荐：利用类型推断
const [open, setOpen] = useState<TasksDialogType | null>(null)
const tasks = useTasks() // 返回类型自动推断

// ❌ 避免：冗余的类型注解
const count: number = 0
const name: string = 'John'
```

### 未使用变量

未使用的变量必须以下划线 `_` 开头：

```typescript
// ✅ 正确：使用下划线前缀标记未使用的变量
const [_open, _setOpen] = useState(false)
const { data: _unusedData, ...rest } = props

// ❌ 错误：未使用的变量会报错
const [open, setOpen] = useState(false) // 'open' 未使用
```

---

## 枚举与常量

### 枚举 vs 联合类型 vs 常量对象

在 TypeScript 中，有多种方式定义一组固定值。根据使用场景选择合适的方式：

| 方式 | 适用场景 | 优点 | 缺点 |
|------|---------|------|------|
| 联合类型 | 简单字符串/数字枚举 | 类型安全、Tree-shaking 友好 | 无法遍历 |
| `const` 对象 + `as const` | 需要遍历或映射 | 可遍历、运行时可用 | 稍复杂 |
| `enum` | 与后端协作、反向映射 | 双向映射、语义清晰 | 编译产物大 |

#### 推荐：联合类型（字符串字面量）

```typescript
// ✅ 推荐：大多数场景使用联合类型
type Status = 'pending' | 'processing' | 'completed' | 'failed'
type Priority = 'low' | 'medium' | 'high' | 'urgent'
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

// 使用示例
function updateStatus(status: Status) {
  // TypeScript 会自动提示可用值
}
```

#### 推荐：常量对象 + as const（需要遍历时）

```typescript
// ✅ 推荐：需要遍历或获取所有值时
export const TaskStatus = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed'
} as const

// 从常量对象提取类型
type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus]
// 等价于: 'pending' | 'processing' | 'completed' | 'failed'

// 获取所有状态值
const allStatuses = Object.values(TaskStatus)

// 状态映射（用于 UI 显示）
export const TaskStatusLabel: Record<TaskStatus, string> = {
  [TaskStatus.PENDING]: '待处理',
  [TaskStatus.PROCESSING]: '处理中',
  [TaskStatus.COMPLETED]: '已完成',
  [TaskStatus.FAILED]: '失败'
}
```

#### 仅在必要时使用 enum

```typescript
// ⚠️ 仅在需要双向映射或与后端 enum 对齐时使用
enum UserRole {
  Admin = 'admin',
  User = 'user',
  Guest = 'guest'
}

// 数字枚举（尽量避免，容易出错）
enum ErrorCode {
  Unknown = 0,
  NotFound = 404,
  ServerError = 500
}

// 获取枚举的 key
type UserRoleKey = keyof typeof UserRole // 'Admin' | 'User' | 'Guest'
```

### 常量命名规范

```typescript
// ✅ 模块级常量：UPPER_SNAKE_CASE
export const DEFAULT_PAGE_SIZE = 10
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const API_BASE_URL = '/api/v1'

// ✅ 配置对象：camelCase 键名，UPPER_SNAKE_CASE 变量名
export const QUERY_CONFIG = {
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
  retry: 3
} as const

// ✅ 组件内部常量：camelCase
function MyComponent() {
  const maxRetries = 3
  const defaultTimeout = 5000
}

// ❌ 避免：魔法数字
if (status === 1) { } // 1 代表什么？
if (items.length > 10) { } // 为什么是 10？

// ✅ 使用有意义的常量
const STATUS_ACTIVE = 1
const MAX_VISIBLE_ITEMS = 10
if (status === STATUS_ACTIVE) { }
if (items.length > MAX_VISIBLE_ITEMS) { }
```

### 枚举值的 UI 映射

```typescript
// ✅ 推荐：集中管理枚举的 UI 表示
export const TaskStatus = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const

type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus]

// 标签映射
export const taskStatusConfig: Record<
  TaskStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  [TaskStatus.PENDING]: {
    label: '待处理',
    color: 'bg-yellow-100 text-yellow-800',
    icon: Clock
  },
  [TaskStatus.IN_PROGRESS]: {
    label: '进行中',
    color: 'bg-blue-100 text-blue-800',
    icon: Loader
  },
  [TaskStatus.COMPLETED]: {
    label: '已完成',
    color: 'bg-green-100 text-green-800',
    icon: CheckCircle
  },
  [TaskStatus.CANCELLED]: {
    label: '已取消',
    color: 'bg-gray-100 text-gray-800',
    icon: XCircle
  }
}

// 在组件中使用
function StatusBadge({ status }: { status: TaskStatus }) {
  const config = taskStatusConfig[status]
  return (
    <Badge className={config.color}>
      <config.icon className='mr-1 h-3 w-3' />
      {config.label}
    </Badge>
  )
}
```

---

## 函数与方法命名

### 命名动词规范

选择精确的动词，避免模糊的命名：

| 动词 | 含义 | 示例 |
|------|------|------|
| `get` | 同步获取值 | `getUser()`, `getConfig()` |
| `fetch` | 异步从远程获取 | `fetchUsers()`, `fetchOrderList()` |
| `create` | 创建新实例/记录 | `createUser()`, `createOrder()` |
| `update` | 更新已有记录 | `updateProfile()`, `updateStatus()` |
| `delete` / `remove` | 删除记录 | `deleteUser()`, `removeItem()` |
| `set` | 设置值 | `setTheme()`, `setAccessToken()` |
| `reset` | 重置为初始状态 | `resetForm()`, `resetFilters()` |
| `init` | 初始化 | `initApp()`, `initDatabase()` |
| `load` | 加载数据/资源 | `loadConfig()`, `loadImage()` |
| `save` | 保存/持久化 | `saveSettings()`, `saveDraft()` |
| `submit` | 提交表单/数据 | `submitForm()`, `submitOrder()` |
| `validate` | 验证数据 | `validateEmail()`, `validateForm()` |
| `parse` | 解析数据 | `parseJSON()`, `parseDate()` |
| `format` | 格式化输出 | `formatDate()`, `formatCurrency()` |
| `convert` / `transform` | 转换格式 | `convertToCSV()`, `transformData()` |
| `check` / `is` / `has` | 布尔检查 | `isValid()`, `hasPermission()` |
| `can` | 能力/权限检查 | `canEdit()`, `canDelete()` |
| `find` | 查找单个 | `findById()`, `findFirst()` |
| `filter` | 过滤多个 | `filterByStatus()`, `filterActive()` |
| `sort` | 排序 | `sortByDate()`, `sortByName()` |
| `toggle` | 切换状态 | `toggleSidebar()`, `toggleTheme()` |
| `show` / `hide` | 显示/隐藏 | `showModal()`, `hideTooltip()` |
| `open` / `close` | 打开/关闭 | `openDialog()`, `closePanel()` |
| `enable` / `disable` | 启用/禁用 | `enableFeature()`, `disableButton()` |
| `add` / `append` | 添加到集合 | `addItem()`, `appendRow()` |
| `insert` | 插入到指定位置 | `insertAt()`, `insertBefore()` |

### 事件处理函数命名

```typescript
// ✅ 组件内部处理函数：handle + 事件名
function MyComponent() {
  const handleClick = () => { }
  const handleSubmit = (data: FormData) => { }
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => { }
  const handleRowSelect = (row: Row) => { }
}

// ✅ Props 回调函数：on + 事件名
type ButtonProps = {
  onClick?: () => void
  onSubmit?: (data: FormData) => void
  onChange?: (value: string) => void
  onSelect?: (item: Item) => void
}

// ✅ 完整示例
type DialogProps = {
  onOpenChange?: (open: boolean) => void  // Props 使用 on 前缀
  onConfirm?: () => void
}

function Dialog({ onOpenChange, onConfirm }: DialogProps) {
  const handleClose = () => {        // 内部使用 handle 前缀
    onOpenChange?.(false)
  }

  const handleConfirm = () => {
    onConfirm?.()
    handleClose()
  }

  return (...)
}
```

### 异步函数命名

```typescript
// ✅ 推荐：动词清晰表达异步操作
async function fetchUserList(): Promise<User[]> { }
async function createUser(data: UserInput): Promise<User> { }
async function updateUserProfile(id: string, data: Partial<User>): Promise<User> { }
async function deleteUser(id: string): Promise<void> { }

// ✅ 带状态的异步操作
async function submitOrderWithRetry(order: Order): Promise<OrderResult> { }
async function uploadFileWithProgress(file: File): Promise<UploadResult> { }

// ❌ 避免：不清晰的命名
async function doUserStuff() { }  // 太模糊
async function userData() { }     // 名词，不是动词
async function processUser() { }  // process 太泛
```

### 工具函数命名

```typescript
// ✅ 转换函数：动词 + To + 目标格式
function dateToString(date: Date): string { }
function stringToDate(str: string): Date { }
function arrayToMap<T>(arr: T[], key: keyof T): Map<string, T> { }
function snakeToCamel(str: string): string { }

// ✅ 格式化函数：format + 类型
function formatDate(date: Date, format?: string): string { }
function formatCurrency(amount: number, currency?: string): string { }
function formatFileSize(bytes: number): string { }
function formatDuration(ms: number): string { }

// ✅ 验证函数：is/has/can + 描述
function isValidEmail(email: string): boolean { }
function isEmptyObject(obj: object): boolean { }
function hasPermission(user: User, permission: string): boolean { }
function canAccessResource(user: User, resource: Resource): boolean { }

// ✅ 创建/生成函数：create/generate + 名词
function createQueryString(params: Record<string, string>): string { }
function generateId(): string { }
function generateSlug(title: string): string { }
```

### 自定义 Hook 命名

```typescript
// ✅ 数据获取 Hook
function useUser(id: string) { }           // 获取单个
function useUsers(filters?: Filters) { }   // 获取列表
function useUserQuery(id: string) { }      // 明确是 Query

// ✅ 状态管理 Hook
function useDialogState<T>() { }           // 管理对话框状态
function useFormState(initial: FormData) { }
function useLocalStorage<T>(key: string) { }

// ✅ 行为/副作用 Hook
function useOnClickOutside(ref: RefObject, handler: () => void) { }
function useDebounce<T>(value: T, delay: number) { }
function useMediaQuery(query: string) { }
function useIntersectionObserver(options: Options) { }

// ✅ 计算/派生 Hook
function useFilteredItems(items: Item[], filters: Filters) { }
function useSortedData(data: Data[], sortKey: string) { }
function usePagination(total: number, pageSize: number) { }
```

### 组件命名

```typescript
// ✅ 布局组件：描述结构
function PageLayout() { }
function SidebarLayout() { }
function GridContainer() { }

// ✅ 功能组件：描述功能
function SearchInput() { }
function DatePicker() { }
function FileUploader() { }
function DataTable() { }

// ✅ 页面组件：描述页面内容
function UserListPage() { }
function SettingsPage() { }
function DashboardPage() { }

// ✅ 复合组件：父组件.子组件
const Card = { Root: CardRoot, Header: CardHeader, Body: CardBody }
// 使用：<Card.Root><Card.Header /><Card.Body /></Card.Root>

// ✅ Provider 和 Context
function ThemeProvider({ children }: PropsWithChildren) { }
function AuthContext() { }  // Context 本身
function useAuth() { }      // 使用 Context 的 Hook
```

---

## ESLint 规则

### React 相关规则

```javascript
// React 规则
'react/react-in-jsx-scope': 'off',           // React 17+ 不需要引入 React
'react/prop-types': 'off',                   // 使用 TypeScript 类型检查
'react/display-name': 'off',
'react/no-unescaped-entities': 'off',        // 允许在 JSX 中使用引号
'react/jsx-no-target-blank': 'error',        // 安全：target="_blank" 需要 rel
'react/jsx-curly-brace-presence': [          // JSX 属性不使用不必要的花括号
  'error',
  { props: 'never', children: 'never' }
],
'react/self-closing-comp': 'error',          // 强制自闭合标签
'react/jsx-boolean-value': ['error', 'never'] // 布尔属性不写 ={true}
```

#### JSX 花括号使用

```tsx
// ✅ 正确
<Button variant='default' disabled>
  Click me
</Button>

// ❌ 错误：不必要的花括号
<Button variant={'default'} disabled={true}>
  {'Click me'}
</Button>
```

#### 自闭合组件

```tsx
// ✅ 正确：无子元素时使用自闭合
<Input placeholder='Enter name' />
<Separator orientation='vertical' />

// ❌ 错误：不应该有空的闭合标签
<Input placeholder='Enter name'></Input>
```

### React Hooks 规则

```javascript
'react-hooks/rules-of-hooks': 'error',    // Hooks 调用规则
'react-hooks/exhaustive-deps': 'warn'     // 依赖数组完整性
```

### 可访问性规则 (A11y)

```javascript
'jsx-a11y/click-events-have-key-events': 'warn',
'jsx-a11y/no-static-element-interactions': 'warn'
```

### TypeScript 规则

```javascript
'@typescript-eslint/no-unused-vars': [
  'error',
  {
    argsIgnorePattern: '^_',              // 以 _ 开头的参数忽略
    varsIgnorePattern: '^_',              // 以 _ 开头的变量忽略
    caughtErrorsIgnorePattern: '^_',      // 以 _ 开头的 catch 错误忽略
    destructuredArrayIgnorePattern: '^_', // 以 _ 开头的解构元素忽略
    ignoreRestSiblings: true              // 忽略剩余属性
  }
],
'@typescript-eslint/no-explicit-any': 'warn',        // 警告使用 any
'@typescript-eslint/no-non-null-assertion': 'warn'   // 警告使用 !
```

### 通用规则

```javascript
'no-duplicate-imports': 'error',     // 禁止重复导入
'no-debugger': 'error',              // 禁止 debugger
'eqeqeq': ['error', 'always', { null: 'ignore' }],  // 使用 === 和 !==
'prefer-const': 'error',             // 优先使用 const
'no-var': 'error'                    // 禁止使用 var
```

### 测试文件特殊规则

测试文件中放宽部分规则：

```javascript
{
  files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}', '**/test/**/*.{ts,tsx}'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off'
  }
}
```

---

## Prettier 配置

项目使用以下 Prettier 配置（`.prettierrc`）：

```json
{
  "arrowParens": "always",
  "semi": false,
  "tabWidth": 2,
  "printWidth": 80,
  "singleQuote": true,
  "jsxSingleQuote": true,
  "trailingComma": "none",
  "bracketSpacing": true,
  "endOfLine": "lf"
}
```

### 格式化规则说明

| 配置 | 值 | 说明 |
|------|-----|------|
| `semi` | `false` | 不使用分号 |
| `singleQuote` | `true` | 字符串使用单引号 |
| `jsxSingleQuote` | `true` | JSX 属性使用单引号 |
| `trailingComma` | `none` | 不使用尾随逗号 |
| `printWidth` | `80` | 行宽限制 80 字符 |
| `tabWidth` | `2` | 缩进 2 空格 |

### 代码示例

```typescript
// ✅ 正确格式
import { useState } from 'react'

export function Component() {
  const [value, setValue] = useState('')

  return (
    <div className='container'>
      <Input value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  )
}
```

---

## 命名规范

### 文件命名

| 类型 | 命名规则 | 示例 |
|------|---------|------|
| 组件文件 | kebab-case | `button.tsx`, `profile-dropdown.tsx` |
| Hook 文件 | kebab-case，use- 前缀 | `use-dialog-state.tsx`, `use-mobile.tsx` |
| 工具函数 | kebab-case | `utils.ts`, `handle-server-error.ts` |
| 类型文件 | kebab-case | `schema.ts`, `chat-types.ts` |
| 测试文件 | 原文件名 + .test | `utils.test.ts`, `auth-store.test.ts` |
| 路由文件 | kebab-case 或特殊约定 | `index.tsx`, `route.tsx`, `$error.tsx` |

### 组件命名

| 类型 | 命名规则 | 示例 |
|------|---------|------|
| 组件函数 | PascalCase | `Button`, `ProfileDropdown` |
| Context Provider | PascalCase + Provider | `ThemeProvider`, `TasksProvider` |
| 自定义 Hook | camelCase，use 前缀 | `useTheme`, `useDialogState` |

```typescript
// ✅ 正确
export function TasksProvider({ children }: { children: React.ReactNode }) { }
export function useDialogState<T>() { }
export const useTasks = () => { }

// ❌ 错误
export function tasksProvider() { }  // 应该是 PascalCase
export function dialogState() { }    // Hook 需要 use 前缀
```

### 变量和函数命名

| 类型 | 命名规则 | 示例 |
|------|---------|------|
| 变量 | camelCase | `userName`, `isLoading` |
| 常量 | UPPER_SNAKE_CASE | `DEFAULT_THEME`, `ACCESS_TOKEN` |
| 函数 | camelCase | `handleSubmit`, `formatDate` |
| 布尔变量 | is/has/can 前缀 | `isOpen`, `hasError`, `canEdit` |
| 事件处理 | handle/on 前缀 | `handleClick`, `onSubmit` |

```typescript
// ✅ 正确
const DEFAULT_MAX_AGE = 60 * 60 * 24 * 7
const isLoading = false
const handleSubmit = () => { }

// ❌ 错误
const default_max_age = 60 * 60 * 24 * 7  // 常量应该大写
const loading = false                      // 布尔值应有前缀
```

### CSS 类名

使用 TailwindCSS 实用类，自定义类名使用 kebab-case：

```tsx
// ✅ 正确：使用 Tailwind 类名
<div className='flex items-center gap-4'>
<div className='CollapsibleContent'>  // 自定义动画类

// ❌ 避免：自定义类名使用 camelCase
<div className='collapsibleContent'>
```

---

## 导入排序

项目使用 `@trivago/prettier-plugin-sort-imports` 自动排序导入。

### 导入顺序

```typescript
// 1. Node 内置模块
import path from 'path'

// 2. Vite 相关
import { defineConfig } from 'vite'

// 3. React 核心
import { useState, useEffect } from 'react'

// 4. 第三方库（按字母顺序）
import { z } from 'zod'
import axios from 'axios'

// 5. Radix UI
import { Slot } from '@radix-ui/react-slot'

// 6. TanStack 库
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

// 7. 其他第三方模块
import { toast } from 'sonner'

// 8. 项目内部模块（按目录层级）
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/theme-provider'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Dashboard } from '@/features/dashboard'

// 9. 相对路径导入
import { TasksProvider } from './components/tasks-provider'
```

### 完整导入顺序配置

```json
{
  "importOrder": [
    "^path$",
    "^vite$",
    "^@vitejs/(.*)$",
    "^react$",
    "^react-dom/client$",
    "^react/(.*)$",
    "^globals$",
    "^zod$",
    "^axios$",
    "^date-fns$",
    "^react-hook-form$",
    "^@radix-ui/(.*)$",
    "^@hookform/resolvers/zod$",
    "^@tanstack/react-query$",
    "^@tanstack/react-router$",
    "^@tanstack/react-table$",
    "<THIRD_PARTY_MODULES>",
    "^@/assets/(.*)",
    "^@/api/(.*)$",
    "^@/stores/(.*)$",
    "^@/lib/(.*)$",
    "^@/utils/(.*)$",
    "^@/constants/(.*)$",
    "^@/context/(.*)$",
    "^@/hooks/(.*)$",
    "^@/components/layouts/(.*)$",
    "^@/components/ui/(.*)$",
    "^@/components/errors/(.*)$",
    "^@/components/(.*)$",
    "^@/features/(.*)$",
    "^[./]"
  ]
}
```

---

## 注释规范

### 函数注释

使用 JSDoc 风格的注释：

```typescript
/**
 * 生成带省略号的分页页码
 * @param currentPage - 当前页码（从 1 开始）
 * @param totalPages - 总页数
 * @returns 页码数组和省略号字符串
 *
 * 示例:
 * - 小数据集（≤5 页）: [1, 2, 3, 4, 5]
 * - 靠近开头: [1, 2, 3, 4, '...', 10]
 * - 在中间: [1, '...', 4, 5, 6, '...', 10]
 */
export function getPageNumbers(currentPage: number, totalPages: number) {
  // ...
}
```

### Hook 注释

```typescript
/**
 * Custom hook for confirm dialog
 * @param initialState string | null
 * @returns A stateful value, and a function to update it.
 * @example const [open, setOpen] = useDialogState<"approve" | "reject">()
 */
export default function useDialogState<T extends string | boolean>(
  initialState: T | null = null
) {
  // ...
}
```

### 行内注释

使用中文或英文皆可，保持一致性：

```typescript
// 为 body 添加滚动监听器
document.addEventListener('scroll', onScroll, { passive: true })

// 组件卸载时清理事件监听器
return () => document.removeEventListener('scroll', onScroll)
```

### 禁用 ESLint 规则注释

当需要禁用 ESLint 规则时，说明原因：

```typescript
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  // Hook 需要与 Provider 一起导出
}
```

---

## 常见问题

### Q: 什么时候使用 `any`？

尽量避免使用 `any`。如果确实需要，使用 `unknown` 并进行类型守卫：

```typescript
// ✅ 推荐
function handleError(error: unknown) {
  if (error instanceof Error) {
    console.log(error.message)
  }
}

// ⚠️ 仅在测试文件中允许
const mockData = {} as any
```

### Q: 如何处理第三方库没有类型定义？

1. 首先检查 `@types/xxx` 包是否存在
2. 如果不存在，在 `src/types/` 下创建声明文件

```typescript
// src/types/some-lib.d.ts
declare module 'some-lib' {
  export function someFunction(): void
}
```

### Q: 代码格式化不生效？

1. 确保已安装项目依赖：`pnpm install`
2. 运行格式化命令：`pnpm format`
3. 检查 VSCode 是否启用了 Prettier 扩展

---

## 最佳实践

### 代码组织原则

#### 单一职责

```typescript
// ❌ 避免：一个函数做太多事情
function processUserData(user: User) {
  // 验证
  if (!user.email) throw new Error('Invalid email')
  // 格式化
  user.name = user.name.trim()
  // 保存
  await saveToDatabase(user)
  // 发送邮件
  await sendWelcomeEmail(user)
  // 记录日志
  logger.info('User processed')
}

// ✅ 推荐：拆分为单一职责的函数
function validateUser(user: User): void { }
function formatUserData(user: User): User { }
async function saveUser(user: User): Promise<void> { }
async function sendWelcomeEmail(user: User): Promise<void> { }

async function processUserData(user: User) {
  validateUser(user)
  const formattedUser = formatUserData(user)
  await saveUser(formattedUser)
  await sendWelcomeEmail(formattedUser)
}
```

#### 早返回（Early Return）

```typescript
// ❌ 避免：深层嵌套
function processOrder(order: Order) {
  if (order) {
    if (order.items.length > 0) {
      if (order.status === 'pending') {
        // 实际逻辑
      }
    }
  }
}

// ✅ 推荐：早返回减少嵌套
function processOrder(order: Order) {
  if (!order) return
  if (order.items.length === 0) return
  if (order.status !== 'pending') return

  // 实际逻辑
}
```

#### 避免魔法字符串

```typescript
// ❌ 避免：硬编码字符串
if (user.role === 'admin') { }
if (status === 'pending') { }
localStorage.setItem('theme', 'dark')

// ✅ 推荐：使用常量
const UserRole = { ADMIN: 'admin', USER: 'user' } as const
const OrderStatus = { PENDING: 'pending', COMPLETED: 'completed' } as const
const StorageKey = { THEME: 'theme', TOKEN: 'access_token' } as const

if (user.role === UserRole.ADMIN) { }
if (status === OrderStatus.PENDING) { }
localStorage.setItem(StorageKey.THEME, 'dark')
```

### React 组件最佳实践

#### 组件拆分原则

```typescript
// ❌ 避免：巨型组件
function UserDashboard() {
  // 200+ 行代码，包含多个功能
}

// ✅ 推荐：拆分为小型、专注的组件
function UserDashboard() {
  return (
    <DashboardLayout>
      <UserStats />
      <RecentActivity />
      <QuickActions />
    </DashboardLayout>
  )
}
```

#### Props 设计

```typescript
// ❌ 避免：布尔 props 过多
<Button primary large disabled loading />

// ✅ 推荐：使用有意义的 props
<Button variant='primary' size='lg' disabled isLoading />

// ❌ 避免：传递过多 props
<UserCard
  name={user.name}
  email={user.email}
  avatar={user.avatar}
  role={user.role}
  createdAt={user.createdAt}
/>

// ✅ 推荐：传递对象或使用解构
<UserCard user={user} />
// 或
<UserCard {...user} />
```

#### 条件渲染

```typescript
// ✅ 简单条件：&& 运算符
{isLoading && <Spinner />}
{error && <ErrorMessage error={error} />}

// ✅ 二选一：三元运算符
{isLoggedIn ? <UserMenu /> : <LoginButton />}

// ✅ 多条件：提取变量或组件
const content = useMemo(() => {
  if (isLoading) return <Spinner />
  if (error) return <ErrorMessage error={error} />
  if (!data) return <EmptyState />
  return <DataList data={data} />
}, [isLoading, error, data])

return <Container>{content}</Container>
```

#### 列表渲染

```typescript
// ❌ 避免：使用 index 作为 key（列表会变化时）
{items.map((item, index) => (
  <Item key={index} {...item} />
))}

// ✅ 推荐：使用唯一标识符
{items.map((item) => (
  <Item key={item.id} {...item} />
))}

// ✅ 空列表处理
{items.length > 0 ? (
  items.map((item) => <Item key={item.id} {...item} />)
) : (
  <EmptyState message='暂无数据' />
)}
```

### 状态管理最佳实践

#### 状态提升 vs 下沉

```typescript
// ✅ 状态下沉：只有一个组件使用的状态
function SearchInput() {
  const [query, setQuery] = useState('')  // 局部状态
  return <Input value={query} onChange={(e) => setQuery(e.target.value)} />
}

// ✅ 状态提升：多个组件共享的状态
function ProductPage() {
  const [filters, setFilters] = useState<Filters>({})  // 提升到父组件
  return (
    <>
      <FilterPanel filters={filters} onChange={setFilters} />
      <ProductList filters={filters} />
    </>
  )
}
```

#### 派生状态

```typescript
// ❌ 避免：冗余状态
const [items, setItems] = useState<Item[]>([])
const [filteredItems, setFilteredItems] = useState<Item[]>([])
const [itemCount, setItemCount] = useState(0)

useEffect(() => {
  setFilteredItems(items.filter(/* ... */))
  setItemCount(items.length)
}, [items])

// ✅ 推荐：计算派生值
const [items, setItems] = useState<Item[]>([])
const filteredItems = useMemo(
  () => items.filter(/* ... */),
  [items]
)
const itemCount = items.length  // 简单计算不需要 useMemo
```

### 错误处理

#### 边界处理

```typescript
// ✅ 数组安全访问
const firstItem = items[0] ?? null
const lastItem = items.at(-1) ?? null

// ✅ 对象安全访问
const userName = user?.profile?.name ?? 'Unknown'

// ✅ 函数参数默认值
function createUser(data: Partial<User> = {}) {
  const user = {
    name: data.name ?? 'Anonymous',
    role: data.role ?? 'user',
    ...data
  }
}
```

#### 异步错误处理

```typescript
// ✅ try-catch 处理
async function fetchUser(id: string) {
  try {
    const response = await api.get(`/users/${id}`)
    return response.data
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 404) {
        throw new Error('用户不存在')
      }
    }
    throw new Error('获取用户失败')
  }
}

// ✅ TanStack Query 错误处理
const { data, error, isError } = useQuery({
  queryKey: ['user', id],
  queryFn: () => fetchUser(id),
  retry: (failureCount, error) => {
    // 404 不重试
    if (error.message === '用户不存在') return false
    return failureCount < 3
  }
})
```

### 性能优化

#### 避免不必要的渲染

```typescript
// ✅ 使用 memo 缓存组件
const ExpensiveList = memo(function ExpensiveList({ items }: Props) {
  return items.map((item) => <ExpensiveItem key={item.id} item={item} />)
})

// ✅ 使用 useMemo 缓存计算结果
const sortedItems = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)

// ✅ 使用 useCallback 缓存回调函数
const handleSubmit = useCallback((data: FormData) => {
  onSubmit(data)
}, [onSubmit])
```

#### 懒加载

```typescript
// ✅ 组件懒加载（TanStack Router 自动处理）
// 路由文件会自动代码分割

// ✅ 条件懒加载
const HeavyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      {showHeavy && <HeavyComponent />}
    </Suspense>
  )
}
```

### API 调用规范

#### 请求函数组织

```typescript
// ✅ 按功能模块组织 API
// src/lib/api/users.ts
export const userApi = {
  getList: (params?: UserListParams) =>
    axios.get<UserListResponse>('/users', { params }),

  getById: (id: string) =>
    axios.get<User>(`/users/${id}`),

  create: (data: CreateUserInput) =>
    axios.post<User>('/users', data),

  update: (id: string, data: UpdateUserInput) =>
    axios.patch<User>(`/users/${id}`, data),

  delete: (id: string) =>
    axios.delete(`/users/${id}`)
}

// 使用
const { data } = await userApi.getById('123')
```

#### TanStack Query 使用

```typescript
// ✅ Query Key 工厂
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Filters) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const
}

// ✅ 自定义 Query Hook
export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id
  })
}

// ✅ 自定义 Mutation Hook
export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserInput }) =>
      userApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    }
  })
}
```

### 表单处理规范

#### Zod Schema 定义

```typescript
// ✅ 复用基础 schema
const emailSchema = z.string().email('请输入有效的邮箱地址')
const passwordSchema = z.string().min(8, '密码至少 8 个字符')

// ✅ 组合 schema
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema
})

export const registerSchema = loginSchema.extend({
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: '两次密码输入不一致',
  path: ['confirmPassword']
})

// ✅ 从 schema 推断类型
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
```

#### 表单组件

```typescript
// ✅ 使用 react-hook-form + zod
function LoginForm({ onSubmit }: { onSubmit: (data: LoginInput) => void }) {
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>邮箱</FormLabel>
              <FormControl>
                <Input placeholder='请输入邮箱' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* ... */}
      </form>
    </Form>
  )
}
```
