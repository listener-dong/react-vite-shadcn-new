import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'

i18n
  // 使用 http-backend 动态加载语言包
  .use(HttpBackend)
  // 语言检测器
  .use(LanguageDetector)
  // react-i18next 初始化
  .use(initReactI18next)
  .init({
    // 默认语言
    fallbackLng: 'zh-CN',
    // 支持的语言列表 - 限制只加载这些语言
    supportedLngs: ['zh-CN', 'en'],
    // 不使用语言代码中的地区部分 (如 zh-CN 不会回退到 zh)
    nonExplicitSupportedLngs: false,
    // 当检测到不支持的语言时，加载回退语言
    load: 'currentOnly',
    // 默认命名空间
    defaultNS: 'common',
    // 命名空间列表
    ns: ['common', 'auth', 'errors', 'dashboard'],
    // 语言检测配置
    detection: {
      // 检测顺序
      order: ['localStorage', 'navigator', 'htmlTag'],
      // 缓存用户选择的语言
      caches: ['localStorage'],
      // localStorage 中的 key
      lookupLocalStorage: 'language'
    },
    // 后端配置
    backend: {
      // 语言包路径
      loadPath: '/locales/{{lng}}/{{ns}}.json'
    },
    // 插值配置
    interpolation: {
      // React 已经安全处理了 XSS
      escapeValue: false
    },
    // 开发环境显示缺失的 key
    debug: import.meta.env.DEV,
    // React Suspense 支持
    react: {
      useSuspense: true
    }
  })

export default i18n

// 导出支持的语言列表
export const supportedLanguages = [
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文' },
  { code: 'en', name: 'English', nativeName: 'English' }
] as const

export type SupportedLanguage = (typeof supportedLanguages)[number]['code']
