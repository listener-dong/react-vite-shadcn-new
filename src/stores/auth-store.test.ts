import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuthStore } from './auth-store'

// Mock cookies
vi.mock('@/lib/cookies', () => ({
  getCookie: vi.fn(() => null),
  setCookie: vi.fn(),
  removeCookie: vi.fn()
}))

describe('auth-store', () => {
  beforeEach(() => {
    // 重置 store 状态
    useAuthStore.getState().auth.reset()
  })

  describe('初始状态', () => {
    it('应该有初始的空状态', () => {
      const { auth } = useAuthStore.getState()
      expect(auth.user).toBeNull()
      expect(auth.accessToken).toBe('')
    })
  })

  describe('setUser', () => {
    it('应该正确设置用户', () => {
      const { auth } = useAuthStore.getState()
      const testUser = {
        accountNo: '123',
        email: 'test@example.com',
        role: ['admin'],
        exp: Date.now() + 3600000
      }

      auth.setUser(testUser)

      expect(useAuthStore.getState().auth.user).toEqual(testUser)
    })

    it('应该能够清除用户', () => {
      const { auth } = useAuthStore.getState()
      auth.setUser({
        accountNo: '123',
        email: 'test@example.com',
        role: ['admin'],
        exp: Date.now()
      })

      auth.setUser(null)

      expect(useAuthStore.getState().auth.user).toBeNull()
    })
  })

  describe('setAccessToken', () => {
    it('应该正确设置 accessToken', () => {
      const { auth } = useAuthStore.getState()
      const token = 'test-token-123'

      auth.setAccessToken(token)

      expect(useAuthStore.getState().auth.accessToken).toBe(token)
    })
  })

  describe('resetAccessToken', () => {
    it('应该重置 accessToken 为空字符串', () => {
      const { auth } = useAuthStore.getState()
      auth.setAccessToken('some-token')

      auth.resetAccessToken()

      expect(useAuthStore.getState().auth.accessToken).toBe('')
    })
  })

  describe('reset', () => {
    it('应该重置所有认证状态', () => {
      const { auth } = useAuthStore.getState()
      auth.setUser({
        accountNo: '123',
        email: 'test@example.com',
        role: ['admin'],
        exp: Date.now()
      })
      auth.setAccessToken('some-token')

      auth.reset()

      const state = useAuthStore.getState()
      expect(state.auth.user).toBeNull()
      expect(state.auth.accessToken).toBe('')
    })
  })
})
