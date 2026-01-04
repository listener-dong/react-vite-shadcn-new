import type {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig
} from 'axios'
import { useAuthStore } from '@/stores/auth-store'
import { handleApiError } from './error-handler'

// 存储正在进行的请求，用于去重
const pendingRequests = new Map<string, AbortController>()

/**
 * 生成请求的唯一标识
 */
function generateRequestKey(config: InternalAxiosRequestConfig): string {
  const { method, url, params, data } = config
  return `${method}:${url}:${JSON.stringify(params)}:${JSON.stringify(data)}`
}

/**
 * 添加请求到 pending 列表，如果已存在则取消之前的请求
 */
function addPendingRequest(config: InternalAxiosRequestConfig): void {
  const requestKey = generateRequestKey(config)

  // 如果已存在相同请求，取消之前的
  if (pendingRequests.has(requestKey)) {
    const controller = pendingRequests.get(requestKey)
    controller?.abort()
    pendingRequests.delete(requestKey)
  }

  // 创建新的 AbortController
  const controller = new AbortController()
  config.signal = controller.signal
  pendingRequests.set(requestKey, controller)
}

/**
 * 从 pending 列表移除请求
 */
function removePendingRequest(config: InternalAxiosRequestConfig): void {
  const requestKey = generateRequestKey(config)
  pendingRequests.delete(requestKey)
}

/**
 * 是否正在刷新 token
 */
let isRefreshing = false
/**
 * 等待 token 刷新的请求队列
 */
let refreshSubscribers: Array<(token: string) => void> = []

/**
 * 通知所有等待的请求
 */
function onTokenRefreshed(token: string): void {
  refreshSubscribers.forEach((callback) => callback(token))
  refreshSubscribers = []
}

/**
 * 添加请求到等待队列
 */
function addRefreshSubscriber(callback: (token: string) => void): void {
  refreshSubscribers.push(callback)
}

/**
 * 设置请求和响应拦截器
 */
export function setupInterceptors(instance: AxiosInstance): void {
  // 请求拦截器
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // 请求去重
      addPendingRequest(config)

      // 自动注入 token
      const { auth } = useAuthStore.getState()
      if (auth.accessToken) {
        config.headers.Authorization = `Bearer ${auth.accessToken}`
      }

      return config
    },
    (error: AxiosError) => {
      return Promise.reject(error)
    }
  )

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // 移除已完成的请求
      removePendingRequest(response.config)
      return response
    },
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean
      }

      // 移除失败的请求
      if (originalRequest) {
        removePendingRequest(originalRequest)
      }

      // 如果是取消的请求，不处理
      if (error.name === 'CanceledError') {
        return Promise.reject(error)
      }

      // 401 错误：尝试刷新 token
      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry
      ) {
        if (isRefreshing) {
          // 如果正在刷新，将请求加入队列
          return new Promise((resolve) => {
            addRefreshSubscriber((token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(instance(originalRequest))
            })
          })
        }

        originalRequest._retry = true
        isRefreshing = true

        try {
          const { auth } = useAuthStore.getState()
          // 调用刷新 token 的 API（需要根据实际 API 实现）
          const response = await instance.post<{ accessToken: string }>(
            '/auth/refresh',
            {
              refreshToken: auth.accessToken // 实际项目中应该用 refreshToken
            }
          )

          const newToken = response.data.accessToken
          auth.setAccessToken(newToken)

          // 通知所有等待的请求
          onTokenRefreshed(newToken)

          // 重试原请求
          originalRequest.headers.Authorization = `Bearer ${newToken}`
          return instance(originalRequest)
        } catch (refreshError) {
          // 刷新失败，清除认证状态
          const { auth } = useAuthStore.getState()
          auth.reset()
          // 可以在这里重定向到登录页
          window.location.href = '/sign-in'
          return Promise.reject(refreshError)
        } finally {
          isRefreshing = false
        }
      }

      // 统一错误处理
      handleApiError(error)

      return Promise.reject(error)
    }
  )
}

/**
 * 取消所有正在进行的请求
 */
export function cancelAllRequests(): void {
  pendingRequests.forEach((controller) => {
    controller.abort()
  })
  pendingRequests.clear()
}

/**
 * 取消指定的请求
 */
export function cancelRequest(
  method: string,
  url: string,
  params?: unknown,
  data?: unknown
): void {
  const requestKey = `${method}:${url}:${JSON.stringify(params)}:${JSON.stringify(data)}`
  const controller = pendingRequests.get(requestKey)
  if (controller) {
    controller.abort()
    pendingRequests.delete(requestKey)
  }
}
