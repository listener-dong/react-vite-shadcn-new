/**
 * 项目信息展示工具
 * 用于显示开发服务器启动和构建完成的欢迎信息
 */
import { join, dirname } from 'path'
import { readFileSync } from 'fs'
import gradient from 'gradient-string'
import { fileURLToPath } from 'url'
import { graph } from './graph'

const filename = fileURLToPath(import.meta.url)
const dirName = dirname(filename)
const projectRoot = join(dirName, '..')

// 项目信息接口
interface ProjectInfo {
  name: string
  version: string
  description: string
}

// 构建统计信息接口
interface BuildStats {
  buildTime?: number
  totalSize?: number
  gzipSize?: number
  chunkCount?: number
  outputDir?: string
}

/**
 * 获取项目信息
 */
function getProjectInfo(): ProjectInfo {
  try {
    const packageJson = JSON.parse(
      readFileSync(join(projectRoot, 'package.json'), 'utf8')
    )
    return {
      name: packageJson.name || 'kymo-admin',
      version: packageJson.version || '1.0.0',
      description: packageJson.description || 'Kymo Admin 后台管理系统',
    }
  } catch (_error) {
    return {
      name: 'kymo-admin',
      version: '1.0.0',
      description: 'Kymo Admin 后台管理系统',
    }
  }
}

/**
 * 格式化文件大小
 */
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 格式化时间
 */
function formatTime(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(2)}s`
}

/**
 * 显示开发服务器启动信息
 */
export function showDevServerInfo(): void {
  console.log(gradient(['cyan', 'green'])(graph))

  const projectInfo = getProjectInfo()

  const welcomeMessage = gradient(['cyan', 'magenta']).multiline(
    [
      `🎉 欢迎使用 ${projectInfo.name} 开发环境！`,
      `📦 版本: ${projectInfo.version}`,
      `🚀 ${projectInfo.description}`,
      '',
      '📚 贴心的保姆级文档正在准备中...',
      '🌐 http://kymo-admin.cn （开发中...）',
      '',
    ].join('\n')
  )

  console.log('\n' + welcomeMessage + '\n')
}

/**
 * 显示构建完成信息
 */
export function showBuildInfo(buildStats: BuildStats = {}): void {
  const projectInfo = getProjectInfo()
  const {
    buildTime = 0,
    totalSize = 0,
    gzipSize = 0,
    chunkCount = 0,
    outputDir = 'dist',
  } = buildStats

  const successMessage = gradient(['green', 'yellow']).multiline(
    [
      `🎉 ${projectInfo.name} 构建完成！`,
      `📦 版本: ${projectInfo.version}`,
      `✨ 构建成功，准备部署！`,
      '',
      '📊 构建统计:',
      `   ⏱️  总耗时: ${formatTime(buildTime)}`,
      `   📁 输出目录: ${outputDir}`,
      `   📦 总文件大小: ${formatFileSize(totalSize)}`,
      `   �️计  Gzip 压缩后: ${formatFileSize(gzipSize)}`,
      `   🧩 代码块数量: ${chunkCount}`,
      '',
      '🚀 部署提示:',
      '   • 文件已优化并压缩',
      '   • 支持现代浏览器',
      '   • 建议使用 HTTPS 部署',
    ].join('\n')
  )

  console.log('\n' + successMessage + '\n')

  // 显示部署建议
  console.log(gradient(['blue', 'purple'])('📋 部署建议:'))
  console.log('   1. 上传 dist 目录到服务器')
  console.log('   2. 配置 Web 服务器支持 SPA 路由')
  console.log('   3. 启用 Gzip 压缩以获得更好性能')
  console.log('   4. 配置适当的缓存策略')
  console.log('')
}

/**
 * 显示性能监控信息
 */
export function showPerformanceInfo(): void {
  const memUsage = process.memoryUsage()
  const memUsedMB = Math.round(memUsage.heapUsed / 1024 / 1024)

  console.log(gradient(['cyan', 'green'])('📊 性能监控信息:'))
  console.log(`   💾 内存使用: ${memUsedMB}MB`)
  console.log(`   🖥️  平台: ${process.platform} ${process.arch}`)
  console.log(`   🟢 Node.js: ${process.version}`)
  console.log(`   ⏰ 运行时间: ${Math.round(process.uptime())}s`)
  console.log('')
}
