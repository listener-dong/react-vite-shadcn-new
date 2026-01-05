import { AxiosError, type AxiosResponse } from 'axios'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { handleServerError } from './handle-server-error'

// Mock sonner toast
vi.mock('sonner', () => ({
  toast: {
    error: vi.fn()
  }
}))

// Mock console.log
vi.spyOn(console, 'log').mockImplementation(() => {})

describe('handleServerError', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('应该显示默认错误消息', () => {
    const error = new Error('Some error')

    handleServerError(error)

    expect(toast.error).toHaveBeenCalledWith('Something went wrong!')
  })

  it('应该处理 204 状态码', () => {
    const error = { status: 204 }

    handleServerError(error)

    expect(toast.error).toHaveBeenCalledWith('Content not found.')
  })

  it('应该处理字符串类型的 204 状态码', () => {
    const error = { status: '204' }

    handleServerError(error)

    expect(toast.error).toHaveBeenCalledWith('Content not found.')
  })

  it('应该从 AxiosError 响应中提取 title', () => {
    const error = new AxiosError('Bad Request')
    error.response = {
      status: 400,
      data: { title: '请求参数错误' }
    } as AxiosResponse

    handleServerError(error)

    expect(toast.error).toHaveBeenCalledWith('请求参数错误')
  })

  it('应该处理没有 title 的 AxiosError', () => {
    const error = new AxiosError('Bad Request')
    error.response = {
      status: 400,
      data: {}
    } as AxiosResponse

    handleServerError(error)

    // 当 title 是 undefined 时，toast.error 会被调用
    expect(toast.error).toHaveBeenCalled()
  })

  it('应该处理 null 值', () => {
    handleServerError(null)

    expect(toast.error).toHaveBeenCalledWith('Something went wrong!')
  })

  it('应该处理 undefined 值', () => {
    handleServerError(undefined)

    expect(toast.error).toHaveBeenCalledWith('Something went wrong!')
  })

  it('应该处理非对象类型', () => {
    handleServerError('string error')

    expect(toast.error).toHaveBeenCalledWith('Something went wrong!')
  })

  it('应该记录错误到控制台', () => {
    const error = new Error('Test error')

    handleServerError(error)

    expect(console.log).toHaveBeenCalledWith(error)
  })
})
