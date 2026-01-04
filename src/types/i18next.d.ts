// i18next 类型扩展
// 由于使用动态加载语言包，这里不进行严格的 key 类型检查
// i18n-ally 插件会在开发时提供 key 校验
import 'i18next'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    returnNull: false
  }
}
