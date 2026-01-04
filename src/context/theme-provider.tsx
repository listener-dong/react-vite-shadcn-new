import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

type Theme = 'dark' | 'light' | 'system'
type ResolvedTheme = Exclude<Theme, 'system'>

const DEFAULT_THEME = 'system'
const THEME_COOKIE_NAME = 'vite-ui-theme'
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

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

/**
 * 使用 View Transitions API 实现主题切换动画
 * 从点击位置向外扩散的圆形动画效果
 */
function toggleThemeWithTransition(
  event: React.MouseEvent | undefined,
  isDarkMode: boolean,
  toggleFn: () => void
) {
  // 如果浏览器不支持 View Transitions API，直接切换
  if (
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    toggleFn()
    return
  }

  // 获取点击位置，如果没有事件则使用屏幕中心
  const x = event?.clientX ?? window.innerWidth / 2
  const y = event?.clientY ?? window.innerHeight / 2

  // 计算最大半径（从点击位置到最远角落的距离）
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  // 启动 View Transition
  const transition = document.startViewTransition(() => {
    toggleFn()
  })

  // 等待伪元素创建完成后添加动画
  transition.ready.then(() => {
    // isDarkMode 是切换前的状态
    // 切换到暗色模式（isDarkMode=false）：新视图圆形展开
    // 切换到亮色模式（isDarkMode=true）：旧视图圆形收缩
    const clipPath = isDarkMode
      ? [
          `circle(${endRadius}px at ${x}px ${y}px)`,
          `circle(0px at ${x}px ${y}px)`
        ]
      : [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]

    document.documentElement.animate(
      { clipPath },
      {
        duration: 400,
        easing: 'ease-in-out',
        fill: 'forwards',
        pseudoElement: isDarkMode
          ? '::view-transition-old(root)'
          : '::view-transition-new(root)'
      }
    )
  })
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_COOKIE_NAME,
  ...props
}: ThemeProviderProps) {
  const [theme, _setTheme] = useState<Theme>(
    () => (getCookie(storageKey) as Theme) || defaultTheme
  )

  // 优化: 缓存计算后的主题以避免不必要的重复计算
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
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = (currentResolvedTheme: ResolvedTheme) => {
      root.classList.remove('light', 'dark') // 移除现有的主题类
      root.classList.add(currentResolvedTheme) // 添加新的主题类
    }

    const handleChange = () => {
      if (theme === 'system') {
        const systemTheme = mediaQuery.matches ? 'dark' : 'light'
        applyTheme(systemTheme)
      }
    }

    applyTheme(resolvedTheme)

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, resolvedTheme])

  const setTheme = (newTheme: Theme, event?: React.MouseEvent) => {
    // 在切换前判断当前是否是暗色模式
    const isDarkMode = document.documentElement.classList.contains('dark')

    toggleThemeWithTransition(event, isDarkMode, () => {
      setCookie(storageKey, newTheme, THEME_COOKIE_MAX_AGE)
      _setTheme(newTheme)
    })
  }

  const resetTheme = () => {
    removeCookie(storageKey)
    _setTheme(DEFAULT_THEME)
  }

  const contextValue = {
    defaultTheme,
    resolvedTheme,
    resetTheme,
    theme,
    setTheme
  }

  return (
    <ThemeContext value={contextValue} {...props}>
      {children}
    </ThemeContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (!context) throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
