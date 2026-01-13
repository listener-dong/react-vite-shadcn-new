# 样式规范

本文档定义了项目的样式规范，包括 TailwindCSS 4 使用规范、CSS 变量系统、主题配置和响应式设计。

## 目录

- [TailwindCSS 4 基础](#tailwindcss-4-基础)
- [CSS 变量系统](#css-变量系统)
- [主题配置](#主题配置)
- [响应式设计](#响应式设计)
- [RTL 支持](#rtl-支持)
- [动画效果](#动画效果)
- [最佳实践](#最佳实践)

---

## TailwindCSS 4 基础

### 配置文件

项目使用 TailwindCSS 4，通过 CSS 配置主题：

```css
/* src/styles/index.css */
@import 'tailwindcss';
@import 'tw-animate-css';
@import './theme.css';

@custom-variant dark (&:is(.dark *));
```

### 使用 `cn()` 合并类名

项目提供 `cn()` 工具函数合并类名：

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

使用示例：

```tsx
import { cn } from '@/lib/utils'

// 基础使用
<div className={cn('flex items-center', className)}>

// 条件类名
<div className={cn(
  'base-class',
  isActive && 'active-class',
  variant === 'outline' && 'outline-class'
)}>

// 解决冲突（tw-merge 自动处理）
<div className={cn('px-2 py-1', 'px-4')}>
// 结果: 'py-1 px-4'
```

### 常用类名规范

#### 布局

```tsx
// Flexbox
<div className='flex items-center justify-between gap-4'>
<div className='flex flex-col space-y-4'>

// Grid
<div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4'>

// 容器
<main className='container mx-auto px-4'>
```

#### 间距

```tsx
// Padding
<div className='p-4'>        // 全方向
<div className='px-4 py-2'>  // 水平/垂直
<div className='pt-4'>       // 单方向

// Margin
<div className='m-4'>
<div className='ms-auto'>    // margin-inline-start (RTL 友好)
<div className='me-4'>       // margin-inline-end
```

#### 尺寸

```tsx
// 固定尺寸
<div className='h-16 w-full'>
<div className='size-9'>     // width 和 height 同时设置

// 最大/最小尺寸
<div className='max-w-md min-h-screen'>
```

#### 颜色（使用语义化颜色）

```tsx
// 背景
<div className='bg-background'>
<div className='bg-card'>
<div className='bg-muted'>
<div className='bg-primary'>
<div className='bg-destructive'>

// 文本
<p className='text-foreground'>
<p className='text-muted-foreground'>
<p className='text-primary'>

// 边框
<div className='border border-border'>
<div className='border-input'>
```

---

## CSS 变量系统

### 颜色变量

项目使用 OKLCH 颜色空间定义颜色变量：

```css
/* src/styles/theme.css */
:root {
  /* 主要颜色 */
  --background: oklch(0.973 0.0133 286.1503);
  --foreground: oklch(0.3015 0.0572 282.4176);

  /* 卡片 */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.3015 0.0572 282.4176);

  /* 弹出层 */
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.3015 0.0572 282.4176);

  /* 主色调 */
  --primary: oklch(0.5417 0.179 288.0332);
  --primary-foreground: oklch(1 0 0);

  /* 次要色调 */
  --secondary: oklch(0.9174 0.0435 292.6901);
  --secondary-foreground: oklch(0.4143 0.1039 288.1742);

  /* 静音/灰色 */
  --muted: oklch(0.958 0.0133 286.1454);
  --muted-foreground: oklch(0.5426 0.0465 284.7435);

  /* 强调色 */
  --accent: oklch(0.9221 0.0373 262.141);
  --accent-foreground: oklch(0.3015 0.0572 282.4176);

  /* 危险/错误 */
  --destructive: oklch(0.6861 0.2061 14.9941);
  --destructive-foreground: oklch(1 0 0);

  /* 边框和输入 */
  --border: oklch(0.9115 0.0216 285.9625);
  --input: oklch(0.9115 0.0216 285.9625);
  --ring: oklch(0.5417 0.179 288.0332);

  /* 图表颜色 */
  --chart-1: oklch(0.5417 0.179 288.0332);
  --chart-2: oklch(0.7042 0.1602 288.988);
  --chart-3: oklch(0.5679 0.2113 276.7065);
  --chart-4: oklch(0.6356 0.1922 281.8054);
  --chart-5: oklch(0.4509 0.1758 279.3838);

  /* 侧边栏 */
  --sidebar: oklch(0.958 0.0133 286.1454);
  --sidebar-foreground: oklch(0.3015 0.0572 282.4176);
  --sidebar-primary: oklch(0.5417 0.179 288.0332);
  --sidebar-primary-foreground: oklch(1 0 0);
  --sidebar-accent: oklch(0.9221 0.0373 262.141);
  --sidebar-accent-foreground: oklch(0.3015 0.0572 282.4176);
  --sidebar-border: oklch(0.9115 0.0216 285.9625);
  --sidebar-ring: oklch(0.5417 0.179 288.0332);

  /* 圆角 */
  --radius: 0.5rem;

  /* 间距基准 */
  --spacing: 0.25rem;
}
```

### 暗色主题变量

```css
.dark {
  --background: oklch(0.1743 0.0227 283.7998);
  --foreground: oklch(0.9185 0.0257 285.8834);
  --card: oklch(0.2284 0.0384 282.9324);
  /* ... 其他暗色变量 */
}
```

### TailwindCSS 4 主题映射

```css
/* src/styles/theme.css */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* ... 其他颜色映射 */

  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  --font-serif: var(--font-serif);

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

  --shadow-2xs: var(--shadow-2xs);
  --shadow-xs: var(--shadow-xs);
  /* ... 其他阴影 */
}
```

---

## 主题配置

### 主题切换

项目使用 `ThemeProvider` 管理主题切换：

```tsx
// 使用主题
import { useTheme } from '@/context/theme-provider'

function ThemeSwitch() {
  const { theme, setTheme, resolvedTheme } = useTheme()

  return (
    <button onClick={(e) => setTheme(theme === 'light' ? 'dark' : 'light', e)}>
      {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
```

### 主题切换动画

项目使用 View Transitions API 实现主题切换动画：

```css
/* src/styles/index.css */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

/* 默认情况：新视图在下层，旧视图在上层 */
::view-transition-old(root) {
  z-index: 9999;
}
::view-transition-new(root) {
  z-index: 1;
}

/* 切换到暗色模式时：新视图在上层 */
html.dark::view-transition-old(root) {
  z-index: 1;
}
html.dark::view-transition-new(root) {
  z-index: 9999;
}
```

### 条件暗色样式

使用 `dark:` 前缀：

```tsx
<div className='bg-white dark:bg-slate-900'>
<p className='text-gray-900 dark:text-gray-100'>
```

---

## 响应式设计

### 断点

TailwindCSS 默认断点：

| 断点 | 最小宽度 | CSS |
|------|---------|-----|
| `sm` | 640px | `@media (min-width: 640px)` |
| `md` | 768px | `@media (min-width: 768px)` |
| `lg` | 1024px | `@media (min-width: 1024px)` |
| `xl` | 1280px | `@media (min-width: 1280px)` |
| `2xl` | 1536px | `@media (min-width: 1536px)` |

### 移动优先设计

```tsx
// ✅ 移动优先
<div className='flex flex-col md:flex-row'>
<div className='px-4 md:px-6 lg:px-8'>
<div className='text-sm md:text-base lg:text-lg'>

// Grid 响应式
<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
```

### 容器查询

项目使用容器查询进行布局控制：

```tsx
// 设置容器
<SidebarInset className='@container/content'>

// 使用容器查询
<Main className='@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl'>
```

### 隐藏/显示

```tsx
// 在移动端隐藏
<div className='hidden md:block'>

// 仅在移动端显示
<div className='md:hidden'>

// 响应式显示
<div className='hidden sm:flex md:hidden lg:flex'>
```

### 移动端输入框缩放修复

```css
/* src/styles/index.css */
@media screen and (max-width: 767px) {
  input,
  select,
  textarea {
    font-size: 16px !important;
  }
}
```

---

## RTL 支持

### 逻辑属性

使用 `start/end` 替代 `left/right`：

```tsx
// ✅ RTL 友好
<div className='ms-4'>      // margin-inline-start
<div className='me-4'>      // margin-inline-end
<div className='ps-4'>      // padding-inline-start
<div className='pe-4'>      // padding-inline-end
<div className='text-start'> // text-align: start
<div className='text-end'>   // text-align: end

// ❌ 避免（除非确实需要物理方向）
<div className='ml-4'>
<div className='mr-4'>
<div className='text-left'>
<div className='text-right'>
```

### RTL 修改的组件

以下 Shadcn UI 组件已针对 RTL 进行修改，更新时需注意保留：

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

---

## 动画效果

### TailwindCSS 过渡

```tsx
// 基础过渡
<button className='transition-all'>
<button className='transition-colors'>
<button className='transition-transform'>

// 自定义过渡
<div className='transition-all duration-300 ease-in-out'>
```

### Collapsible 动画

```css
/* src/styles/index.css */
.CollapsibleContent {
  overflow: hidden;
}
.CollapsibleContent[data-state='open'] {
  animation: slideDown 300ms ease-out;
}
.CollapsibleContent[data-state='closed'] {
  animation: slideUp 300ms ease-out;
}

@keyframes slideDown {
  from { height: 0; }
  to { height: var(--radix-collapsible-content-height); }
}

@keyframes slideUp {
  from { height: var(--radix-collapsible-content-height); }
  to { height: 0; }
}
```

### tw-animate-css

项目集成了 `tw-animate-css` 动画库：

```tsx
// 进入动画
<div className='animate-in fade-in slide-in-from-bottom-4'>

// 退出动画
<div className='animate-out fade-out slide-out-to-top-4'>
```

---

## 最佳实践

### 1. 使用语义化颜色

```tsx
// ✅ 推荐：使用语义化颜色
<div className='bg-background text-foreground'>
<div className='bg-card border-border'>
<button className='bg-primary text-primary-foreground'>
<p className='text-muted-foreground'>

// ❌ 避免：使用硬编码颜色
<div className='bg-white text-gray-900'>
<div className='bg-blue-500'>
```

### 2. 组件样式组织

```tsx
// ✅ 推荐：结构化组织类名
<div
  className={cn(
    // 布局
    'flex items-center justify-between',
    // 尺寸
    'h-16 w-full',
    // 间距
    'px-4 py-2',
    // 边框和圆角
    'rounded-lg border border-border',
    // 背景和文本
    'bg-card text-card-foreground',
    // 交互状态
    'hover:bg-accent transition-colors',
    // 自定义
    className
  )}
>
```

### 3. 响应式类名顺序

```tsx
// ✅ 推荐：按断点从小到大排列
<div className='text-sm sm:text-base md:text-lg lg:text-xl'>
<div className='grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
```

### 4. 避免内联样式

```tsx
// ✅ 推荐：使用 TailwindCSS 类
<div className='mt-4'>

// ❌ 避免：内联样式
<div style={{ marginTop: '1rem' }}>
```

### 5. 自定义工具类

```css
/* src/styles/index.css */
@utility container {
  margin-inline: auto;
  padding-inline: 2rem;
}

@utility no-scrollbar {
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@utility faded-bottom {
  @apply after:pointer-events-none after:absolute after:start-0 after:bottom-0
    after:hidden after:h-32 after:w-full after:rounded-b-2xl
    after:bg-[linear-gradient(180deg,transparent_10%,var(--background)_70%)]
    md:after:block;
}
```

### 6. 数据属性样式

```tsx
// 使用 data-* 属性控制样式
<main data-layout={fixed ? 'fixed' : 'auto'}>

// CSS 选择器
.container:has-data-[layout=fixed] { }
```

### 7. 焦点样式

```tsx
// 按钮焦点样式
<button className='outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'>

// 输入框焦点样式
<input className='focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-input'>
```

---

## 常见问题

### Q: 如何自定义主题颜色？

修改 `src/styles/theme.css` 中的 CSS 变量，颜色使用 OKLCH 格式。

### Q: 暗色模式不生效？

确保：
1. `ThemeProvider` 包裹了应用
2. HTML 根元素有 `class="dark"` 或 `class="light"`
3. 使用了语义化颜色类（如 `bg-background`）而非硬编码颜色

### Q: 如何添加自定义字体？

1. 在 `src/styles/theme.css` 中添加字体变量
2. 在 `@theme inline` 中映射到 TailwindCSS

```css
:root {
  --font-sans: Inter, sans-serif;
}

@theme inline {
  --font-sans: var(--font-sans);
}
```

### Q: Prettier 不格式化 TailwindCSS 类名？

确保安装并配置了 `prettier-plugin-tailwindcss`：

```json
{
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/styles/index.css"
}
```
