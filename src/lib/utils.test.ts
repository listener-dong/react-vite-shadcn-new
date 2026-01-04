import { describe, it, expect } from 'vitest'
import { cn, getPageNumbers } from './utils'

describe('cn', () => {
  it('应该合并类名', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('应该处理条件类名', () => {
    const condition = false
    expect(cn('foo', condition && 'bar', 'baz')).toBe('foo baz')
  })

  it('应该合并 Tailwind 类名并解决冲突', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })
})

describe('getPageNumbers', () => {
  it('总页数小于等于5时应返回所有页码', () => {
    expect(getPageNumbers(1, 3)).toEqual([1, 2, 3])
    expect(getPageNumbers(2, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it('当前页靠近开始时应正确显示省略号', () => {
    expect(getPageNumbers(2, 10)).toEqual([1, 2, 3, 4, '...', 10])
  })

  it('当前页在中间时应两侧都显示省略号', () => {
    expect(getPageNumbers(5, 10)).toEqual([1, '...', 4, 5, 6, '...', 10])
  })

  it('当前页靠近结尾时应正确显示省略号', () => {
    expect(getPageNumbers(9, 10)).toEqual([1, '...', 7, 8, 9, 10])
  })
})
