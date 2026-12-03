/**
 * lh-index-bar 单测：端侧 logic 胶水（scroll-view 锚点定位形态）
 *
 * scroll-spy / 触摸换算真源在 share core/index-bar（core 单测唯一一份在
 * share 仓）；这里测 alipay 端的视图状态映射与侧栏索引项构建。
 */
import { describe, expect, it } from 'vitest'
import {
  anchorIdOf,
  buildIndexItems,
  createLhIndexBarViewState,
} from '../../src/components/lh-index-bar/logic'
import { createLhIndexBarOptions } from '../../src/components/lh-index-bar/lh-index-bar'
import { createLhIndexBarGroupOptions } from '../../src/components/lh-index-bar-group/lh-index-bar-group'
import { createLhIndexBarItemOptions } from '../../src/components/lh-index-bar-item/lh-index-bar-item'
import { LH_INDEX_BAR_DEFAULTS } from '../../src/components/lh-index-bar/types'

describe('lh-index-bar logic（锚点定位视图状态映射）', () => {
  it('默认值与 LH_INDEX_BAR_DEFAULTS 一致', () => {
    expect(LH_INDEX_BAR_DEFAULTS.sticky).toBe(true)
    expect(LH_INDEX_BAR_DEFAULTS.stickyOffsetTop).toBe(0)
    expect(LH_INDEX_BAR_DEFAULTS.highlightColor).toBe('')
  })

  it('默认（未传 indexList）：A-Z 26 项 + 侧栏可见', () => {
    const view = createLhIndexBarViewState({ ...LH_INDEX_BAR_DEFAULTS })
    expect(view.sidebarVisible).toBe(true)
    expect(view.indexItems).toHaveLength(26)
    expect(view.indexItems[0].key).toBe('A')
    expect(view.indexItems[25].key).toBe('Z')
    expect(view.indexItems[0].classes).toEqual(['lh-index-bar__index'])
    expect(view.toastVisible).toBe(false)
    expect(view.scrollIntoView).toBe('')
  })

  it('空 indexList：无侧栏', () => {
    const view = createLhIndexBarViewState({ ...LH_INDEX_BAR_DEFAULTS, indexList: [] })
    expect(view.sidebarVisible).toBe(false)
    expect(view.indexItems).toEqual([])
  })

  it('自定义 indexList 渲染对应项', () => {
    const view = createLhIndexBarViewState({ ...LH_INDEX_BAR_DEFAULTS, indexList: ['一', '二'] })
    expect(view.indexItems.map((i) => i.key)).toEqual(['一', '二'])
  })

  it('激活索引：侧栏项加修饰 + scrollIntoView 锚点 id', () => {
    const view = createLhIndexBarViewState(
      { ...LH_INDEX_BAR_DEFAULTS, indexList: ['A', 'B', 'C'] },
      'B',
    )
    expect(view.indexItems[1].classes).toContain('lh-index-bar__index--active')
    expect(view.indexItems[0].classes).not.toContain('lh-index-bar__index--active')
    expect(view.scrollIntoView).toBe(anchorIdOf('B'))
    expect(anchorIdOf('Z')).toBe('lh-index-anchor-Z')
  })

  it('highlightColor：激活项带内联色样式文本', () => {
    const view = createLhIndexBarViewState(
      { ...LH_INDEX_BAR_DEFAULTS, indexList: ['A'], highlightColor: '#f00' },
      'A',
    )
    expect(view.indexItems[0].styleText).toBe('color: #f00;')
    const idle = createLhIndexBarViewState(
      { ...LH_INDEX_BAR_DEFAULTS, indexList: ['A'], highlightColor: '#f00' },
      'B',
    )
    expect(idle.indexItems[0].styleText).toBe('')
  })

  it('sticky=false：根类名无吸顶修饰', () => {
    const flat = createLhIndexBarViewState({ ...LH_INDEX_BAR_DEFAULTS, sticky: false })
    expect(flat.classes).toEqual(['lh-index-bar'])
    const sticky = createLhIndexBarViewState({ ...LH_INDEX_BAR_DEFAULTS })
    expect(sticky.classes).toContain('lh-index-bar--sticky')
  })

  it('buildIndexItems：激活命中随 active 变化', () => {
    const props = { ...LH_INDEX_BAR_DEFAULTS, indexList: ['A', 'B'] }
    const first = buildIndexItems(props, ['A', 'B'], 'A')
    const second = buildIndexItems(props, ['A', 'B'], 'B')
    expect(first[0].classes).toContain('lh-index-bar__index--active')
    expect(second[0].classes).not.toContain('lh-index-bar__index--active')
    expect(second[1].classes).toContain('lh-index-bar__index--active')
  })

  it('properties 默认值与 LH_INDEX_BAR_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhIndexBarOptions().properties as Record<string, { value?: unknown }>
    expect(props.sticky?.value).toBe(true)
    expect(props['sticky-offset-top']?.value).toBe(0)
    expect(props['highlight-color']?.value).toBe('')
    expect(props['index-list']?.value).toBe(null)
  })

  it('子件 properties 默认值（group index 空串 / item disabled 默认 false）', () => {
    const groupProps = createLhIndexBarGroupOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(groupProps.index?.value).toBe('')
    const itemProps = createLhIndexBarItemOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(itemProps.disabled?.value).toBe(false)
  })
})
