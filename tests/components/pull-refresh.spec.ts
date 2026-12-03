/**
 * lh-pull-refresh 单测：端侧 logic 胶水（页面级降级形态：受控刷新容器）
 *
 * 状态机真源在 share core/pull-refresh（core 单测唯一一份在 share 仓）；
 * 这里测 alipay 端的视图状态映射与 success 提示时序。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createLhPullRefreshViewState, LH_PULL_REFRESH_SUCCESS_MS } from '../../src/components/lh-pull-refresh/logic'
import { createLhPullRefreshOptions } from '../../src/components/lh-pull-refresh/lh-pull-refresh'
import { LH_PULL_REFRESH_DEFAULTS, type LhPullRefreshProps } from '../../src/components/lh-pull-refresh/types'

const base: LhPullRefreshProps = { ...LH_PULL_REFRESH_DEFAULTS }

describe('lh-pull-refresh logic（受控刷新容器视图状态映射）', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('默认值与 LH_PULL_REFRESH_DEFAULTS 一致', () => {
    expect(LH_PULL_REFRESH_DEFAULTS.headHeight).toBe(50)
    expect(LH_PULL_REFRESH_DEFAULTS.modelValue).toBe(false)
    expect(LH_PULL_REFRESH_DEFAULTS.disabled).toBe(false)
  })

  it('默认（idle）：不渲染头部', () => {
    const idle = createLhPullRefreshViewState(base)
    expect(idle.classes).toEqual(['lh-pull-refresh'])
    expect(idle.showHead).toBe(false)
    expect(idle.headHeight).toBe(0)
    expect(idle.ariaBusy).toBe(false)
  })

  it('loading：渲染头部 + 语言包文案 + 吸附高度', () => {
    const loading = createLhPullRefreshViewState({ ...base, modelValue: true, headHeight: 60 })
    expect(loading.classes).toContain('lh-pull-refresh--loading')
    expect(loading.showHead).toBe(true)
    expect(loading.headHeight).toBe(60)
    expect(loading.headText).toBe('正在刷新…')
    expect(loading.ariaBusy).toBe(true)
  })

  it('success 标志：短暂提示 + 语言包文案', () => {
    const success = createLhPullRefreshViewState(base, true)
    expect(success.classes).toContain('lh-pull-refresh--success')
    expect(success.showHead).toBe(true)
    expect(success.headText).toBe('刷新成功')
    expect(success.ariaBusy).toBe(false)
  })

  it('自定义文案优先于语言包兜底', () => {
    const loading = createLhPullRefreshViewState({ ...base, modelValue: true, loadingText: '转圈中' })
    expect(loading.headText).toBe('转圈中')
    const success = createLhPullRefreshViewState({ ...base, successText: '好了' }, true)
    expect(success.headText).toBe('好了')
  })

  it('properties 默认值与 LH_PULL_REFRESH_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhPullRefreshOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(false)
    expect(props['head-height']?.value).toBe(50)
    expect(props.disabled?.value).toBe(false)
    expect(props['loading-text']?.value).toBe('')
  })

  it('success 停留时长为 500ms', () => {
    expect(LH_PULL_REFRESH_SUCCESS_MS).toBe(500)
  })
})
