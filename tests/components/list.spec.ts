/**
 * lh-list 单测：端侧 logic 胶水（scroll-view 载体形态）
 *
 * 状态机真源在 share core/list（core 单测唯一一份在 share 仓）；
 * 这里只测 alipay 端的视图状态映射与触底门。
 */
import { describe, expect, it } from 'vitest'
import {
  buildListViewState,
  getScrollStyleText,
  shouldEmitLoad,
} from '../../src/components/lh-list/logic'
import { createLhListOptions } from '../../src/components/lh-list/lh-list'
import { LH_LIST_DEFAULTS, type LhListProps } from '../../src/components/lh-list/types'

const base: LhListProps = { ...LH_LIST_DEFAULTS }

describe('lh-list logic（scroll-view 视图状态映射）', () => {
  it('默认值与 LH_LIST_DEFAULTS 一致（properties 与单测的对齐基准）', () => {
    expect(LH_LIST_DEFAULTS.loading).toBe(false)
    expect(LH_LIST_DEFAULTS.finished).toBe(false)
    expect(LH_LIST_DEFAULTS.error).toBe(false)
    expect(LH_LIST_DEFAULTS.offset).toBe(100)
    expect(LH_LIST_DEFAULTS.immediateCheck).toBe(true)
  })

  it('根类名带状态修饰；底部三区可见性互斥', () => {
    const idle = buildListViewState(base)
    expect(idle.classes).toEqual(['lh-list'])
    expect(idle.showLoading).toBe(false)
    expect(idle.showFinished).toBe(false)
    expect(idle.showError).toBe(false)

    const loading = buildListViewState({ ...base, loading: true })
    expect(loading.classes).toContain('lh-list--loading')
    expect(loading.showLoading).toBe(true)

    const finished = buildListViewState({ ...base, finished: true })
    expect(finished.showFinished).toBe(true)
    expect(finished.finishedText).toBe('没有更多了')

    const error = buildListViewState({ ...base, error: true })
    expect(error.showError).toBe(true)
    expect(error.errorText).toBe('加载失败，点击重试')
  })

  it('error 优先于 loading / finished（share core 状态机）', () => {
    const state = buildListViewState({ ...base, error: true, loading: true, finished: true })
    expect(state.state).toBe('error')
    expect(state.showLoading).toBe(false)
  })

  it('触底门：仅 idle 放行', () => {
    expect(shouldEmitLoad('idle')).toBe(true)
    expect(shouldEmitLoad('loading')).toBe(false)
    expect(shouldEmitLoad('finished')).toBe(false)
    expect(shouldEmitLoad('error')).toBe(false)
  })

  it('滚动容器内联高度（0 = 不设定）', () => {
    expect(getScrollStyleText(260)).toBe('height: 260px;')
    expect(getScrollStyleText(0)).toBe('')
  })

  it('properties 默认值与 LH_LIST_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhListOptions().properties as Record<string, { value?: unknown }>
    expect(props.loading?.value).toBe(false)
    expect(props.offset?.value).toBe(100)
    expect(props['immediate-check']?.value).toBe(true)
    expect(props.height?.value).toBe(0)
    expect(props['empty-text']?.value).toBe('')
  })
})
