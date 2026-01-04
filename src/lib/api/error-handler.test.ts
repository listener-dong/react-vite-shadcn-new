import { AxiosError, type AxiosResponse } from 'axios'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getErrorMessage, handleApiError } from './error-handler'

// Mock sonner toast
vi.mock('sonner', () => ({
  toast: {
    error: vi.fn()
  }
}))

describe('error-handler', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('handleApiError', () => {
    it('应该处理网络错误', () => {
      const error = new AxiosError('Network Error', 'ERR_NETWORK')

      handleApiError(error)

      expect(toast.error).toHaveBeenCalledWith('网络连接失败，请检查网络')
    })

    it('应该处理超时错误', () => {
      const error = new AxiosError('timeout', 'ECONNABORTED')

      handleApiError(error)

      expect(toast.error).toHaveBeenCalledWith('请求超时，请稍后再试')
    })

    it('应该处理 500 错误', () => {
      const error = new AxiosError('Internal Server Error')
      error.response = {
        status: 500,
        data: {}
      } as AxiosResponse

      handleApiError(error)

      expect(toast.error).toHaveBeenCalledWith('服务器内部错误')
    })

    it('应该使用服务器返回的错误消息', () => {
      const error = new AxiosError('Bad Request')
      error.response = {
        status: 400,
        data: { message: '自定义错误消息' }
      } as AxiosResponse

      handleApiError(error)

      expect(toast.error).toHaveBeenCalledWith('自定义错误消息')
    })

    it('不应该处理 401 错误（由拦截器处理）', () => {
      const error = new AxiosError('Unauthorized')
      error.response = {
        status: 401,
        data: {}
      } as AxiosResponse

      handleApiError(error)

      expect(toast.error).not.toHaveBeenCalled()
    })

    it('不应该处理取消的请求', () => {
      const error = new Error('canceled')
      error.name = 'CanceledError'

      handleApiError(error)

      expect(toast.error).not.toHaveBeenCalled()
    })
  })

  describe('getErrorMessage', () => {
    it('应该从 AxiosError 中提取错误消息', () => {
      const error = new AxiosError('Test Error')
      error.response = {
        status: 400,
        data: { message: '请求参数错误' }
      } as AxiosResponse

      expect(getErrorMessage(error)).toBe('请求参数错误')
    })

    it('应该从普通 Error 中提取错误消息', () => {
      const error = new Error('普通错误')

      expect(getErrorMessage(error)).toBe('普通错误')
    })

    it('应该处理未知类型的错误', () => {
      expect(getErrorMessage('string error')).toBe('未知错误')
      expect(getErrorMessage(null)).toBe('未知错误')
      expect(getErrorMessage(undefined)).toBe('未知错误')
    })
  })
})
