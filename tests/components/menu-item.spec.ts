/**
 * lh-menu-item 逻辑层单测（share core menu 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getMenuItemClasses,
  LH_MENU_ITEM_DEFAULTS,
} from '../../src/components/lh-menu-item/logic'
import type { LhMenuItemProps } from '../../src/components/lh-menu-item/logic'

const base: LhMenuItemProps = { ...LH_MENU_ITEM_DEFAULTS }

describe('lh-menu-item logic', () => {
  it('默认值与 LH_MENU_ITEM_DEFAULTS 一致（wxapp DEFAULTS + active 追加对齐）', () => {
    expect(LH_MENU_ITEM_DEFAULTS.index).toBe('')
    expect(LH_MENU_ITEM_DEFAULTS.disabled).toBe(false)
    expect(LH_MENU_ITEM_DEFAULTS.active).toBe(false)
  })

  it('类名：基类 + active / disabled 修饰（share getMenuItemClassNames 真源）', () => {
    expect(getMenuItemClasses(base)).toEqual(['lh-menu-item'])
    expect(getMenuItemClasses({ ...base, active: true })).toContain('lh-menu-item--active')
    expect(getMenuItemClasses({ ...base, disabled: true })).toContain('lh-menu-item--disabled')
    expect(getMenuItemClasses({ ...base, active: true, disabled: true })).toEqual([
      'lh-menu-item',
      'lh-menu-item--active',
      'lh-menu-item--disabled',
    ])
  })
})
