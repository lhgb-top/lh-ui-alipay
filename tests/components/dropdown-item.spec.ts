/**
 * lh-dropdown-item 逻辑层单测（share core dropdown 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getDropdownItemClasses,
  LH_DROPDOWN_ITEM_DEFAULTS,
} from '../../src/components/lh-dropdown-item/logic'
import type { LhDropdownItemProps } from '../../src/components/lh-dropdown-item/logic'

const base: LhDropdownItemProps = { ...LH_DROPDOWN_ITEM_DEFAULTS }

describe('lh-dropdown-item logic', () => {
  it('默认值与 LH_DROPDOWN_ITEM_DEFAULTS 一致（wxapp DEFAULTS 对齐）', () => {
    expect(LH_DROPDOWN_ITEM_DEFAULTS.command).toBeUndefined()
    expect(LH_DROPDOWN_ITEM_DEFAULTS.disabled).toBe(false)
    expect(LH_DROPDOWN_ITEM_DEFAULTS.divided).toBe(false)
  })

  it('类名：基类 + disabled / divided 修饰（share getDropdownItemClass 真源）', () => {
    expect(getDropdownItemClasses(base)).toEqual(['lh-dropdown__item'])
    expect(getDropdownItemClasses({ ...base, disabled: true })).toContain('lh-dropdown__item--disabled')
    expect(getDropdownItemClasses({ ...base, divided: true })).toContain('lh-dropdown__item--divided')
  })
})
