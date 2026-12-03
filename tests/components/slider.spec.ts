/**
 * lh-slider 逻辑层单测（share core slider 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SLIDER_DEFAULTS,
  applyRangeValue,
  buildSliderMarksView,
  getCurrentValue,
  getSliderAriaAttrs,
  getSliderBarStyleText,
  getSliderClasses,
  getSliderDisplayText,
  getSliderThumbStyleTexts,
  getSliderValueFromPercent,
  getThumbPercents,
} from '../../src/components/lh-slider/logic'
import type { LhSliderProps } from '../../src/components/lh-slider/logic'

const base: LhSliderProps = { ...LH_SLIDER_DEFAULTS }

describe('lh-slider logic', () => {
  it('默认值与 LH_SLIDER_DEFAULTS 一致（平台简化登记：无键盘 / 无 vertical）', () => {
    expect(LH_SLIDER_DEFAULTS.min).toBe(0)
    expect(LH_SLIDER_DEFAULTS.max).toBe(100)
    expect(LH_SLIDER_DEFAULTS.step).toBe(1)
    expect(LH_SLIDER_DEFAULTS.disabled).toBe(false)
    expect(LH_SLIDER_DEFAULTS.range).toBe(false)
    expect(LH_SLIDER_DEFAULTS.showInput).toBe(false)
  })

  it('类名（share getSliderClassNames 真源）：基类 + range / 尺寸 / 禁用修饰', () => {
    expect(getSliderClasses({ ...base })[0]).toBe('lh-slider')
    expect(getSliderClasses({ ...base, range: true })).toContain('lh-slider--range')
    expect(getSliderClasses({ ...base, size: 'small' })).toContain('lh-slider--small')
    expect(getSliderClasses({ ...base, disabled: true })).toContain('lh-slider--disabled')
  })

  it('初值收敛（share getInitialValue 真源）：null → min，越界钳制', () => {
    expect(getCurrentValue({ ...base, value: null, min: 10 })).toBe(10)
    expect(getCurrentValue({ ...base, value: 150 })).toBe(100)
    expect(getCurrentValue({ ...base, value: -5 })).toBe(0)
    // range 缺省两端：起点 min，终点 (min + max) / 2
    expect(getCurrentValue({ ...base, range: true, value: null })).toEqual([0, 50])
    // share 不交换逆序对（各端独立钳制）；顺序归一在拖动写入时由 applyRangeValue 保证
    expect(getCurrentValue({ ...base, range: true, value: [80, 20] })).toEqual([80, 20])
    expect(getCurrentValue({ ...base, range: true, value: [20, 60] })).toEqual([20, 60])
  })

  it('百分比（share getPositionFromValue 真源）', () => {
    expect(getThumbPercents({ ...base, value: 50 })).toEqual([0.5])
    expect(getThumbPercents({ ...base, min: 0, max: 0 })).toEqual([0])
    expect(getThumbPercents({ ...base, range: true, value: [20, 60] })).toEqual([0.2, 0.6])
  })

  it('触摸百分比 → 值（share getValueFromPosition 真源：snap 到 step）', () => {
    const props: LhSliderProps = { ...base, min: 0, max: 100, step: 10 }
    expect(getSliderValueFromPercent(props, 0.25)).toBe(30)
    // 0.249 → 24.9 → snap 到 20（距 20 更近）
    expect(getSliderValueFromPercent(props, 0.249)).toBe(20)
    // 越界由 share clamp 收敛
    expect(getSliderValueFromPercent(props, 1.5)).toBe(100)
    expect(getSliderValueFromPercent(props, -0.5)).toBe(0)
    // step 非法时退化为纯边界钳制
    expect(getSliderValueFromPercent({ ...props, step: 0 }, 0.33)).toBe(33)
  })

  it('填充条样式：单值 left:0 + width，区间取两端差值', () => {
    expect(getSliderBarStyleText({ ...base, value: 40 })).toBe('left: 0.00%; width: 40.00%;')
    expect(getSliderBarStyleText({ ...base, range: true, value: [20, 60] })).toBe(
      'left: 20.00%; width: 40.00%;',
    )
    // 区间逆序收敛后仍正常（绘制取 min / 绝对差）
    expect(getSliderBarStyleText({ ...base, range: true, value: [60, 20] })).toBe(
      'left: 20.00%; width: 40.00%;',
    )
  })

  it('滑块样式：left 百分比，range 两个', () => {
    expect(getSliderThumbStyleTexts({ ...base, value: 40 })).toEqual(['left: 40.00%;'])
    expect(getSliderThumbStyleTexts({ ...base, range: true, value: [20, 60] })).toEqual([
      'left: 20.00%;',
      'left: 60.00%;',
    ])
  })

  it('区间写入（applyRangeValue）：保持起点 ≤ 终点', () => {
    const props: LhSliderProps = { ...base, range: true, value: [20, 60] }
    expect(applyRangeValue(props, 70, 'start')).toEqual([60, 60])
    expect(applyRangeValue(props, 10, 'start')).toEqual([10, 60])
    expect(applyRangeValue(props, 0, 'end')).toEqual([20, 20])
    expect(applyRangeValue(props, 90, 'end')).toEqual([20, 90])
  })

  it('刻度视图（share buildMarksList 真源）：按值排序 + 百分比定位', () => {
    const marks: Record<number, string> = { 0: '低', 100: '高', 50: '中' }
    const view = buildSliderMarksView({ ...base, marks })
    expect(view.map((m) => m.key)).toEqual(['0', '50', '100'])
    expect(view[1].label).toBe('中')
    expect(view[1].style).toBe('left: 50.00%;')
    expect(buildSliderMarksView({ ...base, marks: undefined })).toEqual([])
  })

  it('右侧数值文本（showInput）：range 为「a - b」', () => {
    expect(getSliderDisplayText({ ...base, value: 42 })).toBe('42')
    expect(getSliderDisplayText({ ...base, value: null })).toBe('0')
    expect(getSliderDisplayText({ ...base, range: true, value: [20, 60] })).toBe('20 - 60')
  })

  it('buildViewState 输出为纯数据（可直接喂 setData）', () => {
    expect(getSliderBarStyleText({ ...base, value: 10 })).toMatch(/^left: \d+\.\d+%; width: \d+\.\d+%;$/)
    expect(getSliderClasses({ ...base }).every((c) => typeof c === 'string')).toBe(true)
  })

  it('aria 属性包（share getSliderThumbAria 真源）：valuenow/min/max + valuetext', () => {
    const aria = getSliderAriaAttrs({ ...base, value: 42 })
    expect(aria.role).toBe('slider')
    expect(aria.valueNow).toBe(42)
    expect(aria.valueMin).toBe(0)
    expect(aria.valueMax).toBe(100)
    expect(aria.disabled).toBe(false)
    // valuetext 复用右侧数值文本
    expect(aria.valueText).toBe('42')
  })

  it('aria 属性包：range 取起点滑块、disabled、null 收敛到 min', () => {
    const range = getSliderAriaAttrs({ ...base, range: true, value: [20, 60] })
    expect(range.valueNow).toBe(20)
    expect(range.valueText).toBe('20 - 60')
    expect(getSliderAriaAttrs({ ...base, disabled: true }).disabled).toBe(true)
    // null 收敛走 share getInitialValue 真源
    expect(getSliderAriaAttrs({ ...base, value: null, min: 10 }).valueNow).toBe(10)
  })
})
