import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useDialogState from './use-dialog-state'

describe('useDialogState', () => {
  describe('初始状态', () => {
    it('默认初始值应该为 null', () => {
      const { result } = renderHook(() => useDialogState())

      expect(result.current[0]).toBeNull()
    })

    it('应该接受自定义初始值', () => {
      const { result } = renderHook(() => useDialogState('approve'))

      expect(result.current[0]).toBe('approve')
    })

    it('应该接受 boolean 类型的初始值', () => {
      const { result } = renderHook(() => useDialogState<boolean>(true))

      expect(result.current[0]).toBe(true)
    })
  })

  describe('setOpen', () => {
    it('应该设置新的状态值', () => {
      const { result } = renderHook(() =>
        useDialogState<'approve' | 'reject'>()
      )

      act(() => {
        result.current[1]('approve')
      })

      expect(result.current[0]).toBe('approve')
    })

    it('应该切换到不同的状态值', () => {
      const { result } = renderHook(() =>
        useDialogState<'approve' | 'reject'>()
      )

      act(() => {
        result.current[1]('approve')
      })
      expect(result.current[0]).toBe('approve')

      act(() => {
        result.current[1]('reject')
      })
      expect(result.current[0]).toBe('reject')
    })

    it('相同值应该切换为 null（toggle 行为）', () => {
      const { result } = renderHook(() =>
        useDialogState<'approve' | 'reject'>()
      )

      // 设置为 approve
      act(() => {
        result.current[1]('approve')
      })
      expect(result.current[0]).toBe('approve')

      // 再次设置为 approve，应该变成 null
      act(() => {
        result.current[1]('approve')
      })
      expect(result.current[0]).toBeNull()
    })

    it('设置为 null 应该清除状态', () => {
      const { result } = renderHook(() =>
        useDialogState<'approve' | 'reject'>('approve')
      )

      expect(result.current[0]).toBe('approve')

      act(() => {
        result.current[1](null)
      })

      expect(result.current[0]).toBeNull()
    })

    it('连续 null 应该保持 null（不 toggle）', () => {
      const { result } = renderHook(() =>
        useDialogState<'approve' | 'reject'>()
      )

      expect(result.current[0]).toBeNull()

      act(() => {
        result.current[1](null)
      })

      expect(result.current[0]).toBeNull()
    })
  })

  describe('boolean 类型', () => {
    it('应该正确处理 boolean 值', () => {
      const { result } = renderHook(() => useDialogState<boolean>())

      act(() => {
        result.current[1](true)
      })
      expect(result.current[0]).toBe(true)

      act(() => {
        result.current[1](false)
      })
      expect(result.current[0]).toBe(false)

      // toggle: false 再次设置为 false 应该变成 null
      act(() => {
        result.current[1](false)
      })
      expect(result.current[0]).toBeNull()
    })
  })
})
