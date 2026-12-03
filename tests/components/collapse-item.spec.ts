/**
 * lh-collapse-item 逻辑层单测（share core collapse 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getCollapseItemAriaFields,
  getCollapseItemClasses,
  getCollapseItemKey,
  LH_COLLAPSE_ITEM_DEFAULTS,
} from '../../src/components/lh-collapse-item/logic'

describe('lh-collapse-item logic', () => {
  it('默认值与 LH_COLLAPSE_ITEM_DEFAULTS 一致（wxapp DEFAULTS + expanded / index 追加对齐）', () => {
    expect(LH_COLLAPSE_ITEM_DEFAULTS.title).toBe('')
    expect(LH_COLLAPSE_ITEM_DEFAULTS.disabled).toBe(false)
    expect(LH_COLLAPSE_ITEM_DEFAULTS.name).toBeUndefined()
    expect(LH_COLLAPSE_ITEM_DEFAULTS.expanded).toBe(false)
    expect(LH_COLLAPSE_ITEM_DEFAULTS.index).toBe(-1)
  })

  it('类名：__item + active / disabled 修饰（share getCollapseItemClassNames 真源）', () => {
    expect(getCollapseItemClasses(false, false)).toEqual(['lh-collapse__item'])
    expect(getCollapseItemClasses(true, false)).toContain('lh-collapse__item--active')
    expect(getCollapseItemClasses(false, true)).toContain('lh-collapse__item--disabled')
  })

  it('有效键：name 优先，回退 index 序号（负数序号回退 0）', () => {
    expect(getCollapseItemKey('profile', 2)).toBe('profile')
    expect(getCollapseItemKey(2, 0)).toBe(2)
    expect(getCollapseItemKey(undefined, 3)).toBe('3')
    expect(getCollapseItemKey('', 3)).toBe('3')
    expect(getCollapseItemKey(undefined, -1)).toBe('0')
    expect(getCollapseItemKey(0, 1)).toBe(0)
  })

  it('aria 头部语义：role=button + aria-expanded / aria-disabled（端侧轻量纯函数）', () => {
    expect(getCollapseItemAriaFields({ expanded: true, disabled: false }).role).toBe('button')
    expect(getCollapseItemAriaFields({ expanded: true, disabled: false }).expanded).toBe(true)
    expect(getCollapseItemAriaFields({ expanded: true, disabled: false }).disabled).toBe(false)
    expect(getCollapseItemAriaFields({ expanded: false, disabled: false }).expanded).toBe(false)
    expect(getCollapseItemAriaFields({ expanded: false, disabled: true }).disabled).toBe(true)
  })
})
