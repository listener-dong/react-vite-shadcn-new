# 路由规范

本文档定义了基于 TanStack Router 的文件路由系统使用规范。

## 目录

- [文件路由基础](#文件路由基础)
- [路由文件约定](#路由文件约定)
- [路由组织结构](#路由组织结构)
- [布局路由](#布局路由)
- [路由导航](#路由导航)
- [路由守卫](#路由守卫)
- [路由参数](#路由参数)
- [最佳实践](#最佳实践)

---

## 文件路由基础

项目使用 TanStack Router 的文件路由系统，路由文件位于 `src/routes/` 目录。

### 路由自动生成

Vite 插件会自动扫描 `src/routes/` 目录并生成 `src/routeTree.gen.ts` 文件。

```bash
# 路由文件变化时自动生成
pnpm dev

# 手动生成
npx @tanstack/router-cli generate
```

### 根路由配置

```typescript
// src/routes/__root.tsx
import { type QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Toaster } from '@/components/ui/sonner'
import { NavigationProgress } from '@/components/navigation-progress'
import { GeneralError } from '@/features/errors/general-error'
import { NotFoundError } from '@/features/errors/not-found-error'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: () => {
    return (
      <>
        <NavigationProgress />
        <Outlet />
        <Toaster duration={5000} />
        {import.meta.env.MODE === 'development' && (
          <>
            <ReactQueryDevtools buttonPosition='bottom-left' />
            <TanStackRouterDevtools position='bottom-right' />
          </>
        )}
      </>
    )
  },
  notFoundComponent: NotFoundError,
  errorComponent: GeneralError
})
```

---

## 路由文件约定

### 文件命名规则

| 文件/目录名 | 说明 | URL 示例 |
|-------------|------|----------|
| `index.tsx` | 目录的默认路由 | `/tasks` → `tasks/index.tsx` |
| `route.tsx` | 布局路由组件 | 无独立 URL |
| `$param.tsx` | 动态参数路由 | `/users/123` → `users/$userId.tsx` |
| `_prefix/` | 布局组（不影响 URL） | `/_authenticated/` |
| `(group)/` | 路由组（不影响 URL） | `/(auth)/sign-in.tsx` → `/sign-in` |
| `__root.tsx` | 根路由 | 所有路由的父级 |

### 当前项目路由结构

```
src/routes/
├── __root.tsx                    # 根路由
├── _authenticated/               # 需认证的布局组
│   ├── route.tsx                 # 认证布局
│   ├── index.tsx                 # / (Dashboard)
│   ├── apps/
│   │   └── index.tsx             # /apps
│   ├── chats/
│   │   └── index.tsx             # /chats
│   ├── tasks/
│   │   └── index.tsx             # /tasks
│   ├── users/
│   │   └── index.tsx             # /users
│   ├── settings/
│   │   ├── route.tsx             # 设置布局
│   │   ├── index.tsx             # /settings (重定向到 profile)
│   │   ├── account.tsx           # /settings/account
│   │   ├── appearance.tsx        # /settings/appearance
│   │   ├── display.tsx           # /settings/display
│   │   └── notifications.tsx     # /settings/notifications
│   ├── errors/
│   │   └── $error.tsx            # /errors/:error
│   └── help-center/
│       └── index.tsx             # /help-center
├── (auth)/                       # 认证路由组
│   ├── sign-in.tsx               # /sign-in
│   ├── sign-in-2.tsx             # /sign-in-2
│   ├── sign-up.tsx               # /sign-up
│   ├── forgot-password.tsx       # /forgot-password
│   └── otp.tsx                   # /otp
└── (errors)/                     # 错误页面路由组
    ├── 401.tsx                   # /401
    ├── 403.tsx                   # /403
    ├── 404.tsx                   # /404
    ├── 500.tsx                   # /500
    └── 503.tsx                   # /503
```

---

## 路由组织结构

### 布局组 (`_prefix/`)

以下划线 `_` 开头的目录创建布局组，不影响 URL 路径：

```typescript
// src/routes/_authenticated/route.tsx
import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedLayout
})
```

```typescript
// src/routes/_authenticated/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { Dashboard } from '@/features/dashboard'

export const Route = createFileRoute('/_authenticated/')({
  component: Dashboard
})
```

**URL 映射：**
- `_authenticated/index.tsx` → `/`
- `_authenticated/tasks/index.tsx` → `/tasks`

### 路由组 (`(group)/`)

用括号包裹的目录创建路由组，用于组织相关路由但不影响 URL：

```typescript
// src/routes/(auth)/sign-in.tsx
import { createFileRoute } from '@tanstack/react-router'
import { SignIn } from '@/features/auth/sign-in'

export const Route = createFileRoute('/(auth)/sign-in')({
  component: SignIn
})
```

**URL 映射：**
- `(auth)/sign-in.tsx` → `/sign-in`
- `(errors)/404.tsx` → `/404`

---

## 布局路由

### 基础布局路由

```typescript
// src/routes/_authenticated/route.tsx
import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedLayout
})
```

### 布局组件实现

```typescript
// src/components/layout/authenticated-layout.tsx
import { Outlet } from '@tanstack/react-router'
import { getCookie } from '@/lib/cookies'
import { cn } from '@/lib/utils'
import { LayoutProvider } from '@/context/layout-provider'
import { SearchProvider } from '@/context/search-provider'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { SkipToMain } from '@/components/skip-to-main'

type AuthenticatedLayoutProps = {
  children?: React.ReactNode
}

export function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  const defaultOpen = getCookie('sidebar_state') !== 'false'

  return (
    <SearchProvider>
      <LayoutProvider>
        <SidebarProvider defaultOpen={defaultOpen}>
          <SkipToMain />
          <AppSidebar />
          <SidebarInset
            className={cn(
              '@container/content',
              'has-data-[layout=fixed]:h-svh',
              'peer-data-[variant=inset]:has-data-[layout=fixed]:h-[calc(100svh-(var(--spacing)*4))]'
            )}
          >
            {children ?? <Outlet />}
          </SidebarInset>
        </SidebarProvider>
      </LayoutProvider>
    </SearchProvider>
  )
}
```

### 嵌套布局

```typescript
// src/routes/_authenticated/settings/route.tsx
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { SettingsLayout } from '@/features/settings/components/settings-layout'

export const Route = createFileRoute('/_authenticated/settings')({
  component: () => (
    <SettingsLayout>
      <Outlet />
    </SettingsLayout>
  )
})
```

---

## 路由导航

### 声明式导航

```tsx
import { Link } from '@tanstack/react-router'

// 基础链接
<Link to='/tasks'>Tasks</Link>

// 带参数
<Link to='/users/$userId' params={{ userId: '123' }}>
  View User
</Link>

// 带查询参数
<Link to='/tasks' search={{ status: 'pending' }}>
  Pending Tasks
</Link>

// 激活状态样式
<Link
  to='/tasks'
  activeProps={{ className: 'text-primary font-bold' }}
  inactiveProps={{ className: 'text-muted-foreground' }}
>
  Tasks
</Link>
```

### 编程式导航

```tsx
import { useNavigate, useRouter } from '@tanstack/react-router'

function Component() {
  const navigate = useNavigate()
  const router = useRouter()

  const handleClick = () => {
    // 基础导航
    navigate({ to: '/tasks' })

    // 带参数
    navigate({ to: '/users/$userId', params: { userId: '123' } })

    // 替换历史记录
    navigate({ to: '/login', replace: true })

    // 返回上一页
    router.history.back()
  }

  return <button onClick={handleClick}>Navigate</button>
}
```

### 导航组件示例

```tsx
// 侧边栏导航项
import { Link, useMatchRoute } from '@tanstack/react-router'

function NavItem({ to, icon: Icon, label }: NavItemProps) {
  const matchRoute = useMatchRoute()
  const isActive = matchRoute({ to })

  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
        isActive
          ? 'bg-muted text-primary'
          : 'text-muted-foreground hover:text-primary'
      )}
    >
      <Icon className='h-4 w-4' />
      {label}
    </Link>
  )
}
```

---

## 路由守卫

### 认证守卫

```typescript
// src/routes/_authenticated/route.tsx
import { createFileRoute, redirect } from '@tanstack/react-router'
import { getCookie } from '@/lib/cookies'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    const token = getCookie('access_token')
    if (!token) {
      throw redirect({
        to: '/sign-in',
        search: { redirect: window.location.pathname }
      })
    }
  },
  component: AuthenticatedLayout
})
```

### 角色权限守卫

```typescript
// src/routes/_authenticated/admin/route.tsx
import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/auth-store'

export const Route = createFileRoute('/_authenticated/admin')({
  beforeLoad: async () => {
    const { auth } = useAuthStore.getState()
    if (!auth.user?.role.includes('admin')) {
      throw redirect({ to: '/403' })
    }
  },
  component: AdminLayout
})
```

### 数据预加载

```typescript
// src/routes/_authenticated/users/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { usersQueryOptions } from '@/features/users/api/users'

export const Route = createFileRoute('/_authenticated/users/')({
  loader: async ({ context }) => {
    // 使用 TanStack Query 预加载数据
    await context.queryClient.ensureQueryData(usersQueryOptions)
  },
  component: UsersPage
})
```

---

## 路由参数

### 动态路由参数

```typescript
// src/routes/_authenticated/users/$userId.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/users/$userId')({
  component: UserDetailPage
})

function UserDetailPage() {
  const { userId } = Route.useParams()
  return <div>User ID: {userId}</div>
}
```

### 查询参数

```typescript
// src/routes/_authenticated/tasks/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const tasksSearchSchema = z.object({
  status: z.enum(['all', 'pending', 'done']).optional(),
  page: z.number().optional().default(1),
  limit: z.number().optional().default(10)
})

export const Route = createFileRoute('/_authenticated/tasks/')({
  validateSearch: tasksSearchSchema,
  component: TasksPage
})

function TasksPage() {
  const { status, page, limit } = Route.useSearch()

  return (
    <div>
      <p>Status: {status}</p>
      <p>Page: {page}</p>
    </div>
  )
}
```

### 使用查询参数导航

```tsx
import { Link, useNavigate } from '@tanstack/react-router'

// 声明式
<Link to='/tasks' search={{ status: 'pending', page: 1 }}>
  Pending Tasks
</Link>

// 编程式
const navigate = useNavigate()
navigate({
  to: '/tasks',
  search: (prev) => ({ ...prev, status: 'done' })
})
```

---

## 最佳实践

### 1. 路由文件保持简洁

路由文件只负责路由配置，业务逻辑放在 `features/` 中：

```typescript
// ✅ 推荐：路由文件简洁
// src/routes/_authenticated/tasks/index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { Tasks } from '@/features/tasks'

export const Route = createFileRoute('/_authenticated/tasks/')({
  component: Tasks
})

// ❌ 避免：在路由文件中写业务逻辑
export const Route = createFileRoute('/_authenticated/tasks/')({
  component: () => {
    // 大量业务代码...
    return <div>...</div>
  }
})
```

### 2. 类型安全的路由

利用 TypeScript 类型推断确保路由安全：

```tsx
import { Link } from '@tanstack/react-router'

// ✅ TypeScript 会检查路由是否存在
<Link to='/tasks'>Tasks</Link>

// ✅ TypeScript 会检查参数类型
<Link to='/users/$userId' params={{ userId: '123' }}>User</Link>

// ❌ TypeScript 会报错：路由不存在
<Link to='/nonexistent'>404</Link>
```

### 3. 错误边界

为路由配置错误组件：

```typescript
// src/routes/__root.tsx
export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootComponent,
  notFoundComponent: NotFoundError,  // 404 页面
  errorComponent: GeneralError        // 错误边界
})
```

### 4. 加载状态

使用 `pendingComponent` 显示加载状态：

```typescript
export const Route = createFileRoute('/_authenticated/users/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(usersQueryOptions)
  },
  pendingComponent: () => <div>Loading...</div>,
  component: UsersPage
})
```

### 5. 路由导航进度条

项目已集成导航进度条：

```typescript
// src/routes/__root.tsx
import { NavigationProgress } from '@/components/navigation-progress'

export const Route = createRootRouteWithContext()({
  component: () => (
    <>
      <NavigationProgress />
      <Outlet />
    </>
  )
})
```

---

## 常见问题

### Q: 路由文件不自动生成？

1. 确保开发服务器运行中：`pnpm dev`
2. 检查文件是否在 `src/routes/` 目录下
3. 手动运行生成命令：`npx @tanstack/router-cli generate`

### Q: 如何处理 404 页面？

在根路由配置 `notFoundComponent`：

```typescript
export const Route = createRootRouteWithContext()({
  notFoundComponent: NotFoundError
})
```

### Q: 如何实现登录后重定向？

```typescript
// 登录页面
function SignInPage() {
  const { redirect } = Route.useSearch()
  const navigate = useNavigate()

  const handleLogin = async () => {
    await login()
    navigate({ to: redirect || '/' })
  }
}

// 认证守卫
beforeLoad: async () => {
  if (!isAuthenticated) {
    throw redirect({
      to: '/sign-in',
      search: { redirect: window.location.pathname }
    })
  }
}
```

### Q: 如何实现路由切换动画？

可以结合 View Transitions API 或 Framer Motion：

```tsx
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, Outlet } from '@tanstack/react-router'

function AnimatedOutlet() {
  const location = useLocation()

  return (
    <AnimatePresence mode='wait'>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}
```
