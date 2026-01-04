import axios from 'axios'
import { setupInterceptors } from './interceptors'

/**
 * 创建 axios 实例
 * baseURL 从环境变量 VITE_API_BASE_URL 读取
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 设置拦截器
setupInterceptors(apiClient)
