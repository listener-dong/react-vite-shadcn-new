/**
 * Vite 插件配置
 * 包含性能监控、构建分析等自定义插件
 */
import { type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { visualizer } from 'rollup-plugin-visualizer'
import removeConsole from 'vite-plugin-remove-console'
import {
  showBuildInfo,
  showDevServerInfo,
  showPerformanceInfo,
} from './info.ts'
import { collectBuildStats } from './utils'

/**
 * 获取插件列表
 * 根据构建命令返回相应的插件配置
 */
export function getPluginsList(command: 'serve' | 'build'): Plugin[] {
  const plugins: Plugin[] = [
    // 欢迎信息插件
    welcomePlugin(),
  ]

  // TanStack Router 插件 - 自动代码分割
  const routerPlugin = tanstackRouter({
    target: 'react',
    autoCodeSplitting: true,
  })

  // React SWC 插件 - 快速编译
  const reactPlugin = react()

  // Tailwind CSS 插件
  const tailwindPlugin = tailwindcss()

  // 添加插件（处理可能的数组返回）
  plugins.push(
    ...(Array.isArray(routerPlugin) ? routerPlugin : [routerPlugin]),
    ...(Array.isArray(reactPlugin) ? reactPlugin : [reactPlugin]),
    ...(Array.isArray(tailwindPlugin) ? tailwindPlugin : [tailwindPlugin])
  )

  // 开发环境添加性能监控插件
  if (command === 'serve') {
    plugins.push(performancePlugin())
  }

  // 生产构建添加分析和信息插件
  if (command === 'build') {
    plugins.push(
      // 移除 console 语句插件（仅生产环境）
      // 只移除 log, info, debug, trace，保留 warn 和 error 用于生产环境调试
      removeConsole({
        includes: ['log', 'info', 'debug', 'trace'],
      }) as Plugin,

      // 构建信息插件
      buildInfoPlugin(),

      // Bundle 分析插件
      visualizer({
        filename: 'reports/bundle-analysis.html',
        open: false,
        gzipSize: true,
        brotliSize: true,
        template: 'treemap', // 'treemap', 'sunburst', 'network'
      }) as Plugin // 类型断言解决兼容性问题
    )
  }

  return plugins
}

/**
 * 性能监控插件
 * 用于开发环境的性能监控和信息展示
 */
export function performancePlugin(): Plugin {
  let startTime = 0
  let isDevServer = false

  return {
    name: 'kymo-performance-monitor',

    // 构建开始时记录时间
    buildStart() {
      startTime = Date.now()
    },

    // 构建结束时显示信息
    buildEnd() {
      const buildTime = Date.now() - startTime

      if (!isDevServer) {
        // 生产构建完成
        console.log(`\n🚀 构建完成，耗时 ${buildTime}ms`)
      }
    },

    // 配置开发服务器
    configureServer(server) {
      isDevServer = true
      const originalListen = server.listen

      server.listen = function (...args) {
        const result = originalListen.apply(this, args)

        // 添加性能监控端点
        server.middlewares.use('/__dev-metrics', (_req, res) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify(
              {
                nodeVersion: process.version,
                platform: process.platform,
                arch: process.arch,
                memory: process.memoryUsage(),
                uptime: process.uptime(),
                timestamp: new Date().toISOString(),
                pid: process.pid,
              },
              null,
              2
            )
          )
        })

        // 显示开发服务器启动信息
        setTimeout(() => {
          showDevServerInfo()
          showPerformanceInfo()
        }, 100)

        return result
      }
    },
  }
}

/**
 * 构建信息插件
 * 用于生产构建时收集和显示构建统计信息
 */
export function buildInfoPlugin(): Plugin {
  let buildStartTime = 0

  return {
    name: 'kymo-build-info',

    buildStart() {
      buildStartTime = Date.now()
    },

    // 在构建完成后收集统计信息
    closeBundle() {
      const buildTime = Date.now() - buildStartTime

      // 收集构建统计信息
      setTimeout(() => {
        const buildStats = collectBuildStats(buildTime)
        showBuildInfo(buildStats)
      }, 100)
    },
  }
}

/**
 * 欢迎信息插件
 * 在开发和构建过程中显示项目信息
 */
export function welcomePlugin(): Plugin {
  return {
    name: 'kymo-welcome',

    configResolved(config) {
      // 在配置解析完成后显示项目信息
      if (config.command === 'serve') {
        console.log('\n 🔧 正在启动开发服务器...')
      } else if (config.command === 'build') {
        console.log('\n 🏗️ 正在构建生产版本...')
      }
    },
  }
}
