import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { cn, getPageNumbers, sleep } from './utils'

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

describe('sleep', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('默认应该等待 1000ms', async () => {
    const promise = sleep()

    // 等待 999ms，promise 应该还没有 resolve
    vi.advanceTimersByTime(999)
    let resolved = false
    promise.then(() => {
      resolved = true
    })

    // 使用 await 来等待微任务
    await Promise.resolve()
    expect(resolved).toBe(false)

    // 再等待 1ms，promise 应该 resolve
    vi.advanceTimersByTime(1)
    await Promise.resolve()
    expect(resolved).toBe(true)
  })

  it('应该接受自定义的等待时间', async () => {
    const promise = sleep(500)

    vi.advanceTimersByTime(499)
    let resolved = false
    promise.then(() => {
      resolved = true
    })

    await Promise.resolve()
    expect(resolved).toBe(false)

    vi.advanceTimersByTime(1)
    await Promise.resolve()
    expect(resolved).toBe(true)
  })

  it('应该返回 Promise', () => {
    const result = sleep(100)
    expect(result).toBeInstanceOf(Promise)
  })
})
