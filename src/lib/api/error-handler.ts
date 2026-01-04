import { AxiosError } from 'axios'
import { toast } from 'sonner'

/**
 * API 错误响应结构
 */
interface ApiErrorResponse {
  message?: string
  title?: string
  error?: string
  statusCode?: number
}

/**
 * HTTP 状态码对应的错误消息
 */
const HTTP_ERROR_MESSAGES: Record<number, string> = {
  400: '请求参数错误',
  401: '未授权，请重新登录',
  403: '拒绝访问',
  404: '请求的资源不存在',
  405: '请求方法不允许',
  408: '请求超时',
  429: '请求过于频繁，请稍后再试',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时'
}

/**
 * 统一处理 API 错误
 */
export function handleApiError(error: unknown): void {
  // 开发环境下打印错误
  if (import.meta.env.DEV) {
    console.error('[API Error]', error)
  }

  let errorMessage = '请求失败，请稍后再试'

  // 处理取消的请求
  if (error instanceof Error && error.name === 'CanceledError') {
    return // 取消的请求不显示错误
  }

  // 处理 Axios 错误
  if (error instanceof AxiosError) {
    const { response, code } = error

    // 网络错误
    if (code === 'ERR_NETWORK') {
      errorMessage = '网络连接失败，请检查网络'
      toast.error(errorMessage)
      return
    }

    // 超时错误
    if (code === 'ECONNABORTED') {
      errorMessage = '请求超时，请稍后再试'
      toast.error(errorMessage)
      return
    }

    if (response) {
      const { status, data } = response
      const responseData = data as ApiErrorResponse

      // 优先使用服务器返回的错误消息
      errorMessage =
        responseData?.message ||
        responseData?.title ||
        responseData?.error ||
        HTTP_ERROR_MESSAGES[status] ||
        `请求失败 (${status})`

      // 401 错误由拦截器处理，这里不重复提示
      if (status === 401) {
        return
      }
    }

    toast.error(errorMessage)
    return
  }

  // 处理其他类型的错误
  if (error instanceof Error) {
    errorMessage = error.message || errorMessage
  }

  toast.error(errorMessage)
}

/**
 * 从错误中提取错误消息
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const responseData = error.response?.data as ApiErrorResponse | undefined
    return (
      responseData?.message ||
      responseData?.title ||
      responseData?.error ||
      error.message ||
      '未知错误'
    )
  }

  if (error instanceof Error) {
    return error.message
  }

  return '未知错误'
}
