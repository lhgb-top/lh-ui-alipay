/**
 * lh-search 单测：端侧 logic 胶水（原生 input 载体形态）
 *
 * 防抖 / 类名 / 显隐真源在 share core/search（core 单测唯一一份在 share 仓）；
 * 这里测 alipay 端的视图状态映射与收口语义。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clampSearchInput,
  createLhSearchThrottle,
  createLhSearchViewState,
  shouldRenderCancel,
} from '../../src/components/lh-search/logic'
import { createLhSearchOptions } from '../../src/components/lh-search/lh-search'
import { LH_SEARCH_DEFAULTS, type LhSearchProps } from '../../src/components/lh-search/types'

const base: LhSearchProps = { ...LH_SEARCH_DEFAULTS }

describe('lh-search logic（原生 input 视图状态映射）', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('默认值与 LH_SEARCH_DEFAULTS 一致', () => {
    expect(LH_SEARCH_DEFAULTS.shape).toBe('round')
    expect(LH_SEARCH_DEFAULTS.clearable).toBe(true)
    expect(LH_SEARCH_DEFAULTS.disabled).toBe(false)
    expect(LH_SEARCH_DEFAULTS.readonly).toBe(false)
  })

  it('根类名带形状修饰；清除 / 取消显隐派生', () => {
    const idle = createLhSearchViewState(base, '')
    expect(idle.classes).toEqual(['lh-search', 'lh-search--round'])
    expect(idle.showClear).toBe(false)
    expect(idle.showCancel).toBe(false)

    const typing = createLhSearchViewState(base, '口红')
    expect(typing.showClear).toBe(true)

    const square = createLhSearchViewState({ ...base, shape: 'square' }, '')
    expect(square.classes).toContain('lh-search--square')

    const withCancel = createLhSearchViewState({ ...base, cancelText: '取消' }, '')
    expect(withCancel.showCancel).toBe(true)
    expect(withCancel.cancelText).toBe('取消')

    const disabled = createLhSearchViewState({ ...base, disabled: true }, '口红')
    expect(disabled.showClear).toBe(false)
    expect(disabled.classes).toContain('lh-search--disabled')

    const readonly = createLhSearchViewState({ ...base, readonly: true }, '口红')
    expect(readonly.showClear).toBe(false)
  })

  it('clampSearchInput：maxLength 0 = 不截断', () => {
    expect(clampSearchInput('1234567890', 0)).toBe('1234567890')
    expect(clampSearchInput('1234567890', 5)).toBe('12345')
  })

  it('shouldRenderCancel：非空文案才渲染', () => {
    expect(shouldRenderCancel('取消')).toBe(true)
    expect(shouldRenderCancel('')).toBe(false)
  })

  it('防抖触发器：窗口内合并 / flush 立即 / cancel 丢弃', () => {
    const emits: string[] = []
    const throttle = createLhSearchThrottle((v) => emits.push(v))
    throttle.push('a')
    throttle.push('ab')
    vi.advanceTimersByTime(300)
    expect(emits).toEqual(['ab'])

    throttle.push('abc')
    throttle.flush()
    expect(emits).toEqual(['ab', 'abc'])

    throttle.push('abcd')
    throttle.cancel()
    vi.advanceTimersByTime(1000)
    expect(emits).toEqual(['ab', 'abc'])
  })

  it('properties 默认值与 LH_SEARCH_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhSearchOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe('')
    expect(props.shape?.value).toBe('round')
    expect(props.clearable?.value).toBe(true)
    expect(props.disabled?.value).toBe(false)
    expect(props.readonly?.value).toBe(false)
    expect(props['max-length']?.value).toBe(0)
    expect(props['cancel-text']?.value).toBe('')
  })
})
