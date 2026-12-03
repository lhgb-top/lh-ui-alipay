/**
 * lh-sub-menu 逻辑层单测（share core menu 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getSubMenuClasses,
  LH_SUB_MENU_DEFAULTS,
} from '../../src/components/lh-sub-menu/logic'
import type { LhSubMenuProps } from '../../src/components/lh-sub-menu/logic'

const base: LhSubMenuProps = { ...LH_SUB_MENU_DEFAULTS }

describe('lh-sub-menu logic', () => {
  it('默认值与 LH_SUB_MENU_DEFAULTS 一致（wxapp DEFAULTS + active / expanded 追加对齐）', () => {
    expect(LH_SUB_MENU_DEFAULTS.index).toBe('')
    expect(LH_SUB_MENU_DEFAULTS.title).toBe('')
    expect(LH_SUB_MENU_DEFAULTS.disabled).toBe(false)
    expect(LH_SUB_MENU_DEFAULTS.active).toBe(false)
    expect(LH_SUB_MENU_DEFAULTS.expanded).toBe(false)
  })

  it('类名：基类 + active / disabled / opened（share getSubMenuClassNames 真源）', () => {
    expect(getSubMenuClasses(base)).toEqual(['lh-sub-menu'])
    expect(getSubMenuClasses({ ...base, active: true })).toContain('lh-sub-menu--active')
    expect(getSubMenuClasses({ ...base, disabled: true })).toContain('lh-sub-menu--disabled')
    expect(getSubMenuClasses({ ...base, expanded: true })).toContain('lh-sub-menu--opened')
  })
})
