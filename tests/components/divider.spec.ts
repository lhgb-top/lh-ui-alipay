/**
 * lh-divider 逻辑层单测（share core divider 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DIVIDER_DEFAULTS,
  getDividerClasses,
} from '../../src/components/lh-divider/logic'
import type { LhDividerProps } from '../../src/components/lh-divider/logic'

const base: LhDividerProps = { ...LH_DIVIDER_DEFAULTS }

describe('lh-divider logic', () => {
  it('默认值与 LH_DIVIDER_DEFAULTS 一致', () => {
    expect(LH_DIVIDER_DEFAULTS.direction).toBe('horizontal')
    expect(LH_DIVIDER_DEFAULTS.dashed).toBe(false)
    expect(LH_DIVIDER_DEFAULTS.labelPosition).toBe('center')
    expect(LH_DIVIDER_DEFAULTS.borderStyle).toBe('')
    expect(LH_DIVIDER_DEFAULTS.text).toBe('')
  })

  it('默认形态：仅基类 + 方向类（无文案不产出 with-text）', () => {
    expect(getDividerClasses(base)).toEqual(['lh-divider', 'lh-divider--horizontal'])
  })

  it('text 驱动 hasContent（--with-text 与 label-position 修饰，端内以 text prop 代替插槽）', () => {
    const classes = getDividerClasses({ ...base, text: '章节' })
    expect(classes).toContain('lh-divider--with-text')
    expect(classes).toContain('lh-divider--label-center')
    expect(getDividerClasses({ ...base, text: '章节', labelPosition: 'left' })).toContain(
      'lh-divider--label-left',
    )
    expect(getDividerClasses({ ...base, text: '章节', labelPosition: 'right' })).toContain(
      'lh-divider--label-right',
    )
  })

  it('无文案时不产出 with-text', () => {
    expect(getDividerClasses({ ...base, text: '' })).not.toContain('lh-divider--with-text')
  })

  it('dashed / border-style 优先级（显式 border-style 覆盖 dashed，share getDividerClassNames 真源）', () => {
    expect(getDividerClasses({ ...base, dashed: true })).toContain('lh-divider--dashed')
    expect(
      getDividerClasses({ ...base, dashed: true, borderStyle: 'dotted' }),
    ).toContain('lh-divider--dotted')
    // borderStyle 为空（未设置）时落回 dashed
    expect(getDividerClasses({ ...base, dashed: true, borderStyle: '' })).toContain(
      'lh-divider--dashed',
    )
    // 未在白名单的 border-style 不产出脏类
    const solid = getDividerClasses({ ...base, dashed: false, borderStyle: 'solid' })
    expect(solid).not.toContain('lh-divider--solid')
    expect(solid).not.toContain('lh-divider--dashed')
  })

  it('垂直方向不产出 label 位置修饰', () => {
    const classes = getDividerClasses({
      ...base,
      direction: 'vertical',
      labelPosition: 'left',
      text: 'x',
    })
    expect(classes).toContain('lh-divider--vertical')
    expect(classes).toContain('lh-divider--with-text')
    expect(classes).not.toContain('lh-divider--label-left')
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getDividerClasses({ ...base, text: '章节', dashed: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
