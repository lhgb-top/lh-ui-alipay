/**
 * lh-collapse 逻辑层单测（share core collapse 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_COLLAPSE_DEFAULTS,
  buildCollapseItems,
  buildCollapseViewState,
  getActiveKeys,
  getCollapseClasses,
  toggleCollapseItem,
} from '../../src/components/lh-collapse/logic'
import type { LhCollapseItem, LhCollapseProps } from '../../src/components/lh-collapse/logic'
import type { LhCollapseKey } from '../../src/components/lh-collapse/types'

const items: LhCollapseItem[] = [
  { name: 'profile', title: '概况', content: '概况内容' },
  { name: 'order', title: '订单', disabled: true, content: '订单内容' },
  { name: 'log', title: '日志', content: '日志内容' },
]

const base: LhCollapseProps = { ...LH_COLLAPSE_DEFAULTS, items }

describe('lh-collapse logic', () => {
  it('默认值与 LH_COLLAPSE_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_COLLAPSE_DEFAULTS.activeNames).toBeUndefined()
    expect(LH_COLLAPSE_DEFAULTS.accordion).toBe(false)
    expect(LH_COLLAPSE_DEFAULTS.items).toEqual([])
  })

  it('根类名只有 share styles 存在的 lh-collapse（accordion 无对应 BEM，不自造）', () => {
    expect(getCollapseClasses()).toEqual(['lh-collapse'])
  })

  it('受控模式：activeNames 归一为键集合（share normalizeActiveKeys 真源）', () => {
    expect(getActiveKeys({ ...base, activeNames: 'order' })).toEqual(['order'])
    expect(getActiveKeys({ ...base, activeNames: ['profile', 'log'] })).toEqual(['profile', 'log'])
    expect(getActiveKeys({ ...base, activeNames: [] })).toEqual([])
  })

  it('非受控模式：未传 activeNames 时回落内部状态', () => {
    expect(getActiveKeys(base, ['log'])).toEqual(['log'])
    expect(getActiveKeys(base, [])).toEqual([])
    // 受控值优先于内部状态
    expect(getActiveKeys({ ...base, activeNames: 'profile' }, ['log'])).toEqual(['profile'])
  })

  it('预计算面板视图可直接喂 setData：展开态与 share getCollapseItemClassNames 类名', () => {
    const panels = buildCollapseItems({ ...base, activeNames: ['log'] })
    expect(panels).toHaveLength(3)
    expect(panels[0].key).toBe('profile')
    expect(panels[0].expanded).toBe(false)
    expect(panels[0].classes).toBe('lh-collapse__item')
    expect(panels[1].disabled).toBe(true)
    expect(panels[1].classes).toContain('lh-collapse__item--disabled')
    expect(panels[2].expanded).toBe(true)
    expect(panels[2].classes).toContain('lh-collapse__item--active')
    // 纯数据形态：无函数 / 无 Date
    panels.forEach((panel) => {
      expect(typeof panel.title).toBe('string')
      expect(typeof panel.classes).toBe('string')
      expect(typeof panel.key).toBe('string')
    })
  })

  it('title / content 归一为字符串（undefined → 空串），number 名字转字符串 key', () => {
    const panels = buildCollapseItems({
      ...base,
      items: [{ name: 1, content: undefined }, { name: 2, title: '二号' }],
    })
    expect(panels[0].key).toBe('1')
    expect(panels[0].title).toBe('')
    expect(panels[0].content).toBe('')
    expect(panels[1].name).toBe(2)
    expect(panels[1].key).toBe('2')
    expect(panels[1].content).toBe('')
  })

  it('常规切换：数组增删（share toggleCollapseKey 真源）', () => {
    const props = { ...base, activeNames: ['profile'] }
    // 展开新面板
    expect(toggleCollapseItem(props, undefined, 'log').activeKeys).toEqual(['profile', 'log'])
    expect(toggleCollapseItem(props, undefined, 'log').expanded).toBe(true)
    // 收起已展开面板
    expect(toggleCollapseItem(props, undefined, 'profile').activeKeys).toEqual([])
    expect(toggleCollapseItem(props, undefined, 'profile').expanded).toBe(false)
  })

  it('手风琴：同时只保留一个，再次点击全收起', () => {
    const props = { ...base, accordion: true, activeNames: ['profile'] }
    expect(toggleCollapseItem(props, undefined, 'log').activeKeys).toEqual(['log'])
    expect(toggleCollapseItem(props, undefined, 'profile').activeKeys).toEqual([])
  })

  it('非受控切换基于内部状态计算', () => {
    const next = toggleCollapseItem(base, ['log'], 'profile')
    expect(next.activeKeys).toEqual(['log', 'profile'])
    expect(next.expanded).toBe(true)
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 数组形态、无函数 / 无 Date）', () => {
    const state = buildCollapseViewState({ ...base, activeNames: 'log' }, [])
    expect(state.classes).toEqual(['lh-collapse'])
    expect(Array.isArray(state.panels)).toBe(true)
    expect(state.panels).toHaveLength(3)
    expect(state.innerActiveKeys).toEqual(['log'])
    state.panels.forEach((panel) => {
      expect(typeof panel.classes).toBe('string')
      expect(typeof panel.title).toBe('string')
    })
  })

  it('键名为空串与数字 0 是合法值（includes 语义而非真值短路）', () => {
    const props: LhCollapseProps = { ...base, items: [{ name: '', title: '空名' }] }
    expect(buildCollapseItems({ ...props, activeNames: '' })[0].expanded).toBe(true)
    const zeroProps: LhCollapseProps = { ...base, items: [{ name: 0 as LhCollapseKey, title: '零' }] }
    expect(buildCollapseItems({ ...zeroProps, activeNames: 0 })[0].expanded).toBe(true)
  })

  it('aria 头部语义：role=button + aria-expanded / aria-disabled', () => {
    // 容器数据驱动面板：展开 / 禁用联动
    const view = buildCollapseItems({ ...base, activeNames: ['profile'] })
    const expanded = view.find((i) => i.name === 'profile')
    const normal = view.find((i) => i.name === 'log')
    expect(expanded?.ariaRole).toBe('button')
    expect(expanded?.ariaExpanded).toBe(true)
    expect(expanded?.ariaDisabled).toBe(false)
    expect(normal?.ariaExpanded).toBe(false)
    const disabled = view.find((i) => i.name === 'order')
    expect(disabled?.ariaDisabled).toBe(true)
  })
})
