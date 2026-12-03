/**
 * lh-index-bar-item 单测：禁用修饰类名派生与 properties 默认值
 */
import { describe, expect, it } from 'vitest'
import { buildItemClasses } from '../../src/components/lh-index-bar-item/logic'
import { createLhIndexBarItemOptions } from '../../src/components/lh-index-bar-item/lh-index-bar-item'
import { LH_INDEX_BAR_ITEM_DEFAULTS } from '../../src/components/lh-index-bar-item/types'

describe('lh-index-bar-item logic', () => {
  it('默认值与 LH_INDEX_BAR_ITEM_DEFAULTS 一致', () => {
    expect(LH_INDEX_BAR_ITEM_DEFAULTS.disabled).toBe(false)
  })

  it('禁用修饰类名派生', () => {
    expect(buildItemClasses(false)).toEqual(['lh-index-bar__item'])
    expect(buildItemClasses(true)).toEqual([
      'lh-index-bar__item',
      'lh-index-bar__item--disabled',
    ])
  })

  it('properties 默认值（disabled=false）与 data 视图状态', () => {
    const props = createLhIndexBarItemOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props.disabled?.value).toBe(false)
    const data = createLhIndexBarItemOptions().data as Record<string, unknown>
    expect(data.itemClasses).toEqual([])
  })
})
