# 状态管理规范

本文档定义了项目的状态管理规范，涵盖 Zustand、TanStack Query 和 React Context 的使用场景和最佳实践。

## 目录

- [状态分层原则](#状态分层原则)
- [Zustand 使用规范](#zustand-使用规范)
- [TanStack Query 使用规范](#tanstack-query-使用规范)
- [React Context 使用规范](#react-context-使用规范)
- [状态选择指南](#状态选择指南)
- [最佳实践](#最佳实践)

---

## 状态分层原则

项目采用分层状态管理策略：

| 层级 | 工具 | 用途 | 示例 |
|------|------|------|------|
| 服务端状态 | TanStack Query | API 数据缓存和同步 | 用户列表、任务数据 |
| 全局客户端状态 | Zustand | 跨组件共享的客户端状态 | 认证信息、用户偏好 |
| 模块级状态 | React Context | 功能模块内共享状态 | 对话框状态、表格选中行 |
| 组件级状态 | useState/useReducer | 单个组件内部状态 | 表单输入、展开/折叠 |

### 状态选择流程

```
状态需要持久化到服务器？
├── 是 → TanStack Query
└── 否 → 状态需要跨页面共享？
    ├── 是 → Zustand
    └── 否 → 状态需要在多个组件间共享？
        ├── 是 → React Context
        └── 否 → useState/useReducer
```

---

## Zustand 使用规范

### 基础 Store 结构

```typescript
// src/stores/auth-store.ts
import { create } from 'zustand'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

const ACCESS_TOKEN = 'thisisjustarandomstring'

interface AuthUser {
  accountNo: string
  email: string
  role: string[]
  exp: number
}

interface AuthState {
  auth: {
    user: AuthUser | null
    setUser: (user: AuthUser | null) => void
    accessToken: string
    setAccessToken: (accessToken: string) => void
    resetAccessToken: () => void
    reset: () => void
  }
}

export const useAuthStore = create<AuthState>()((set) => {
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''

  return {
    auth: {
      user: null,
      setUser: (user) =>
        set((state) => ({ ...state, auth: { ...state.auth, user } })),
      accessToken: initToken,
      setAccessToken: (accessToken) =>
        set((state) => {
          setCookie(ACCESS_TOKEN, JSON.stringify(accessToken))
          return { ...state, auth: { ...state.auth, accessToken } }
        }),
      resetAccessToken: () =>
        set((state) => {
          removeCookie(ACCESS_TOKEN)
          return { ...state, auth: { ...state.auth, accessToken: '' } }
        }),
      reset: () =>
        set((state) => {
          removeCookie(ACCESS_TOKEN)
          return {
            ...state,
            auth: { ...state.auth, user: null, accessToken: '' }
          }
        })
    }
  }
})
```

### Store 命名规范

| 类型 | 命名规则 | 示例 |
|------|---------|------|
| 文件名 | kebab-case | `auth-store.ts` |
| Store Hook | use + 功能 + Store | `useAuthStore` |
| 状态类型 | 功能 + State | `AuthState` |

### 状态分组

使用嵌套对象组织相关状态：

```typescript
interface AppState {
  // 认证相关状态分组
  auth: {
    user: User | null
    token: string
    setUser: (user: User | null) => void
    setToken: (token: string) => void
  }
  // UI 相关状态分组
  ui: {
    sidebarOpen: boolean
    toggleSidebar: () => void
  }
}
```

### 使用 Store

```typescript
import { useAuthStore } from '@/stores/auth-store'

function UserProfile() {
  // 选择性订阅，避免不必要的重渲染
  const user = useAuthStore((state) => state.auth.user)
  const setUser = useAuthStore((state) => state.auth.setUser)

  // 或者解构多个值
  const { user, setUser } = useAuthStore((state) => state.auth)

  return <div>{user?.email}</div>
}
```

### 在组件外使用 Store

```typescript
import { useAuthStore } from '@/stores/auth-store'

// 直接获取状态
const token = useAuthStore.getState().auth.accessToken

// 更新状态
useAuthStore.getState().auth.setAccessToken('new-token')

// 订阅变化
const unsubscribe = useAuthStore.subscribe((state) => {
  console.log('State changed:', state)
})
```

### 持久化状态

使用 Cookie 或 LocalStorage 持久化：

```typescript
export const useAuthStore = create<AuthState>()((set) => {
  // 从 Cookie 初始化
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''

  return {
    auth: {
      accessToken: initToken,
      setAccessToken: (accessToken) =>
        set((state) => {
          // 同步到 Cookie
          setCookie(ACCESS_TOKEN, JSON.stringify(accessToken))
          return { ...state, auth: { ...state.auth, accessToken } }
        })
    }
  }
})
```

---

## TanStack Query 使用规范

### 基础查询

```typescript
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

interface User {
  id: string
  name: string
  email: string
}

// 定义查询函数
const fetchUsers = async (): Promise<User[]> => {
  const { data } = await axios.get('/api/users')
  return data
}

// 使用查询
function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}
```

### Query Key 规范

```typescript
// ✅ 推荐：使用数组结构
queryKey: ['users']
queryKey: ['users', userId]
queryKey: ['users', { status, page }]
queryKey: ['tasks', taskId, 'comments']

// ✅ 推荐：使用工厂函数
const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Filters) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const
}

// 使用
useQuery({
  queryKey: userKeys.detail(userId),
  queryFn: () => fetchUser(userId)
})
```

### Query Options 工厂

```typescript
// src/features/users/api/users.ts
import { queryOptions } from '@tanstack/react-query'
import axios from 'axios'

export const usersQueryOptions = queryOptions({
  queryKey: ['users'],
  queryFn: async () => {
    const { data } = await axios.get<User[]>('/api/users')
    return data
  },
  staleTime: 5 * 60 * 1000 // 5 分钟
})

export const userQueryOptions = (userId: string) =>
  queryOptions({
    queryKey: ['users', userId],
    queryFn: async () => {
      const { data } = await axios.get<User>(`/api/users/${userId}`)
      return data
    }
  })
```

### Mutations

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

function CreateUserForm() {
  const queryClient = useQueryClient()

  const createUser = useMutation({
    mutationFn: async (newUser: CreateUserInput) => {
      const { data } = await axios.post('/api/users', newUser)
      return data
    },
    onSuccess: () => {
      // 使相关查询失效
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User created successfully')
    },
    onError: (error) => {
      toast.error(error.message)
    }
  })

  const handleSubmit = (data: CreateUserInput) => {
    createUser.mutate(data)
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* 表单内容 */}
      <button type='submit' disabled={createUser.isPending}>
        {createUser.isPending ? 'Creating...' : 'Create User'}
      </button>
    </form>
  )
}
```

### 乐观更新

```typescript
const updateUser = useMutation({
  mutationFn: async (updatedUser: User) => {
    const { data } = await axios.put(`/api/users/${updatedUser.id}`, updatedUser)
    return data
  },
  onMutate: async (newUser) => {
    // 取消正在进行的查询
    await queryClient.cancelQueries({ queryKey: ['users', newUser.id] })

    // 保存之前的值
    const previousUser = queryClient.getQueryData(['users', newUser.id])

    // 乐观更新
    queryClient.setQueryData(['users', newUser.id], newUser)

    return { previousUser }
  },
  onError: (err, newUser, context) => {
    // 回滚
    queryClient.setQueryData(['users', newUser.id], context?.previousUser)
  },
  onSettled: (data, error, variables) => {
    // 重新获取
    queryClient.invalidateQueries({ queryKey: ['users', variables.id] })
  }
})
```

### 路由预加载

```typescript
// src/routes/_authenticated/users/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { usersQueryOptions } from '@/features/users/api/users'

export const Route = createFileRoute('/_authenticated/users/')({
  loader: async ({ context }) => {
    // 预加载数据
    await context.queryClient.ensureQueryData(usersQueryOptions)
  },
  component: UsersPage
})
```

---

## React Context 使用规范

### 模块级 Context

用于功能模块内的状态共享：

```typescript
// src/features/tasks/components/tasks-provider.tsx
import React, { useState, createContext, useContext } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type Task } from '../data/schema'

type TasksDialogType = 'create' | 'update' | 'delete' | 'import'

type TasksContextType = {
  open: TasksDialogType | null
  setOpen: (str: TasksDialogType | null) => void
  currentRow: Task | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Task | null>>
}

const TasksContext = createContext<TasksContextType | null>(null)

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<TasksDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Task | null>(null)

  return (
    <TasksContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </TasksContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTasks = () => {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error('useTasks has to be used within <TasksContext>')
  }
  return context
}
```

### 全局 Context

用于应用级配置和主题：

```typescript
// src/context/theme-provider.tsx
import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

type Theme = 'dark' | 'light' | 'system'
type ResolvedTheme = Exclude<Theme, 'system'>

const DEFAULT_THEME = 'system'
const THEME_COOKIE_NAME = 'vite-ui-theme'
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  defaultTheme: Theme
  resolvedTheme: ResolvedTheme
  theme: Theme
  setTheme: (theme: Theme, event?: React.MouseEvent) => void
  resetTheme: () => void
}

const initialState: ThemeProviderState = {
  defaultTheme: DEFAULT_THEME,
  resolvedTheme: 'light',
  theme: DEFAULT_THEME,
  setTheme: () => null,
  resetTheme: () => null
}

const ThemeContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_COOKIE_NAME
}: ThemeProviderProps) {
  const [theme, _setTheme] = useState<Theme>(
    () => (getCookie(storageKey) as Theme) || defaultTheme
  )

  const resolvedTheme = useMemo((): ResolvedTheme => {
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    return theme as ResolvedTheme
  }, [theme])

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedTheme)
  }, [resolvedTheme])

  const setTheme = (newTheme: Theme) => {
    setCookie(storageKey, newTheme, THEME_COOKIE_MAX_AGE)
    _setTheme(newTheme)
  }

  const resetTheme = () => {
    removeCookie(storageKey)
    _setTheme(DEFAULT_THEME)
  }

  return (
    <ThemeContext value={{ defaultTheme, resolvedTheme, resetTheme, theme, setTheme }}>
      {children}
    </ThemeContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
```

### Context 使用规范

1. **命名规范**
   - Context: `XxxContext`
   - Provider: `XxxProvider`
   - Hook: `useXxx`

2. **类型定义**
   - 使用 `type` 定义 Context 类型
   - Provider 初始值使用 `null` 并在 Hook 中检查

3. **ESLint 禁用注释**
   - Hook 导出需添加 `eslint-disable-next-line react-refresh/only-export-components`

---

## 状态选择指南

### 使用 Zustand 的场景

- 认证状态（用户信息、Token）
- 用户偏好设置
- 购物车
- 通知/消息队列
- 需要在组件外访问的状态

### 使用 TanStack Query 的场景

- 所有 API 数据
- 需要缓存的数据
- 需要自动重新获取的数据
- 分页/无限滚动数据
- 实时数据同步

### 使用 React Context 的场景

- 主题配置
- 语言/国际化
- 模块内共享的 UI 状态
- 对话框/抽屉状态
- 表格选中行状态

### 使用 useState 的场景

- 表单输入值
- 展开/折叠状态
- 临时 UI 状态
- 不需要共享的局部状态

---

## 最佳实践

### 1. 避免状态冗余

```typescript
// ❌ 避免：服务端数据存储在 Zustand
const useUserStore = create((set) => ({
  users: [],
  fetchUsers: async () => {
    const users = await api.getUsers()
    set({ users })
  }
}))

// ✅ 推荐：使用 TanStack Query
const { data: users } = useQuery({
  queryKey: ['users'],
  queryFn: api.getUsers
})
```

### 2. 选择性订阅

```typescript
// ✅ 推荐：只订阅需要的状态
const user = useAuthStore((state) => state.auth.user)

// ❌ 避免：订阅整个 Store
const { auth } = useAuthStore()
```

### 3. 状态初始化

```typescript
// ✅ 推荐：在 Store 创建时初始化
export const useAuthStore = create<AuthState>()((set) => {
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''

  return {
    auth: {
      accessToken: initToken
      // ...
    }
  }
})
```

### 4. 派生状态

```typescript
// ✅ 推荐：使用 useMemo 计算派生状态
function UserList() {
  const { data: users } = useQuery({ queryKey: ['users'], queryFn: fetchUsers })

  const activeUsers = useMemo(
    () => users?.filter((user) => user.status === 'active'),
    [users]
  )

  return <div>{activeUsers?.length} active users</div>
}
```

### 5. 错误处理

```typescript
// TanStack Query 全局错误处理
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      onError: (error) => {
        handleServerError(error)
      }
    },
    mutations: {
      onError: (error) => {
        handleServerError(error)
      }
    }
  }
})
```

---

## 常见问题

### Q: 何时使用 Zustand 而不是 Context？

- **Zustand**: 需要在组件外访问、需要选择性订阅、状态更新频繁
- **Context**: 更新不频繁、仅在组件树内使用、简单的值传递

### Q: TanStack Query 的数据应该复制到 Zustand 吗？

不应该。TanStack Query 已经提供了缓存机制，避免数据冗余。

### Q: 如何在服务端渲染中使用 Zustand？

项目目前是 SPA，如需 SSR 支持，使用 Zustand 的 `persist` 中间件并配置正确的存储。

### Q: 如何测试 Store？

```typescript
// src/stores/auth-store.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore } from './auth-store'

describe('authStore', () => {
  beforeEach(() => {
    // 重置 Store
    useAuthStore.getState().auth.reset()
  })

  it('should set access token', () => {
    const { auth } = useAuthStore.getState()
    auth.setAccessToken('test-token')

    expect(useAuthStore.getState().auth.accessToken).toBe('test-token')
  })
})
```
