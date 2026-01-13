# 组件开发规范

本文档定义了 React 组件的开发规范，包括组件结构、Props 定义、Shadcn UI 使用指南和最佳实践。

## 目录

- [组件分类](#组件分类)
- [组件结构](#组件结构)
- [Props 定义规范](#props-定义规范)
- [Shadcn UI 使用指南](#shadcn-ui-使用指南)
- [组件模式](#组件模式)
- [自定义 Hook](#自定义-hook)
- [最佳实践](#最佳实践)

---

## 组件分类

### UI 组件 (`src/components/ui/`)

基于 Shadcn UI 的基础组件，无业务逻辑：

```
ui/
├── button.tsx          # 按钮
├── dialog.tsx          # 对话框
├── form.tsx            # 表单组件
├── input.tsx           # 输入框
├── select.tsx          # 选择器
├── table.tsx           # 表格
└── ...
```

**特点：**
- 完全可复用，无业务逻辑
- 使用 CVA (Class Variance Authority) 管理样式变体
- 支持 `asChild` 模式实现组件组合

### 布局组件 (`src/components/layout/`)

控制页面结构和导航的组件：

```
layout/
├── authenticated-layout.tsx  # 认证后布局
├── app-sidebar.tsx           # 应用侧边栏
├── header.tsx                # 页面头部
├── main.tsx                  # 主内容区
├── nav-group.tsx             # 导航组
└── nav-user.tsx              # 用户导航
```

### 业务通用组件 (`src/components/`)

包含一定业务逻辑的可复用组件：

```
components/
├── command-menu.tsx      # 命令菜单
├── confirm-dialog.tsx    # 确认对话框
├── date-picker.tsx       # 日期选择器
├── profile-dropdown.tsx  # 用户下拉菜单
├── search.tsx            # 搜索组件
└── theme-switch.tsx      # 主题切换
```

### 功能组件 (`src/features/*/components/`)

特定功能模块的专用组件：

```
features/tasks/components/
├── tasks-provider.tsx       # 模块 Context
├── tasks-dialogs.tsx        # 对话框集合
├── tasks-table.tsx          # 任务表格
└── tasks-columns.tsx        # 表格列定义
```

---

## 组件结构

### 基础组件结构

```tsx
import { cn } from '@/lib/utils'

type ComponentProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function Component({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}: ComponentProps) {
  return (
    <div
      className={cn(
        'base-styles',
        variant === 'outline' && 'outline-styles',
        size === 'lg' && 'large-styles',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
```

### 带 CVA 的组件结构

```tsx
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // 基础样式
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
        outline: 'border bg-background hover:bg-accent',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline'
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3',
        lg: 'h-10 rounded-md px-6',
        icon: 'size-9'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot='button'
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

### 布局组件结构

```tsx
import { cn } from '@/lib/utils'

type MainProps = React.HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  fluid?: boolean
  ref?: React.Ref<HTMLElement>
}

export function Main({ fixed, className, fluid, ...props }: MainProps) {
  return (
    <main
      data-layout={fixed ? 'fixed' : 'auto'}
      className={cn(
        'px-4 py-6',
        fixed && 'flex grow flex-col overflow-hidden',
        !fluid && '@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl',
        className
      )}
      {...props}
    />
  )
}
```

---

## Props 定义规范

### 基本 Props 类型

```typescript
// ✅ 推荐：使用 type 定义 Props
type ButtonProps = {
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: React.ReactNode
}

// ✅ 推荐：扩展 HTML 元素属性
type InputProps = React.ComponentProps<'input'> & {
  label?: string
  error?: string
}

// ✅ 推荐：扩展 HTML 属性（带 ref）
type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  ref?: React.Ref<HTMLElement>
}
```

### 带 children 的 Props

```typescript
// 显式声明 children
type ContainerProps = {
  children: React.ReactNode
  className?: string
}

// 或使用 PropsWithChildren
type ContainerProps = React.PropsWithChildren<{
  className?: string
}>
```

### 事件处理 Props

```typescript
type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm?: () => void
  onCancel?: () => void
}
```

### 泛型组件 Props

```typescript
type SelectProps<T> = {
  value: T
  onChange: (value: T) => void
  options: Array<{ label: string; value: T }>
}

function Select<T>({ value, onChange, options }: SelectProps<T>) {
  // ...
}
```

---

## Shadcn UI 使用指南

### 安装组件

```bash
# 添加新组件
npx shadcn@latest add button

# 添加多个组件
npx shadcn@latest add button dialog form
```

### RTL 修改说明

以下组件已针对 RTL 支持进行修改，更新时需注意保留修改：

- `scroll-area`
- `sonner`
- `separator`
- `alert-dialog`
- `calendar`
- `command`
- `dialog`
- `dropdown-menu`
- `select`
- `table`
- `sheet`
- `sidebar`
- `switch`

### 表单组件使用

```tsx
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const formSchema = z.object({
  username: z.string().min(2).max(30)
})

export function ProfileForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { username: '' }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='username'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder='shadcn' {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit'>Submit</Button>
      </form>
    </Form>
  )
}
```

### Dialog 组件使用

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

export function EditDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant='outline'>Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here.
          </DialogDescription>
        </DialogHeader>
        <div className='grid gap-4 py-4'>
          {/* 表单内容 */}
        </div>
        <DialogFooter>
          <Button type='submit'>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### asChild 模式

使用 `asChild` 将组件样式应用到子元素：

```tsx
import { Slot } from '@radix-ui/react-slot'

// Button 组件内部实现
function Button({ asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp {...props} />
}

// 使用 asChild
<Button asChild>
  <Link to='/dashboard'>Go to Dashboard</Link>
</Button>
```

---

## 组件模式

### Provider 模式

用于模块级状态共享：

```tsx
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

### 受控/非受控模式

```tsx
type DialogProps = {
  // 受控模式
  open?: boolean
  onOpenChange?: (open: boolean) => void
  // 非受控模式
  defaultOpen?: boolean
}

function CustomDialog({
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const handleOpenChange = (newOpen: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(newOpen)
    }
    onOpenChange?.(newOpen)
  }

  return <Dialog open={open} onOpenChange={handleOpenChange} />
}
```

### 复合组件模式

```tsx
// 父组件
function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={cn('rounded-lg border bg-card', className)} {...props}>
      {children}
    </div>
  )
}

// 子组件
function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('font-semibold leading-none', className)} {...props} />
}

function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />
}

// 导出
export { Card, CardHeader, CardTitle, CardContent }

// 使用
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

---

## 自定义 Hook

### Hook 命名规范

- 必须以 `use` 开头
- 使用 camelCase
- 文件名使用 kebab-case

```typescript
// 文件：use-dialog-state.tsx
export default function useDialogState<T extends string | boolean>(
  initialState: T | null = null
) {
  const [open, _setOpen] = useState<T | null>(initialState)

  const setOpen = (str: T | null) =>
    _setOpen((prev) => (prev === str ? null : str))

  return [open, setOpen] as const
}
```

### Hook 文档注释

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

### 常用 Hook 模式

#### 媒体查询 Hook

```typescript
// use-mobile.tsx
import { useEffect, useState } from 'react'

export function useMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const onChange = () => setIsMobile(mql.matches)

    mql.addEventListener('change', onChange)
    setIsMobile(mql.matches)

    return () => mql.removeEventListener('change', onChange)
  }, [breakpoint])

  return isMobile
}
```

#### 本地存储 Hook

```typescript
// use-local-storage.tsx
import { useState, useEffect } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(storedValue))
  }, [key, storedValue])

  return [storedValue, setStoredValue] as const
}
```

---

## 最佳实践

### 1. 使用 `cn()` 合并类名

```tsx
import { cn } from '@/lib/utils'

// ✅ 推荐
<div className={cn('base-class', condition && 'conditional-class', className)}>

// ❌ 避免
<div className={`base-class ${condition ? 'conditional-class' : ''} ${className}`}>
```

### 2. 正确传递 className

```tsx
// ✅ 推荐：允许覆盖和扩展样式
function Component({ className, ...props }: ComponentProps) {
  return (
    <div className={cn('default-styles', className)} {...props} />
  )
}

// ❌ 避免：className 放在前面会被覆盖
function Component({ className, ...props }: ComponentProps) {
  return (
    <div className={cn(className, 'default-styles')} {...props} />
  )
}
```

### 3. 使用 data-* 属性传递状态

```tsx
// ✅ 推荐：便于 CSS 选择器和调试
<main data-layout={fixed ? 'fixed' : 'auto'}>
<button data-slot='button'>

// CSS 中使用
.container:has-data-[layout=fixed] { }
```

### 4. 事件处理函数命名

```tsx
// ✅ 推荐
const handleSubmit = () => { }
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => { }

<form onSubmit={handleSubmit}>
  <input onChange={handleInputChange} />
</form>
```

### 5. 条件渲染

```tsx
// ✅ 推荐：清晰的条件渲染
{isLoading && <Spinner />}
{error && <ErrorMessage error={error} />}
{data && <DataDisplay data={data} />}

// ✅ 推荐：早返回模式
if (isLoading) return <Spinner />
if (error) return <ErrorMessage error={error} />
return <DataDisplay data={data} />

// ❌ 避免：复杂的三元表达式
{isLoading ? <Spinner /> : error ? <ErrorMessage /> : <DataDisplay />}
```

### 6. 组件解构

```tsx
// ✅ 推荐：解构常用属性
function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  )
}

// ❌ 避免：不解构直接访问 props
function Button(props: ButtonProps) {
  return (
    <button className={props.className}>
      {props.children}
    </button>
  )
}
```

### 7. 避免内联函数定义（性能敏感场景）

```tsx
// ✅ 推荐：提取事件处理函数
const handleClick = useCallback(() => {
  // ...
}, [deps])

<Button onClick={handleClick} />

// ⚠️ 注意：简单场景内联函数是可以的
<Button onClick={() => setOpen(true)} />
```

---

## 常见问题

### Q: 组件应该放在哪里？

| 场景 | 位置 |
|------|------|
| 基础 UI 组件 | `src/components/ui/` |
| 页面布局组件 | `src/components/layout/` |
| 多模块复用 | `src/components/` |
| 单模块专用 | `src/features/xxx/components/` |

### Q: 何时使用 forwardRef？

当需要暴露 DOM 引用给父组件时：

```tsx
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return <input ref={ref} className={cn('...', className)} {...props} />
  }
)
Input.displayName = 'Input'
```

### Q: 如何处理复杂的 Props 类型？

使用类型组合和泛型：

```typescript
type BaseProps = {
  className?: string
  children?: React.ReactNode
}

type VariantProps = {
  variant: 'primary' | 'secondary'
}

type SizeProps = {
  size: 'sm' | 'md' | 'lg'
}

type ButtonProps = BaseProps & VariantProps & Partial<SizeProps>
```
