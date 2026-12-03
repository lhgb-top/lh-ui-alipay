/**
 * lh-rate 逻辑层单测（share core rate 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_RATE_DEFAULTS,
  buildRateStarsView,
  getClampedValue,
  getRateAriaAttrs,
  getRateClasses,
  getRateScoreText,
} from '../../src/components/lh-rate/logic'
import type { LhRateProps } from '../../src/components/lh-rate/logic'

const base: LhRateProps = { ...LH_RATE_DEFAULTS }

describe('lh-rate logic', () => {
  it('默认值与 LH_RATE_DEFAULTS 一致（max 走 share 常量 5）', () => {
    expect(LH_RATE_DEFAULTS.value).toBe(0)
    expect(LH_RATE_DEFAULTS.max).toBe(5)
    expect(LH_RATE_DEFAULTS.allowHalf).toBe(false)
    expect(LH_RATE_DEFAULTS.readonly).toBe(false)
    expect(LH_RATE_DEFAULTS.disabled).toBe(false)
    expect(LH_RATE_DEFAULTS.showText).toBe(false)
  })

  it('分值钳制（share clampRate 真源）：非数值归 0，上限按 max', () => {
    expect(getClampedValue({ ...base, value: 3 })).toBe(3)
    expect(getClampedValue({ ...base, value: NaN })).toBe(0)
    expect(getClampedValue({ ...base, value: undefined as unknown as number })).toBe(0)
    expect(getClampedValue({ ...base, value: 9, max: 5 })).toBe(5)
    expect(getClampedValue({ ...base, value: -2 })).toBe(0)
  })

  it('类名（share getRateClassNames 真源）：基类 + readonly / disabled', () => {
    expect(getRateClasses({ ...base })[0]).toBe('lh-rate')
    expect(getRateClasses({ ...base, readonly: true })).toContain('lh-rate--readonly')
    expect(getRateClasses({ ...base, disabled: true })).toContain('lh-rate--disabled')
    expect(getRateClasses({ ...base })).not.toContain('lh-rate--readonly')
  })

  it('星形档位（share getStarFill 真源）：full / half / empty', () => {
    const full = buildRateStarsView({ ...base, value: 3 })
    expect(full.map((s) => s.classes)).toEqual([
      'lh-rate__star lh-rate__star--full',
      'lh-rate__star lh-rate__star--full',
      'lh-rate__star lh-rate__star--full',
      'lh-rate__star lh-rate__star--empty',
      'lh-rate__star lh-rate__star--empty',
    ])
    const half = buildRateStarsView({ ...base, value: 3.5, allowHalf: true })
    expect(half[2].classes).toContain('lh-rate__star--full')
    expect(half[3].classes).toContain('lh-rate__star--half')
    expect(half[4].classes).toContain('lh-rate__star--empty')
  })

  it('非半星模式 value=3.5 视为 3 颗整星（向下取整档位）', () => {
    const stars = buildRateStarsView({ ...base, value: 3.5, allowHalf: false })
    expect(stars[3].classes).toContain('lh-rate__star--empty')
  })

  it('只读 / 禁用追加 --static（取消手型，iconfont 三态平台简化登记）', () => {
    const stars = buildRateStarsView({ ...base, value: 4, readonly: true })
    expect(stars[0].classes).toContain('lh-rate__star--static')
    const disabled = buildRateStarsView({ ...base, value: 4, disabled: true })
    expect(disabled[0].classes).toContain('lh-rate__star--static')
    expect(buildRateStarsView({ ...base, value: 4 })[0].classes).not.toContain(
      'lh-rate__star--static',
    )
  })

  it('max 变化时星形数量跟随', () => {
    expect(buildRateStarsView({ ...base, value: 2, max: 10 })).toHaveLength(10)
    expect(buildRateStarsView({ ...base, value: 2 })).toHaveLength(5)
  })

  it('分值文本（share getRateAriaText 真源）：语言包 rate.stars 模板插值', () => {
    expect(getRateScoreText({ ...base, value: 3 })).toBe('3 星')
    expect(getRateScoreText({ ...base, value: 4.5, allowHalf: true })).toBe('4.5 星')
    expect(getRateScoreText({ ...base, value: 3, scoreTemplate: '得分 {n}' })).toBe('得分 3')
  })

  it('星形视图为纯数据（可直接喂 setData）', () => {
    buildRateStarsView({ ...base, value: 2, allowHalf: true }).forEach((star) => {
      expect(typeof star.classes).toBe('string')
      expect(typeof star.index).toBe('number')
    })
  })

  it('aria 属性包（share getRateAria 真源）：slider 语义 + valuetext 分值文案', () => {
    const aria = getRateAriaAttrs({ ...base, value: 3 })
    expect(aria.role).toBe('slider')
    expect(aria.valueNow).toBe(3)
    expect(aria.valueMin).toBe(0)
    expect(aria.valueMax).toBe(5)
    expect(aria.disabled).toBe(false)
    // valuetext 复用 getRateScoreText（语言包 rate.stars 模板）
    expect(aria.valueText).toBe('3 星')
    // 半星进 valuetext（share getRateAriaText 一位小数格式化）
    expect(getRateAriaAttrs({ ...base, value: 4.5, allowHalf: true }).valueText).toBe('4.5 星')
  })

  it('aria 属性包：valueNow 走钳制、disabled 输出、scoreTemplate 覆盖 valuetext', () => {
    expect(getRateAriaAttrs({ ...base, value: 9 }).valueNow).toBe(5)
    expect(getRateAriaAttrs({ ...base, value: 2, disabled: true }).disabled).toBe(true)
    expect(
      getRateAriaAttrs({ ...base, value: 2, scoreTemplate: '得分 {n}' }).valueText,
    ).toBe('得分 2')
  })
})
