import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getCookie, removeCookie, setCookie } from './cookies'

describe('cookies', () => {
  // 保存原始的 document.cookie
  let originalCookie: string

  beforeEach(() => {
    // 保存原始 cookie
    originalCookie = document.cookie

    // 清空所有 cookie
    document.cookie.split(';').forEach((c) => {
      const eqPos = c.indexOf('=')
      const name = eqPos > -1 ? c.substring(0, eqPos).trim() : c.trim()
      if (name) {
        document.cookie = `${name}=; path=/; max-age=0`
      }
    })
  })

  afterEach(() => {
    // 恢复原始 cookie
    if (originalCookie) {
      originalCookie.split(';').forEach((c) => {
        const trimmed = c.trim()
        if (trimmed) {
          document.cookie = trimmed
        }
      })
    }
  })

  describe('setCookie', () => {
    it('应该设置 cookie', () => {
      setCookie('test_key', 'test_value')

      expect(document.cookie).toContain('test_key=test_value')
    })

    it('应该使用自定义的 max-age', () => {
      const customMaxAge = 3600
      setCookie('custom_age', 'value', customMaxAge)

      expect(document.cookie).toContain('custom_age=value')
    })
  })

  describe('getCookie', () => {
    it('应该获取已存在的 cookie', () => {
      document.cookie = 'existing_key=existing_value'

      const value = getCookie('existing_key')

      expect(value).toBe('existing_value')
    })

    it('应该对不存在的 cookie 返回 undefined', () => {
      const value = getCookie('non_existent_key')

      expect(value).toBeUndefined()
    })

    it('应该正确处理多个 cookie', () => {
      document.cookie = 'first=1'
      document.cookie = 'second=2'
      document.cookie = 'third=3'

      expect(getCookie('first')).toBe('1')
      expect(getCookie('second')).toBe('2')
      expect(getCookie('third')).toBe('3')
    })
  })

  describe('removeCookie', () => {
    it('应该移除已存在的 cookie', () => {
      document.cookie = 'to_remove=value'
      expect(getCookie('to_remove')).toBe('value')

      removeCookie('to_remove')

      // Cookie 被设置为过期
      expect(getCookie('to_remove')).toBeUndefined()
    })

    it('移除不存在的 cookie 不应该报错', () => {
      expect(() => removeCookie('non_existent')).not.toThrow()
    })
  })

  describe('SSR 环境', () => {
    it('getCookie 在没有 document 时应该返回 undefined', () => {
      const originalDocument = globalThis.document
      // @ts-expect-error - 模拟 SSR 环境
      delete globalThis.document

      const result = getCookie('test')

      expect(result).toBeUndefined()

      // 恢复 document
      globalThis.document = originalDocument
    })

    it('setCookie 在没有 document 时不应该报错', () => {
      const originalDocument = globalThis.document
      // @ts-expect-error - 模拟 SSR 环境
      delete globalThis.document

      expect(() => setCookie('test', 'value')).not.toThrow()

      // 恢复 document
      globalThis.document = originalDocument
    })

    it('removeCookie 在没有 document 时不应该报错', () => {
      const originalDocument = globalThis.document
      // @ts-expect-error - 模拟 SSR 环境
      delete globalThis.document

      expect(() => removeCookie('test')).not.toThrow()

      // 恢复 document
      globalThis.document = originalDocument
    })
  })
})
