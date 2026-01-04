import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sleep(ms: number = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 生成带省略号的分页页码
 * @param currentPage - 当前页码（从 1 开始）
 * @param totalPages - 总页数
 * @returns 页码数组和省略号字符串
 *
 * 示例:
 * - 小数据集（≤5 页）: [1, 2, 3, 4, 5]
 * - 靠近开头: [1, 2, 3, 4, '...', 10]
 * - 在中间: [1, '...', 4, 5, 6, '...', 10]
 * - 靠近结尾: [1, '...', 7, 8, 9, 10]
 */
export function getPageNumbers(currentPage: number, totalPages: number) {
  const maxVisiblePages = 5 // 最大可见页码按钮数量
  const rangeWithDots = []

  if (totalPages <= maxVisiblePages) {
    // 如果总页数不超过 5，显示所有页码
    for (let i = 1; i <= totalPages; i++) {
      rangeWithDots.push(i)
    }
  } else {
    // 始终显示第一页
    rangeWithDots.push(1)

    if (currentPage <= 3) {
      // 靠近开头: [1] [2] [3] [4] ... [10]
      for (let i = 2; i <= 4; i++) {
        rangeWithDots.push(i)
      }
      rangeWithDots.push('...', totalPages)
    } else if (currentPage >= totalPages - 2) {
      // 靠近结尾: [1] ... [7] [8] [9] [10]
      rangeWithDots.push('...')
      for (let i = totalPages - 3; i <= totalPages; i++) {
        rangeWithDots.push(i)
      }
    } else {
      // 在中间: [1] ... [4] [5] [6] ... [10]
      rangeWithDots.push('...')
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        rangeWithDots.push(i)
      }
      rangeWithDots.push('...', totalPages)
    }
  }

  return rangeWithDots
}
