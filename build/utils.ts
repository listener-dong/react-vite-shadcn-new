/**
 * 构建工具函数
 * 包含构建统计、文件处理等工具函数
 */
import { join } from 'path'
import { existsSync, statSync, readdirSync } from 'fs'

/**
 * 构建统计信息接口
 */
export interface BuildStats {
  buildTime: number
  totalSize?: number
  gzipSize?: number
  chunkCount?: number
  outputDir?: string
}

/**
 * 收集构建统计信息
 * @param buildTime 构建耗时（毫秒）
 * @returns 构建统计信息对象
 */
export function collectBuildStats(buildTime: number): BuildStats {
  const distPath = join(process.cwd(), 'dist')

  // 如果 dist 目录不存在，返回基本信息
  if (!existsSync(distPath)) {
    return {
      buildTime,
      totalSize: 0,
      gzipSize: 0,
      chunkCount: 0,
      outputDir: 'dist',
    }
  }

  let totalSize = 0
  let chunkCount = 0
  let gzipSize = 0

  try {
    // 递归计算文件大小
    function calculateDirSize(dirPath: string): void {
      const files = readdirSync(dirPath)

      for (const file of files) {
        const filePath = join(dirPath, file)
        const stats = statSync(filePath)

        if (stats.isDirectory()) {
          // 递归处理子目录
          calculateDirSize(filePath)
        } else {
          // 累加文件大小
          totalSize += stats.size

          // 统计代码块数量（JS/CSS 文件）
          if (file.endsWith('.js') || file.endsWith('.css')) {
            chunkCount++
          }

          // 估算 gzip 压缩后大小
          if (
            file.endsWith('.js') ||
            file.endsWith('.css') ||
            file.endsWith('.html')
          ) {
            // 文本文件压缩率约 65-70%，所以压缩后大小约为原大小的 30-35%
            gzipSize += Math.round(stats.size * 0.35)
          } else {
            // 其他文件（图片、字体等）压缩效果有限
            gzipSize += stats.size
          }
        }
      }
    }

    // 开始计算
    calculateDirSize(distPath)

    return {
      buildTime,
      totalSize,
      gzipSize,
      chunkCount,
      outputDir: 'dist',
    }
  } catch (error: unknown) {
    console.warn('⚠️ 无法收集构建统计信息:', error)
    return {
      buildTime,
      totalSize: 0,
      gzipSize: 0,
      chunkCount: 0,
      outputDir: 'dist',
    }
  }
}
