/**
 * lh-row 逻辑层单测（share core grid 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_ROW_DEFAULTS,
  getRowClasses,
} from '../../src/components/lh-row/logic'
import type { LhRowProps } from '../../src/components/lh-row/logic'

const base: LhRowProps = { ...LH_ROW_DEFAULTS }

describe('lh-row logic', () => {
  it('默认值与 LH_ROW_DEFAULTS 一致', () => {
    expect(LH_ROW_DEFAULTS.justify).toBe('start')
    expect(LH_ROW_DEFAULTS.align).toBe('top')
    expect(LH_ROW_DEFAULTS.wrap).toBe(true)
  })

  it('默认形态：仅基类（start / top 都不产出修饰类）', () => {
    expect(getRowClasses(base)).toEqual(['lh-row'])
  })

  it('justify 映射独立类名（share getGridRowClassNames 真源）', () => {
    expect(getRowClasses({ ...base, justify: 'center' })).toContain('lh-row--center')
    expect(getRowClasses({ ...base, justify: 'end' })).toContain('lh-row--end')
    expect(getRowClasses({ ...base, justify: 'space-between' })).toContain(
      'lh-row--space-between',
    )
    expect(getRowClasses({ ...base, justify: 'space-around' })).toContain(
      'lh-row--space-around',
    )
    // start 是默认值，不产出类
    expect(getRowClasses({ ...base, justify: 'start' })).not.toContain('lh-row--center')
  })

  it('align 映射独立类名，center 是 middle 的兼容别名', () => {
    expect(getRowClasses({ ...base, align: 'middle' })).toContain('lh-row--middle')
    expect(getRowClasses({ ...base, align: 'bottom' })).toContain('lh-row--bottom')
    expect(getRowClasses({ ...base, align: 'center' })).toContain('lh-row--middle')
  })

  it('wrap=false 产出 --nowrap', () => {
    expect(getRowClasses({ ...base, wrap: false })).toContain('lh-row--nowrap')
    expect(getRowClasses({ ...base, wrap: true })).not.toContain('lh-row--nowrap')
  })

  it('未知值不产出脏类', () => {
    const dirty = getRowClasses({ ...base, justify: 'top', align: 'between' })
    expect(dirty).toEqual(['lh-row'])
  })

  it('组合形态成套产出（justify 与 align 可共存）', () => {
    expect(
      getRowClasses({ justify: 'center', align: 'middle', wrap: false }),
    ).toEqual(['lh-row', 'lh-row--center', 'lh-row--middle', 'lh-row--nowrap'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getRowClasses({ ...base, justify: 'center', align: 'middle' }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
