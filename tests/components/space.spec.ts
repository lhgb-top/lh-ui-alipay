/**
 * lh-space 逻辑层单测（share core space 契约的端侧包装）
 *
 * gap 统一走内联样式：预设档位输出 spacing token 的 var()，
 * 数字 / 数组输出 px（两轴分开）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SPACE_DEFAULTS,
  getSpaceClasses,
  getSpaceStyleText,
} from '../../src/components/lh-space/logic'
import type { LhSpaceProps } from '../../src/components/lh-space/logic'

const base: LhSpaceProps = { ...LH_SPACE_DEFAULTS }

describe('lh-space logic', () => {
  it('默认值与 LH_SPACE_DEFAULTS 一致', () => {
    expect(LH_SPACE_DEFAULTS.direction).toBe('horizontal')
    expect(LH_SPACE_DEFAULTS.size).toBe('medium')
    expect(LH_SPACE_DEFAULTS.wrap).toBe(true)
    expect(LH_SPACE_DEFAULTS.alignment).toBe('start')
  })

  it('默认形态类名：基类 + 方向 + 换行 + medium 档位', () => {
    expect(getSpaceClasses(base)).toEqual([
      'lh-space',
      'lh-space--horizontal',
      'lh-space--wrap',
      'lh-space--medium',
    ])
  })

  it('预设档位产出修饰类（share getSpaceClassNames 真源）', () => {
    const classes = getSpaceClasses({ ...base, size: 'small' })
    expect(classes).toContain('lh-space--small')
    expect(getSpaceClasses({ ...base, size: 'large' })).toContain('lh-space--large')
    // 垂直方向
    expect(
      getSpaceClasses({ ...base, direction: 'vertical', size: 'small' }),
    ).toContain('lh-space--vertical')
    // 不换行
    expect(getSpaceClasses({ ...base, wrap: false })).not.toContain('lh-space--wrap')
  })

  it('数字 / 数组间距不产出档位类', () => {
    expect(getSpaceClasses({ ...base, size: 12 })).not.toContain('lh-space--medium')
    expect(getSpaceClasses({ ...base, size: [8, 16] })).not.toContain('lh-space--medium')
  })

  it('数字间距内联 gap 用 px', () => {
    const style = getSpaceStyleText({ ...base, direction: 'vertical', size: 12 })
    expect(style).toContain('column-gap: 12px;')
    expect(style).toContain('row-gap: 12px;')
  })

  it('数组间距两轴分开（[水平, 垂直]，share resolveSpaceGaps 真源）', () => {
    const style = getSpaceStyleText({ ...base, size: [8, 16] })
    expect(style).toContain('column-gap: 8px;')
    expect(style).toContain('row-gap: 16px;')
    // 非有限数字回退 0（不穿透 NaN）
    const nan = getSpaceStyleText({ ...base, size: [Number.NaN, 8] })
    expect(nan).toContain('column-gap: 0px;')
    expect(nan).toContain('row-gap: 8px;')
  })

  it('预设档位内联 gap 输出 spacing token', () => {
    expect(getSpaceStyleText({ ...base, size: 'large' })).toContain('var(--lh-spacing-xl, 24px)')
    expect(getSpaceStyleText({ ...base, size: 'small' })).toContain('var(--lh-spacing-sm, 8px)')
    expect(getSpaceStyleText({ ...base, size: 'medium' })).toContain(
      'var(--lh-spacing-base, 16px)',
    )
  })

  it('对齐方式落 align-items（start 为默认不产出声明）', () => {
    expect(getSpaceStyleText({ ...base, alignment: 'start' })).not.toContain('align-items')
    expect(getSpaceStyleText({ ...base, alignment: 'center' })).toContain('align-items: center;')
    expect(getSpaceStyleText({ ...base, alignment: 'end' })).toContain('align-items: end;')
  })

  it('样式文本可直接喂 setData（合法 CSS 声明序列）', () => {
    const style = getSpaceStyleText({ ...base, size: [8, 16], alignment: 'center' })
    expect(style).toBe('column-gap: 8px; row-gap: 16px; align-items: center;')
    expect(style).not.toMatch(/[a-z][A-Z]/)
  })
})
