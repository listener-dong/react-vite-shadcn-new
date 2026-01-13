# 测试规范

本文档定义了项目的测试规范，包括 Vitest 配置、测试组织和最佳实践。

## 目录

- [测试技术栈](#测试技术栈)
- [配置说明](#配置说明)
- [测试文件组织](#测试文件组织)
- [测试工具函数](#测试工具函数)
- [单元测试](#单元测试)
- [组件测试](#组件测试)
- [Hook 测试](#hook-测试)
- [Store 测试](#store-测试)
- [最佳实践](#最佳实践)

---

## 测试技术栈

| 库 | 用途 |
|----|----|
| Vitest | 测试运行器 |
| @testing-library/react | React 组件测试 |
| @testing-library/jest-dom | DOM 断言扩展 |
| jsdom | 浏览器环境模拟 |
| @vitest/coverage-v8 | 代码覆盖率 |
| @vitest/ui | 测试 UI 界面 |

---

## 配置说明

### Vitest 配置

```typescript
// vite.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,                          // 全局 API (describe, it, expect)
    environment: 'jsdom',                   // 浏览器环境
    setupFiles: ['./src/test/setup.ts'],    // 测试配置文件
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', 'dist', 'src/components/ui'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        'src/components/ui/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/routeTree.gen.ts'
      ]
    }
  }
})
```

### 测试环境配置

```typescript
// src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// 每个测试后自动清理
afterEach(() => {
  cleanup()
})
```

### 命令

```bash
pnpm test              # 运行测试
pnpm test:ui           # 运行测试 (带 UI 界面)
pnpm test:coverage     # 运行测试并生成覆盖率报告
```

---

## 测试文件组织

### 文件命名

| 类型 | 命名规则 | 示例 |
|------|---------|------|
| 单元测试 | `*.test.ts` | `utils.test.ts` |
| 组件测试 | `*.test.tsx` | `button.test.tsx` |
| 集成测试 | `*.spec.ts` | `auth.spec.ts` |

### 目录结构

```
src/
├── lib/
│   ├── utils.ts
│   ├── utils.test.ts          # 工具函数测试
│   ├── cookies.ts
│   └── cookies.test.ts
├── stores/
│   ├── auth-store.ts
│   └── auth-store.test.ts     # Store 测试
├── hooks/
│   ├── use-dialog-state.tsx
│   └── use-dialog-state.test.ts
├── components/
│   ├── button.tsx
│   └── button.test.tsx        # 组件测试（可选）
└── test/
    ├── setup.ts               # 测试环境配置
    └── test-utils.tsx         # 测试工具函数
```

---

## 测试工具函数

### 自定义 Render

```tsx
// src/test/test-utils.tsx
/* eslint-disable react-refresh/only-export-components */
import type { ReactElement, ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, type RenderOptions } from '@testing-library/react'

/**
 * 创建测试用的 QueryClient
 * 禁用重试和错误日志以获得更快的测试速度
 */
export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
        staleTime: 0
      },
      mutations: {
        retry: false
      }
    }
  })
}

interface WrapperProps {
  children: ReactNode
}

/**
 * 创建带有所有必要 Provider 的包装器
 */
function createWrapper() {
  const queryClient = createTestQueryClient()

  return function Wrapper({ children }: WrapperProps) {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    )
  }
}

/**
 * 自定义 render 函数，包含所有必要的 Provider
 */
function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: createWrapper(), ...options })
}

// 重新导出 testing-library 的所有内容
export * from '@testing-library/react'
export { customRender as render }
```

### 使用自定义 Render

```tsx
import { render, screen } from '@/test/test-utils'
import { MyComponent } from './my-component'

describe('MyComponent', () => {
  it('should render', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

---

## 单元测试

### 工具函数测试示例

```typescript
// src/lib/utils.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { cn, getPageNumbers, sleep } from './utils'

describe('cn', () => {
  it('应该合并类名', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('应该处理条件类名', () => {
    const condition = false
    expect(cn('foo', condition && 'bar', 'baz')).toBe('foo baz')
  })

  it('应该合并 Tailwind 类名并解决冲突', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })
})

describe('getPageNumbers', () => {
  it('总页数小于等于5时应返回所有页码', () => {
    expect(getPageNumbers(1, 3)).toEqual([1, 2, 3])
    expect(getPageNumbers(2, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it('当前页靠近开始时应正确显示省略号', () => {
    expect(getPageNumbers(2, 10)).toEqual([1, 2, 3, 4, '...', 10])
  })

  it('当前页在中间时应两侧都显示省略号', () => {
    expect(getPageNumbers(5, 10)).toEqual([1, '...', 4, 5, 6, '...', 10])
  })

  it('当前页靠近结尾时应正确显示省略号', () => {
    expect(getPageNumbers(9, 10)).toEqual([1, '...', 7, 8, 9, 10])
  })
})

describe('sleep', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('默认应该等待 1000ms', async () => {
    const promise = sleep()

    vi.advanceTimersByTime(999)
    let resolved = false
    promise.then(() => {
      resolved = true
    })

    await Promise.resolve()
    expect(resolved).toBe(false)

    vi.advanceTimersByTime(1)
    await Promise.resolve()
    expect(resolved).toBe(true)
  })

  it('应该接受自定义的等待时间', async () => {
    const promise = sleep(500)

    vi.advanceTimersByTime(499)
    let resolved = false
    promise.then(() => {
      resolved = true
    })

    await Promise.resolve()
    expect(resolved).toBe(false)

    vi.advanceTimersByTime(1)
    await Promise.resolve()
    expect(resolved).toBe(true)
  })

  it('应该返回 Promise', () => {
    const result = sleep(100)
    expect(result).toBeInstanceOf(Promise)
  })
})
```

### Cookie 工具测试

```typescript
// src/lib/cookies.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { getCookie, setCookie, removeCookie } from './cookies'

describe('Cookie utilities', () => {
  beforeEach(() => {
    // 清理所有 cookies
    document.cookie.split(';').forEach((c) => {
      document.cookie = c
        .replace(/^ +/, '')
        .replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`)
    })
  })

  describe('setCookie', () => {
    it('应该设置 cookie', () => {
      setCookie('test', 'value')
      expect(document.cookie).toContain('test=value')
    })
  })

  describe('getCookie', () => {
    it('应该获取存在的 cookie', () => {
      document.cookie = 'test=value'
      expect(getCookie('test')).toBe('value')
    })

    it('不存在的 cookie 应返回 undefined', () => {
      expect(getCookie('nonexistent')).toBeUndefined()
    })
  })

  describe('removeCookie', () => {
    it('应该删除 cookie', () => {
      setCookie('test', 'value')
      removeCookie('test')
      expect(getCookie('test')).toBeUndefined()
    })
  })
})
```

---

## 组件测试

### 基础组件测试

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('应该渲染子元素', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('应该应用 variant 样式', () => {
    render(<Button variant='destructive'>Delete</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-destructive')
  })

  it('禁用时应该不可点击', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

### 交互测试

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { Counter } from './counter'

describe('Counter', () => {
  it('点击时应该增加计数', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const button = screen.getByRole('button', { name: /increment/i })
    await user.click(button)

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })

  it('应该调用 onChange 回调', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Counter onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: /increment/i }))

    expect(onChange).toHaveBeenCalledWith(1)
  })
})
```

### 表单测试

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './login-form'

describe('LoginForm', () => {
  it('应该提交表单数据', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      })
    })
  })

  it('应该显示验证错误', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
    })
  })
})
```

---

## Hook 测试

### 基础 Hook 测试

```tsx
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useDialogState from './use-dialog-state'

describe('useDialogState', () => {
  it('初始状态应该为 null', () => {
    const { result } = renderHook(() => useDialogState())
    expect(result.current[0]).toBeNull()
  })

  it('应该切换状态', () => {
    const { result } = renderHook(() => useDialogState<'create' | 'edit'>())

    act(() => {
      result.current[1]('create')
    })

    expect(result.current[0]).toBe('create')

    act(() => {
      result.current[1]('create') // 再次设置相同值应该切换为 null
    })

    expect(result.current[0]).toBeNull()
  })

  it('应该接受初始状态', () => {
    const { result } = renderHook(() => useDialogState('initial'))
    expect(result.current[0]).toBe('initial')
  })
})
```

### 异步 Hook 测试

```tsx
import { describe, it, expect } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useUsers } from './use-users'

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false }
    }
  })

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}

describe('useUsers', () => {
  it('应该获取用户列表', async () => {
    const { result } = renderHook(() => useUsers(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toHaveLength(3)
  })
})
```

---

## Store 测试

### Zustand Store 测试

```typescript
// src/stores/auth-store.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore } from './auth-store'

describe('authStore', () => {
  beforeEach(() => {
    // 重置 Store
    useAuthStore.getState().auth.reset()
  })

  it('初始状态应该为空', () => {
    const { auth } = useAuthStore.getState()
    expect(auth.user).toBeNull()
    expect(auth.accessToken).toBe('')
  })

  it('应该设置用户', () => {
    const { auth } = useAuthStore.getState()
    const mockUser = {
      accountNo: '123',
      email: 'test@example.com',
      role: ['user'],
      exp: Date.now()
    }

    auth.setUser(mockUser)

    expect(useAuthStore.getState().auth.user).toEqual(mockUser)
  })

  it('应该设置 access token', () => {
    const { auth } = useAuthStore.getState()

    auth.setAccessToken('test-token')

    expect(useAuthStore.getState().auth.accessToken).toBe('test-token')
  })

  it('reset 应该清除所有状态', () => {
    const { auth } = useAuthStore.getState()

    auth.setUser({ accountNo: '123', email: 'test@example.com', role: [], exp: 0 })
    auth.setAccessToken('test-token')
    auth.reset()

    expect(useAuthStore.getState().auth.user).toBeNull()
    expect(useAuthStore.getState().auth.accessToken).toBe('')
  })
})
```

---

## 最佳实践

### 1. 测试命名

使用中文描述测试用例，清晰表达测试意图：

```typescript
describe('getPageNumbers', () => {
  it('总页数小于等于5时应返回所有页码', () => {})
  it('当前页靠近开始时应正确显示省略号', () => {})
  it('当前页在中间时应两侧都显示省略号', () => {})
})
```

### 2. Arrange-Act-Assert 模式

```typescript
it('应该增加计数', () => {
  // Arrange (准备)
  const { result } = renderHook(() => useCounter())

  // Act (执行)
  act(() => {
    result.current.increment()
  })

  // Assert (断言)
  expect(result.current.count).toBe(1)
})
```

### 3. 避免测试实现细节

```tsx
// ✅ 推荐：测试用户行为
it('点击后应该显示菜单', async () => {
  render(<Dropdown />)
  await userEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('menu')).toBeVisible()
})

// ❌ 避免：测试实现细节
it('点击后 isOpen 应该为 true', async () => {
  const { result } = renderHook(() => useDropdown())
  act(() => result.current.toggle())
  expect(result.current.isOpen).toBe(true)
})
```

### 4. Mock 外部依赖

```typescript
import { vi } from 'vitest'

// Mock 模块
vi.mock('@/lib/api', () => ({
  fetchUsers: vi.fn().mockResolvedValue([
    { id: '1', name: 'User 1' }
  ])
}))

// Mock 函数
const mockFn = vi.fn()
mockFn.mockReturnValue('mocked value')
mockFn.mockResolvedValue('async mocked value')

// Mock 定时器
vi.useFakeTimers()
vi.advanceTimersByTime(1000)
vi.useRealTimers()
```

### 5. 测试覆盖率

运行覆盖率报告：

```bash
pnpm test:coverage
```

覆盖率目标：
- 语句覆盖率 > 80%
- 分支覆盖率 > 75%
- 函数覆盖率 > 80%

### 6. 排除不需要测试的文件

已在配置中排除：
- `src/components/ui/` - Shadcn UI 组件
- `**/*.d.ts` - 类型声明文件
- `**/*.config.*` - 配置文件
- `**/routeTree.gen.ts` - 自动生成的路由文件

---

## 常见问题

### Q: 测试中如何处理 TanStack Query？

使用 `createTestQueryClient` 或 `test-utils.tsx` 中的自定义 render：

```tsx
import { render } from '@/test/test-utils'

// 自动包含 QueryClientProvider
render(<MyComponent />)
```

### Q: 如何测试异步代码？

使用 `waitFor` 或 `findBy*` 查询：

```tsx
// 使用 waitFor
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})

// 使用 findBy*（自带 waitFor）
const element = await screen.findByText('Loaded')
```

### Q: 如何 Mock Cookie？

在测试文件中模拟 `document.cookie`：

```typescript
beforeEach(() => {
  Object.defineProperty(document, 'cookie', {
    writable: true,
    value: ''
  })
})
```

### Q: 测试组件内的路由？

使用 TanStack Router 的测试工具：

```tsx
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

function renderWithRouter(initialPath = '/') {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] })
  })

  return render(<RouterProvider router={router} />)
}
```
