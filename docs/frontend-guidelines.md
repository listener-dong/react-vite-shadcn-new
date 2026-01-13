# 前端开发规范

适用于中小企业的 React + TypeScript 前端开发规范，涵盖代码风格、命名约定、架构设计、工程化配置等方面。

## 目录

- [命名规范](#命名规范)
- [TypeScript 规范](#typescript-规范)
- [React 组件规范](#react-组件规范)
- [状态管理规范](#状态管理规范)
- [样式规范](#样式规范)
- [API 与数据处理](#api-与数据处理)
- [错误处理规范](#错误处理规范)
- [性能优化规范](#性能优化规范)
- [测试规范](#测试规范)
- [Git 规范](#git-规范)
- [工程化配置](#工程化配置)
- [安全规范](#安全规范)
- [文档规范](#文档规范)

---

## 命名规范

### 文件与目录命名

| 类型 | 命名风格 | 示例 |
|------|---------|------|
| 组件文件 | kebab-case | `user-profile.tsx`, `data-table.tsx` |
| Hook 文件 | kebab-case + use 前缀 | `use-auth.ts`, `use-local-storage.ts` |
| 工具函数 | kebab-case | `format-date.ts`, `validation.ts` |
| 类型定义 | kebab-case | `user.types.ts`, `api.types.ts` |
| 常量文件 | kebab-case | `constants.ts`, `config.ts` |
| 测试文件 | 原文件名 + .test/.spec | `utils.test.ts`, `button.spec.tsx` |
| 目录 | kebab-case | `user-management/`, `shared-components/` |

### 变量与函数命名

| 类型 | 命名风格 | 示例 |
|------|---------|------|
| 变量 | camelCase | `userName`, `orderList`, `isLoading` |
| 常量 | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT`, `API_BASE_URL` |
| 函数 | camelCase | `getUserById`, `formatCurrency` |
| 类/组件 | PascalCase | `UserProfile`, `DataTable` |
| 接口/类型 | PascalCase | `UserInfo`, `ApiResponse` |
| 枚举 | PascalCase | `UserRole`, `OrderStatus` |
| 泛型参数 | 单大写字母或描述性名称 | `T`, `TData`, `TResponse` |

### 布尔值命名

使用 `is`、`has`、`can`、`should`、`will` 等前缀：

```typescript
// ✅ 推荐
const isLoading = true
const hasPermission = false
const canEdit = true
const shouldRefresh = false
const willRedirect = true

// ❌ 避免
const loading = true      // 不清楚是名词还是形容词
const edit = true         // 不清楚是动词还是布尔值
const permission = false  // 不清楚是权限对象还是布尔值
```

### 函数命名动词规范

| 动词 | 含义 | 示例 |
|------|------|------|
| `get` | 同步获取值 | `getUser()`, `getConfig()` |
| `fetch` | 异步从远程获取 | `fetchUsers()`, `fetchOrderList()` |
| `create` | 创建新实例/记录 | `createUser()`, `createOrder()` |
| `update` | 更新已有记录 | `updateProfile()`, `updateStatus()` |
| `delete` / `remove` | 删除记录 | `deleteUser()`, `removeItem()` |
| `set` | 设置值 | `setTheme()`, `setToken()` |
| `reset` | 重置为初始状态 | `resetForm()`, `resetFilters()` |
| `init` / `initialize` | 初始化 | `initApp()`, `initializeSDK()` |
| `load` | 加载数据/资源 | `loadConfig()`, `loadImage()` |
| `save` | 保存/持久化 | `saveSettings()`, `saveDraft()` |
| `submit` | 提交表单/数据 | `submitForm()`, `submitOrder()` |
| `validate` | 验证数据 | `validateEmail()`, `validateForm()` |
| `parse` | 解析数据 | `parseJSON()`, `parseDate()` |
| `format` | 格式化输出 | `formatDate()`, `formatCurrency()` |
| `convert` / `transform` | 转换格式 | `convertToCSV()`, `transformData()` |
| `check` / `is` / `has` | 布尔检查 | `isValid()`, `hasPermission()` |
| `find` | 查找单个 | `findById()`, `findFirst()` |
| `filter` | 过滤多个 | `filterByStatus()`, `filterActive()` |
| `sort` | 排序 | `sortByDate()`, `sortByName()` |
| `toggle` | 切换状态 | `toggleSidebar()`, `toggleTheme()` |
| `show` / `hide` | 显示/隐藏 | `showModal()`, `hideTooltip()` |
| `open` / `close` | 打开/关闭 | `openDialog()`, `closePanel()` |
| `enable` / `disable` | 启用/禁用 | `enableFeature()`, `disableButton()` |
| `add` / `append` | 添加到集合 | `addItem()`, `appendRow()` |
| `handle` | 处理事件（组件内部） | `handleClick()`, `handleSubmit()` |
| `on` | 事件回调（Props） | `onClick`, `onSubmit`, `onChange` |

### 事件处理函数命名

```typescript
// 组件内部事件处理：handle + 事件名
function UserForm() {
  const handleSubmit = () => { }
  const handleInputChange = () => { }
  const handleCancel = () => { }
}

// Props 回调：on + 事件名
type FormProps = {
  onSubmit: (data: FormData) => void
  onChange: (value: string) => void
  onCancel: () => void
}

// 完整示例
type DialogProps = {
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

function ConfirmDialog({ onOpenChange, onConfirm }: DialogProps) {
  const handleConfirm = () => {
    onConfirm()
    onOpenChange(false)
  }

  return <button onClick={handleConfirm}>确认</button>
}
```

### Hook 命名

```typescript
// 数据获取
function useUser(id: string) { }
function useUsers(params?: QueryParams) { }

// 状态管理
function useAuth() { }
function useTheme() { }
function useDialogState<T>() { }

// 副作用/行为
function useDebounce<T>(value: T, delay: number) { }
function useLocalStorage<T>(key: string, initialValue: T) { }
function useOnClickOutside(ref: RefObject<HTMLElement>, handler: () => void) { }

// 计算/派生
function useFilteredList<T>(list: T[], predicate: (item: T) => boolean) { }
function usePagination(total: number, pageSize: number) { }
```

---

## TypeScript 规范

### 类型定义

#### type vs interface

| 场景 | 推荐 | 示例 |
|------|------|------|
| 对象类型 | `type` | `type User = { name: string }` |
| Props 类型 | `type` | `type ButtonProps = { ... }` |
| 函数类型 | `type` | `type Handler = () => void` |
| 联合类型 | `type` | `type Status = 'active' \| 'inactive'` |
| 需要继承扩展 | `interface` | `interface Config extends BaseConfig` |
| 第三方库扩展 | `interface` | `interface Window { myGlobal: any }` |

```typescript
// ✅ 推荐：Props 使用 type
type ButtonProps = {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  children: React.ReactNode
}

// ✅ 推荐：函数类型使用 type
type ClickHandler = (event: React.MouseEvent) => void
type AsyncFunction<T> = () => Promise<T>

// ✅ 推荐：联合类型使用 type
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
type LoadingState = 'idle' | 'loading' | 'success' | 'error'

// ✅ 推荐：需要继承时使用 interface
interface BaseEntity {
  id: string
  createdAt: Date
  updatedAt: Date
}

interface User extends BaseEntity {
  name: string
  email: string
}
```

#### 类型导入

使用 `import type` 明确区分类型导入：

```typescript
// ✅ 推荐：类型导入使用 import type
import type { ReactNode, MouseEvent } from 'react'
import type { User, UserRole } from '@/types'

// ✅ 推荐：混合导入使用内联 type
import { useState, type Dispatch, type SetStateAction } from 'react'

// ❌ 避免：不区分类型和值的导入
import { User, createUser } from '@/api/user'
```

### 枚举与常量

#### 字符串联合类型（推荐）

```typescript
// ✅ 推荐：大多数场景使用联合类型
type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
type UserRole = 'admin' | 'editor' | 'viewer'
type Theme = 'light' | 'dark' | 'system'
```

#### 常量对象 + as const（需要遍历时）

```typescript
// ✅ 需要遍历或映射时使用
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const

// 从常量对象提取类型
type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

// 获取所有值
const allStatuses = Object.values(ORDER_STATUS)

// 状态显示配置
export const ORDER_STATUS_CONFIG: Record<OrderStatus, { label: string; color: string }> = {
  [ORDER_STATUS.PENDING]: { label: '待处理', color: 'yellow' },
  [ORDER_STATUS.PROCESSING]: { label: '处理中', color: 'blue' },
  [ORDER_STATUS.SHIPPED]: { label: '已发货', color: 'purple' },
  [ORDER_STATUS.DELIVERED]: { label: '已送达', color: 'green' },
  [ORDER_STATUS.CANCELLED]: { label: '已取消', color: 'gray' }
}
```

#### 数字枚举（仅在必要时）

```typescript
// ⚠️ 仅在与后端数字枚举对齐时使用
enum HttpStatus {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  Unauthorized = 401,
  Forbidden = 403,
  NotFound = 404,
  InternalServerError = 500
}
```

### 泛型使用

```typescript
// 通用 API 响应类型
type ApiResponse<T> = {
  code: number
  message: string
  data: T
}

// 分页响应类型
type PaginatedResponse<T> = {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 可选字段类型
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>

// 使用示例
type CreateUserInput = PartialBy<User, 'id' | 'createdAt'>
type UserWithEmail = RequiredBy<Partial<User>, 'email'>
```

### 类型守卫

```typescript
// 类型谓词
function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value
  )
}

// 使用示例
function processValue(value: unknown) {
  if (isString(value)) {
    console.log(value.toUpperCase()) // value 类型为 string
  }

  if (isUser(value)) {
    console.log(value.name) // value 类型为 User
  }
}
```

### 严格模式配置

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

---

## React 组件规范

### 组件定义

```typescript
// ✅ 推荐：函数组件 + 类型定义
type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  children: React.ReactNode
  onClick?: () => void
}

function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick
}: ButtonProps) {
  return (
    <button
      className={cn('btn', `btn-${variant}`, `btn-${size}`)}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? <Spinner /> : children}
    </button>
  )
}

// ✅ 需要 forwardRef 时
type InputProps = React.ComponentPropsWithoutRef<'input'> & {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="form-field">
        {label && <label>{label}</label>}
        <input ref={ref} className={cn('input', className)} {...props} />
        {error && <span className="error">{error}</span>}
      </div>
    )
  }
)

Input.displayName = 'Input'
```

### 组件组织结构

```typescript
// 单个组件文件结构
// components/user-card/user-card.tsx

// 1. 导入
import { useState } from 'react'
import type { User } from '@/types'
import { Avatar } from '@/components/ui/avatar'
import { formatDate } from '@/lib/utils'

// 2. 类型定义
type UserCardProps = {
  user: User
  onEdit?: (user: User) => void
  onDelete?: (id: string) => void
}

// 3. 常量（如有）
const DEFAULT_AVATAR = '/images/default-avatar.png'

// 4. 组件定义
export function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  // 4.1 Hooks
  const [isExpanded, setIsExpanded] = useState(false)

  // 4.2 派生状态
  const displayName = user.nickname || user.name

  // 4.3 事件处理
  const handleEdit = () => {
    onEdit?.(user)
  }

  const handleDelete = () => {
    onDelete?.(user.id)
  }

  // 4.4 渲染
  return (
    <div className="user-card">
      <Avatar src={user.avatar || DEFAULT_AVATAR} alt={displayName} />
      <div className="user-info">
        <h3>{displayName}</h3>
        <p>{user.email}</p>
        <span>{formatDate(user.createdAt)}</span>
      </div>
      <div className="actions">
        <button onClick={handleEdit}>编辑</button>
        <button onClick={handleDelete}>删除</button>
      </div>
    </div>
  )
}
```

### Props 设计原则

```typescript
// ✅ 使用具名 props 而非布尔 props
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'danger'  // ✅ 而非 primary?: boolean
  size: 'sm' | 'md' | 'lg'                     // ✅ 而非 large?: boolean
}

// ✅ 传递对象而非多个相关 props
type UserCardProps = {
  user: User  // ✅ 而非 name, email, avatar 分开传
}

// ✅ 回调函数提供必要的参数
type ListProps<T> = {
  items: T[]
  onItemClick: (item: T, index: number) => void  // ✅ 提供 item 和 index
  renderItem: (item: T, index: number) => React.ReactNode
}

// ✅ 使用 children 而非 render props（简单场景）
type CardProps = {
  title: string
  children: React.ReactNode  // ✅
}

// ✅ 复杂渲染使用 render props
type TableProps<T> = {
  data: T[]
  renderRow: (item: T) => React.ReactNode
  renderEmpty?: () => React.ReactNode
}
```

### 条件渲染

```typescript
// ✅ 简单条件：&&
{isLoading && <Spinner />}
{error && <ErrorMessage message={error} />}

// ✅ 二选一：三元
{isLoggedIn ? <UserMenu /> : <LoginButton />}

// ✅ 多条件：提前返回或变量
function Content({ status }: { status: Status }) {
  if (status === 'loading') return <Spinner />
  if (status === 'error') return <ErrorMessage />
  if (status === 'empty') return <EmptyState />
  return <DataView />
}

// ✅ 复杂条件：提取为对象映射
const STATUS_COMPONENTS: Record<Status, React.ComponentType> = {
  loading: Spinner,
  error: ErrorMessage,
  empty: EmptyState,
  success: DataView
}

function Content({ status }: { status: Status }) {
  const Component = STATUS_COMPONENTS[status]
  return <Component />
}
```

### 列表渲染

```typescript
// ✅ 使用唯一且稳定的 key
{users.map((user) => (
  <UserCard key={user.id} user={user} />
))}

// ❌ 避免使用 index 作为 key（列表会变化时）
{users.map((user, index) => (
  <UserCard key={index} user={user} />  // 排序、删除时会出问题
))}

// ✅ 空列表处理
{users.length > 0 ? (
  users.map((user) => <UserCard key={user.id} user={user} />)
) : (
  <EmptyState message="暂无用户" />
)}

// ✅ 使用 Fragment 包裹多个元素
{items.map((item) => (
  <Fragment key={item.id}>
    <ItemHeader item={item} />
    <ItemContent item={item} />
    <Divider />
  </Fragment>
))}
```

### 复合组件模式

```typescript
// 定义复合组件
type CardContextValue = {
  variant: 'default' | 'outlined'
}

const CardContext = createContext<CardContextValue | null>(null)

function useCardContext() {
  const context = useContext(CardContext)
  if (!context) {
    throw new Error('Card components must be used within a Card')
  }
  return context
}

function CardRoot({ variant = 'default', children }: CardRootProps) {
  return (
    <CardContext.Provider value={{ variant }}>
      <div className={cn('card', `card-${variant}`)}>{children}</div>
    </CardContext.Provider>
  )
}

function CardHeader({ children }: { children: React.ReactNode }) {
  const { variant } = useCardContext()
  return <div className={cn('card-header', `card-header-${variant}`)}>{children}</div>
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="card-body">{children}</div>
}

function CardFooter({ children }: { children: React.ReactNode }) {
  return <div className="card-footer">{children}</div>
}

// 导出复合组件
export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter
}

// 使用
<Card.Root variant="outlined">
  <Card.Header>标题</Card.Header>
  <Card.Body>内容</Card.Body>
  <Card.Footer>操作</Card.Footer>
</Card.Root>
```

---

## 状态管理规范

### 状态分类

| 类型 | 存储位置 | 示例 |
|------|---------|------|
| UI 状态 | useState / useReducer | 模态框开关、表单输入、选中项 |
| 服务端状态 | TanStack Query / SWR | API 数据、缓存 |
| 全局客户端状态 | Zustand / Jotai | 用户信息、主题、权限 |
| URL 状态 | 路由参数 | 分页、筛选、排序 |
| 持久化状态 | localStorage / cookie | token、用户偏好 |

### 局部状态

```typescript
// ✅ 简单状态：useState
const [isOpen, setIsOpen] = useState(false)
const [count, setCount] = useState(0)

// ✅ 复杂状态：useReducer
type State = {
  items: Item[]
  selectedIds: Set<string>
  isLoading: boolean
}

type Action =
  | { type: 'SELECT_ITEM'; id: string }
  | { type: 'DESELECT_ITEM'; id: string }
  | { type: 'SELECT_ALL' }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SET_LOADING'; isLoading: boolean }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SELECT_ITEM':
      return {
        ...state,
        selectedIds: new Set([...state.selectedIds, action.id])
      }
    // ... 其他 cases
  }
}

const [state, dispatch] = useReducer(reducer, initialState)
```

### 派生状态

```typescript
// ❌ 避免：冗余状态
const [items, setItems] = useState<Item[]>([])
const [filteredItems, setFilteredItems] = useState<Item[]>([])  // 冗余
const [itemCount, setItemCount] = useState(0)  // 冗余

useEffect(() => {
  setFilteredItems(items.filter(/* ... */))
  setItemCount(items.length)
}, [items])

// ✅ 推荐：计算派生值
const [items, setItems] = useState<Item[]>([])
const [filter, setFilter] = useState('')

const filteredItems = useMemo(
  () => items.filter((item) => item.name.includes(filter)),
  [items, filter]
)
const itemCount = items.length  // 简单计算不需要 useMemo
```

### 全局状态（Zustand 示例）

```typescript
// stores/auth-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = {
  id: string
  name: string
  email: string
  role: string
}

type AuthState = {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

type AuthActions = {
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setUser: (user) =>
        set({ user, isAuthenticated: !!user }),

      setToken: (token) =>
        set({ token }),

      logout: () =>
        set({ user: null, token: null, isAuthenticated: false })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token })  // 只持久化 token
    }
  )
)

// 使用
const { user, isAuthenticated, logout } = useAuthStore()
```

### 服务端状态（TanStack Query 示例）

```typescript
// hooks/use-users.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userApi } from '@/api/user'

// Query Key 工厂
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: UserFilters) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const
}

// 查询 Hook
export function useUsers(filters?: UserFilters) {
  return useQuery({
    queryKey: userKeys.list(filters ?? {}),
    queryFn: () => userApi.getList(filters)
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id  // id 存在时才请求
  })
}

// 变更 Hook
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: userApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    }
  })
}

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

export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: userApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    }
  })
}
```

---

## 样式规范

### CSS 方案选择

| 方案 | 适用场景 | 优点 | 缺点 |
|------|---------|------|------|
| TailwindCSS | 中小型项目、快速开发 | 开发快、体积小、一致性好 | 类名长、学习曲线 |
| CSS Modules | 需要样式隔离 | 局部作用域、标准 CSS | 配置繁琐 |
| CSS-in-JS | 动态样式、主题化 | 动态能力强 | 运行时开销 |
| 原子 CSS + 组件库 | 企业项目 | 规范统一 | 定制性受限 |

### TailwindCSS 规范

```tsx
// ✅ 使用 cn 工具函数合并类名
import { cn } from '@/lib/utils'

function Button({ variant, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        // 基础样式
        'inline-flex items-center justify-center rounded-md font-medium',
        'transition-colors focus-visible:outline-none focus-visible:ring-2',
        // 变体样式
        {
          'bg-primary text-white hover:bg-primary/90': variant === 'primary',
          'bg-secondary text-secondary-foreground hover:bg-secondary/80': variant === 'secondary',
          'border border-input bg-background hover:bg-accent': variant === 'outline'
        },
        // 允许外部覆盖
        className
      )}
      {...props}
    />
  )
}

// ✅ 响应式设计：移动优先
<div className="
  flex flex-col gap-4
  md:flex-row md:gap-6
  lg:gap-8
">

// ✅ 状态样式
<button className="
  bg-blue-500 text-white
  hover:bg-blue-600
  focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed
  active:scale-95
">

// ✅ 暗色模式
<div className="
  bg-white text-gray-900
  dark:bg-gray-900 dark:text-white
">
```

### CSS 变量与主题

```css
/* globals.css */
:root {
  /* 颜色 */
  --color-primary: 220 90% 56%;
  --color-secondary: 220 14% 96%;
  --color-destructive: 0 84% 60%;

  /* 背景 */
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;

  /* 边框 */
  --border: 214 32% 91%;
  --ring: 221 83% 53%;

  /* 圆角 */
  --radius: 0.5rem;
}

.dark {
  --background: 222 47% 11%;
  --foreground: 210 40% 98%;
  --border: 217 33% 17%;
}
```

### 样式组织

```
styles/
├── globals.css       # 全局样式、CSS 变量
├── reset.css         # 样式重置
├── typography.css    # 排版相关
└── animations.css    # 动画定义
```

---

## API 与数据处理

### API 层组织

```
lib/
└── api/
    ├── client.ts      # axios 实例配置
    ├── types.ts       # 通用 API 类型
    ├── user.ts        # 用户相关 API
    ├── order.ts       # 订单相关 API
    └── index.ts       # 统一导出
```

### Axios 实例配置

```typescript
// lib/api/client.ts
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/stores/auth-store'

// 创建实例
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status
    const message = error.response?.data?.message || '请求失败'

    // 统一错误处理
    switch (status) {
      case 401:
        useAuthStore.getState().logout()
        window.location.href = '/login'
        break
      case 403:
        console.error('没有权限访问')
        break
      case 500:
        console.error('服务器错误')
        break
    }

    return Promise.reject(new Error(message))
  }
)
```

### API 函数定义

```typescript
// lib/api/user.ts
import { apiClient } from './client'
import type { User, CreateUserInput, UpdateUserInput, UserListParams } from '@/types'

export const userApi = {
  // 获取用户列表
  getList: (params?: UserListParams) =>
    apiClient.get<PaginatedResponse<User>>('/users', { params }),

  // 获取单个用户
  getById: (id: string) =>
    apiClient.get<User>(`/users/${id}`),

  // 创建用户
  create: (data: CreateUserInput) =>
    apiClient.post<User>('/users', data),

  // 更新用户
  update: (id: string, data: UpdateUserInput) =>
    apiClient.patch<User>(`/users/${id}`, data),

  // 删除用户
  delete: (id: string) =>
    apiClient.delete<void>(`/users/${id}`),

  // 批量删除
  batchDelete: (ids: string[]) =>
    apiClient.post<void>('/users/batch-delete', { ids })
}
```

### 数据验证（Zod）

```typescript
// schemas/user.ts
import { z } from 'zod'

// 基础字段
const emailSchema = z.string().email('请输入有效的邮箱地址')
const passwordSchema = z
  .string()
  .min(8, '密码至少 8 个字符')
  .regex(/[A-Z]/, '密码需要包含大写字母')
  .regex(/[0-9]/, '密码需要包含数字')

const phoneSchema = z
  .string()
  .regex(/^1[3-9]\d{9}$/, '请输入有效的手机号')

// 用户 Schema
export const userSchema = z.object({
  id: z.string(),
  name: z.string().min(2, '姓名至少 2 个字符').max(50, '姓名最多 50 个字符'),
  email: emailSchema,
  phone: phoneSchema.optional(),
  role: z.enum(['admin', 'editor', 'viewer']),
  status: z.enum(['active', 'inactive']),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

// 创建用户 Schema
export const createUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).extend({
  password: passwordSchema,
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: '两次密码输入不一致',
  path: ['confirmPassword']
})

// 更新用户 Schema
export const updateUserSchema = userSchema.partial().omit({
  id: true,
  createdAt: true,
  updatedAt: true
})

// 类型推断
export type User = z.infer<typeof userSchema>
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
```

### 表单处理

```typescript
// components/user-form.tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createUserSchema, type CreateUserInput } from '@/schemas/user'

type UserFormProps = {
  onSubmit: (data: CreateUserInput) => void
  isLoading?: boolean
}

export function UserForm({ onSubmit, isLoading }: UserFormProps) {
  const form = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'viewer',
      status: 'active',
      password: '',
      confirmPassword: ''
    }
  })

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="space-y-4">
        <div>
          <label htmlFor="name">姓名</label>
          <input
            id="name"
            {...form.register('name')}
            className={cn(form.formState.errors.name && 'border-red-500')}
          />
          {form.formState.errors.name && (
            <p className="text-red-500 text-sm">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        {/* 其他字段... */}

        <button type="submit" disabled={isLoading}>
          {isLoading ? '提交中...' : '提交'}
        </button>
      </div>
    </form>
  )
}
```

---

## 错误处理规范

### 错误边界

```typescript
// components/error-boundary.tsx
import { Component, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
}

type State = {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    this.props.onError?.(error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="error-fallback">
          <h2>出错了</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            重试
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
```

### 异步错误处理

```typescript
// 统一错误处理函数
export function handleApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'string') {
    return error
  }

  return '发生未知错误'
}

// 在组件中使用
function UserList() {
  const { data, error, isLoading } = useUsers()

  if (isLoading) return <Spinner />

  if (error) {
    return (
      <ErrorMessage
        message={handleApiError(error)}
        onRetry={() => refetch()}
      />
    )
  }

  return <UserTable data={data} />
}

// 表单提交错误处理
async function handleSubmit(data: FormData) {
  try {
    await createUser(data)
    toast.success('创建成功')
    onSuccess()
  } catch (error) {
    toast.error(handleApiError(error))
  }
}
```

### 空状态处理

```typescript
// 统一空状态组件
type EmptyStateProps = {
  title?: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

function EmptyState({
  title = '暂无数据',
  description,
  action
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <EmptyIcon className="h-12 w-12 text-gray-400" />
      <h3 className="mt-4 text-lg font-medium">{title}</h3>
      {description && (
        <p className="mt-2 text-gray-500">{description}</p>
      )}
      {action && (
        <button onClick={action.onClick} className="mt-4">
          {action.label}
        </button>
      )}
    </div>
  )
}

// 使用
{users.length === 0 ? (
  <EmptyState
    title="暂无用户"
    description="点击下方按钮添加第一个用户"
    action={{ label: '添加用户', onClick: handleAddUser }}
  />
) : (
  <UserList users={users} />
)}
```

---

## 性能优化规范

### 组件优化

```typescript
// ✅ 使用 memo 避免不必要的重渲染
const ExpensiveList = memo(function ExpensiveList({ items }: Props) {
  return items.map((item) => <ExpensiveItem key={item.id} item={item} />)
})

// ✅ 使用 useMemo 缓存计算结果
const sortedItems = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)

// ✅ 使用 useCallback 缓存回调函数
const handleClick = useCallback((id: string) => {
  setSelectedId(id)
}, [])

// ❌ 避免：在渲染中创建新对象/数组
<Component style={{ color: 'red' }} />  // 每次渲染都创建新对象
<Component items={items.filter(/* ... */)} />  // 每次渲染都创建新数组
```

### 代码分割

```typescript
// ✅ 路由级代码分割（使用路由库的懒加载功能）
// TanStack Router / React Router 自动处理

// ✅ 组件级懒加载
const HeavyChart = lazy(() => import('./HeavyChart'))

function Dashboard() {
  return (
    <Suspense fallback={<ChartSkeleton />}>
      <HeavyChart />
    </Suspense>
  )
}

// ✅ 条件懒加载
const AdminPanel = lazy(() => import('./AdminPanel'))

function App() {
  const { user } = useAuth()

  return (
    <div>
      {user?.role === 'admin' && (
        <Suspense fallback={<Spinner />}>
          <AdminPanel />
        </Suspense>
      )}
    </div>
  )
}
```

### 列表优化

```typescript
// ✅ 虚拟列表（大数据量）
import { useVirtualizer } from '@tanstack/react-virtual'

function VirtualList({ items }: { items: Item[] }) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50
  })

  return (
    <div ref={parentRef} style={{ height: 400, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            style={{
              height: virtualItem.size,
              transform: `translateY(${virtualItem.start}px)`
            }}
          >
            <ItemRow item={items[virtualItem.index]} />
          </div>
        ))}
      </div>
    </div>
  )
}
```

### 图片优化

```typescript
// ✅ 懒加载图片
<img
  src={imageSrc}
  alt={alt}
  loading="lazy"
  decoding="async"
/>

// ✅ 响应式图片
<picture>
  <source media="(min-width: 1024px)" srcSet={largeImage} />
  <source media="(min-width: 768px)" srcSet={mediumImage} />
  <img src={smallImage} alt={alt} />
</picture>

// ✅ 使用 next/image 或类似优化组件
import Image from 'next/image'

<Image
  src={imageSrc}
  alt={alt}
  width={300}
  height={200}
  placeholder="blur"
  blurDataURL={blurDataUrl}
/>
```

---

## 测试规范

### 测试文件组织

```
src/
├── components/
│   └── button/
│       ├── button.tsx
│       └── button.test.tsx    # 组件测试
├── hooks/
│   └── use-auth/
│       ├── use-auth.ts
│       └── use-auth.test.ts   # Hook 测试
├── lib/
│   └── utils/
│       ├── format.ts
│       └── format.test.ts     # 工具函数测试
└── test/
    ├── setup.ts               # 测试配置
    └── test-utils.tsx         # 测试工具函数
```

### 测试工具配置

```typescript
// test/test-utils.tsx
import { render, type RenderOptions } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// 创建测试用的 QueryClient
function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0
      }
    }
  })
}

// 自定义 render 函数
function customRender(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  const queryClient = createTestQueryClient()

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    )
  }

  return render(ui, { wrapper: Wrapper, ...options })
}

export * from '@testing-library/react'
export { customRender as render }
```

### 组件测试

```typescript
// components/button/button.test.tsx
import { render, screen, fireEvent } from '@/test/test-utils'
import { Button } from './button'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('handles click events', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when loading', () => {
    render(<Button loading>Click me</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('applies variant styles', () => {
    render(<Button variant="primary">Primary</Button>)
    expect(screen.getByRole('button')).toHaveClass('btn-primary')
  })
})
```

### Hook 测试

```typescript
// hooks/use-counter/use-counter.test.ts
import { renderHook, act } from '@testing-library/react'
import { useCounter } from './use-counter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())
    expect(result.current.count).toBe(0)
  })

  it('initializes with provided value', () => {
    const { result } = renderHook(() => useCounter(10))
    expect(result.current.count).toBe(10)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })

  it('decrements count', () => {
    const { result } = renderHook(() => useCounter(5))

    act(() => {
      result.current.decrement()
    })

    expect(result.current.count).toBe(4)
  })
})
```

### 工具函数测试

```typescript
// lib/utils/format.test.ts
import { formatDate, formatCurrency, formatFileSize } from './format'

describe('formatDate', () => {
  it('formats date with default format', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date)).toBe('2024-01-15')
  })

  it('formats date with custom format', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date, 'YYYY年MM月DD日')).toBe('2024年01月15日')
  })

  it('handles invalid date', () => {
    expect(formatDate(new Date('invalid'))).toBe('-')
  })
})

describe('formatCurrency', () => {
  it('formats number as CNY', () => {
    expect(formatCurrency(1234.56)).toBe('¥1,234.56')
  })

  it('formats number as USD', () => {
    expect(formatCurrency(1234.56, 'USD')).toBe('$1,234.56')
  })
})

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(500)).toBe('500 B')
  })

  it('formats kilobytes', () => {
    expect(formatFileSize(1024)).toBe('1 KB')
  })

  it('formats megabytes', () => {
    expect(formatFileSize(1024 * 1024)).toBe('1 MB')
  })
})
```

---

## Git 规范

### 分支命名

| 类型 | 格式 | 示例 |
|------|------|------|
| 功能分支 | `feature/功能描述` | `feature/user-management` |
| 修复分支 | `fix/问题描述` | `fix/login-redirect` |
| 热修复 | `hotfix/问题描述` | `hotfix/security-patch` |
| 发布分支 | `release/版本号` | `release/1.2.0` |
| 重构分支 | `refactor/描述` | `refactor/api-layer` |

### Commit 规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<type>(<scope>): <subject>

<body>

<footer>
```

#### Type 类型

| 类型 | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | `feat(auth): add OAuth login` |
| `fix` | Bug 修复 | `fix(form): resolve validation issue` |
| `docs` | 文档变更 | `docs: update API documentation` |
| `style` | 代码格式（不影响功能） | `style: format with prettier` |
| `refactor` | 重构（非功能/修复） | `refactor(api): simplify error handling` |
| `perf` | 性能优化 | `perf: lazy load images` |
| `test` | 测试相关 | `test: add unit tests for utils` |
| `build` | 构建系统/外部依赖 | `build: upgrade vite to v5` |
| `ci` | CI 配置 | `ci: add GitHub Actions workflow` |
| `chore` | 其他杂项 | `chore: update dependencies` |
| `revert` | 回滚提交 | `revert: revert commit abc123` |

#### 示例

```bash
# 简单提交
git commit -m "feat(user): add user profile page"

# 带详细说明
git commit -m "fix(auth): resolve token refresh issue

Token was not being refreshed when expired during active session.
Added automatic token refresh 5 minutes before expiration.

Closes #123"
```

### Git Hooks 配置

```json
// package.json
{
  "scripts": {
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{css,json,md}": "prettier --write"
  }
}
```

```bash
# .husky/pre-commit
pnpm exec lint-staged

# .husky/commit-msg
pnpm exec commitlint --edit $1
```

```javascript
// commitlint.config.js
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert']
    ],
    'subject-case': [0],
    'subject-max-length': [2, 'always', 100]
  }
}
```

---

## 工程化配置

### 项目结构

```
project/
├── public/                 # 静态资源
│   ├── images/
│   └── locales/           # i18n 翻译文件
├── src/
│   ├── api/               # API 请求层
│   ├── assets/            # 需要打包的资源
│   ├── components/        # 组件
│   │   ├── ui/           # 基础 UI 组件
│   │   └── layout/       # 布局组件
│   ├── config/            # 配置文件
│   ├── context/           # React Context
│   ├── features/          # 功能模块
│   ├── hooks/             # 自定义 Hooks
│   ├── lib/               # 工具库
│   ├── routes/            # 路由配置
│   ├── schemas/           # Zod schemas
│   ├── stores/            # 状态管理
│   ├── styles/            # 全局样式
│   ├── test/              # 测试配置
│   ├── types/             # 类型定义
│   └── main.tsx           # 入口文件
├── .env.example           # 环境变量示例
├── .eslintrc.js           # ESLint 配置
├── .prettierrc            # Prettier 配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── package.json
```

### ESLint 配置

```javascript
// eslint.config.js
import js from '@eslint/js'
import typescript from '@typescript-eslint/eslint-plugin'
import typescriptParser from '@typescript-eslint/parser'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import jsxA11y from 'eslint-plugin-jsx-a11y'

export default [
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaFeatures: { jsx: true }
      }
    },
    plugins: {
      '@typescript-eslint': typescript,
      'react': react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y
    },
    rules: {
      // TypeScript
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_'
      }],
      '@typescript-eslint/consistent-type-imports': ['error', {
        prefer: 'type-imports',
        fixStyle: 'inline-type-imports'
      }],
      '@typescript-eslint/no-explicit-any': 'warn',

      // React
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/self-closing-comp': 'error',
      'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
      'react/jsx-boolean-value': ['error', 'never'],

      // React Hooks
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // General
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-var': 'error',
      'eqeqeq': ['error', 'always', { null: 'ignore' }]
    }
  }
]
```

### Prettier 配置

```json
// .prettierrc
{
  "semi": false,
  "singleQuote": true,
  "jsxSingleQuote": true,
  "tabWidth": 2,
  "printWidth": 100,
  "trailingComma": "none",
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["@trivago/prettier-plugin-sort-imports"],
  "importOrder": [
    "^react$",
    "^react-dom$",
    "<THIRD_PARTY_MODULES>",
    "^@/(.*)$",
    "^[./]"
  ],
  "importOrderSeparation": true
}
```

### TypeScript 配置

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",

    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },

    "skipLibCheck": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### 环境变量

```bash
# .env.example
VITE_API_BASE_URL=https://api.example.com
VITE_APP_TITLE=My App
VITE_ENABLE_MOCK=false
```

```typescript
// env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_ENABLE_MOCK: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

---

## 安全规范

### XSS 防护

```typescript
// ❌ 危险：直接渲染 HTML
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ 安全：使用文本内容
<div>{userInput}</div>

// ✅ 如果必须渲染 HTML，使用 DOMPurify
import DOMPurify from 'dompurify'

function SafeHtml({ html }: { html: string }) {
  const sanitized = DOMPurify.sanitize(html)
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />
}
```

### 敏感信息处理

```typescript
// ❌ 避免：在代码中硬编码敏感信息
const API_KEY = 'sk-1234567890'

// ✅ 使用环境变量
const API_KEY = import.meta.env.VITE_API_KEY

// ❌ 避免：在 URL 中传递敏感信息
window.location.href = `/api?token=${token}`

// ✅ 使用请求头
axios.get('/api', {
  headers: { Authorization: `Bearer ${token}` }
})

// ❌ 避免：在 localStorage 存储敏感信息
localStorage.setItem('password', password)

// ✅ 敏感信息使用 httpOnly cookie（由后端设置）
```

### 输入验证

```typescript
// ✅ 前端验证（用户体验）+ 后端验证（安全保障）
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100)
})

// ✅ 限制文件上传
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function validateFile(file: File): boolean {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('文件大小超过限制')
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('不支持的文件类型')
  }
  return true
}
```

### 依赖安全

```bash
# 定期检查依赖漏洞
pnpm audit

# 自动修复
pnpm audit --fix

# 使用 renovate 或 dependabot 自动更新依赖
```

---

## 文档规范

### 代码注释

```typescript
// ✅ 函数注释：说明用途、参数、返回值
/**
 * 格式化日期为指定格式的字符串
 * @param date - 要格式化的日期
 * @param format - 日期格式，默认 'YYYY-MM-DD'
 * @returns 格式化后的日期字符串，无效日期返回 '-'
 *
 * @example
 * formatDate(new Date('2024-01-15')) // '2024-01-15'
 * formatDate(new Date('2024-01-15'), 'YYYY年MM月DD日') // '2024年01月15日'
 */
function formatDate(date: Date, format = 'YYYY-MM-DD'): string {
  // ...
}

// ✅ 复杂逻辑注释：解释为什么而不是做什么
function calculateDiscount(price: number, userLevel: number): number {
  // 会员等级 3 及以上享受额外 5% 折扣
  // 这是 2024 年 Q1 营销活动的特殊规则
  const extraDiscount = userLevel >= 3 ? 0.05 : 0
  return price * (1 - BASE_DISCOUNT - extraDiscount)
}

// ✅ TODO 注释：包含负责人和日期
// TODO(张三 2024-01-15): 添加缓存机制提升性能

// ✅ FIXME 注释：标记已知问题
// FIXME: Safari 下日期选择器显示异常
```

### README 模板

```markdown
# 项目名称

简短的项目描述。

## 技术栈

- React 18
- TypeScript 5
- Vite 5
- TailwindCSS 3
- TanStack Query

## 快速开始

### 环境要求

- Node.js >= 18
- pnpm >= 8

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm dev
```

### 构建

```bash
pnpm build
```

## 项目结构

```
src/
├── components/    # 组件
├── features/      # 功能模块
├── hooks/         # 自定义 Hooks
├── lib/           # 工具库
└── ...
```

## 开发规范

参见 [前端开发规范](./docs/frontend-guidelines.md)

## 环境变量

参见 [.env.example](./.env.example)
```

### 组件文档

```typescript
// components/button/README.md 或组件内注释

/**
 * Button 组件
 *
 * 基础按钮组件，支持多种变体和尺寸。
 *
 * @example
 * // 基础用法
 * <Button>点击</Button>
 *
 * // 变体
 * <Button variant="primary">主要按钮</Button>
 * <Button variant="secondary">次要按钮</Button>
 * <Button variant="ghost">幽灵按钮</Button>
 *
 * // 尺寸
 * <Button size="sm">小按钮</Button>
 * <Button size="md">中按钮</Button>
 * <Button size="lg">大按钮</Button>
 *
 * // 加载状态
 * <Button loading>加载中</Button>
 *
 * // 禁用状态
 * <Button disabled>禁用</Button>
 */
```
