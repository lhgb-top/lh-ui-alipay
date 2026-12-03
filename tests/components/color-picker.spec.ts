/**
 * lh-color-picker 逻辑层单测（share core color-picker 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  applyPointerToHsv,
  buildPointerStyle,
  buildPopperStyle,
  buildPredefineSwatches,
  buildSaturationStyle,
  buildThumbStyle,
  formatFromHsv,
  getColorPickerClasses,
  hsvFromModelValue,
  LH_COLOR_PICKER_DEFAULTS,
  parseToHsv,
} from '../../src/components/lh-color-picker/logic'
import type { LhColorPickerProps } from '../../src/components/lh-color-picker/logic'

const base: LhColorPickerProps = { ...LH_COLOR_PICKER_DEFAULTS }

describe('lh-color-picker logic', () => {
  it('默认值与 LH_COLOR_PICKER_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_COLOR_PICKER_DEFAULTS.modelValue).toBe('')
    expect(LH_COLOR_PICKER_DEFAULTS.format).toBe('hex')
    expect(LH_COLOR_PICKER_DEFAULTS.showAlpha).toBe(false)
    expect(LH_COLOR_PICKER_DEFAULTS.size).toBe('medium')
    expect(LH_COLOR_PICKER_DEFAULTS.clearable).toBe(false)
  })

  it('触发器类名（share getColorPickerClassNames 真源 + --empty 修饰）', () => {
    expect(getColorPickerClasses(base, false, true)[0]).toBe('lh-color-picker')
    expect(getColorPickerClasses(base, true, true)).toContain('lh-color-picker--open')
    expect(getColorPickerClasses(base, false, false)).toContain('lh-color-picker--empty')
    expect(getColorPickerClasses({ ...base, disabled: true }, false, true)).toContain(
      'lh-color-picker--disabled',
    )
    expect(getColorPickerClasses({ ...base, size: 'small' }, false, true)).toContain(
      'lh-color-picker--small',
    )
  })

  it('颜色解析与格式化（share parseColorString / formatColor 真源）', () => {
    const red = hsvFromModelValue('#FF0000')
    expect(red.h).toBe(0)
    expect(red.s).toBe(1)
    expect(red.v).toBe(1)
    // 解析失败回退红色
    expect(hsvFromModelValue('not-a-color')).toEqual({ h: 0, s: 1, v: 1, a: 1 })
    expect(parseToHsv('#00FF00')).not.toBeNull()
    expect(parseToHsv('bad')).toBeNull()
    expect(formatFromHsv({ h: 0, s: 1, v: 1, a: 1 }, 'hex')).toBe('#ff0000')
    expect(formatFromHsv({ h: 0, s: 1, v: 1, a: 1 }, 'rgb')).toBe('rgb(255, 0, 0)')
  })

  it('拖拽换算（saturation / hue / alpha 三轴，clamp 0~1）', () => {
    const rect = { left: 0, top: 0, width: 100, height: 100 }
    const hsv = applyPointerToHsv({ h: 0, s: 0, v: 1, a: 1 }, 'saturation', { x: 50, y: 25 }, rect)
    expect(hsv.s).toBeCloseTo(0.5)
    expect(hsv.v).toBeCloseTo(0.75)
    expect(applyPointerToHsv({ h: 0, s: 1, v: 1, a: 1 }, 'hue', { x: 50, y: 0 }, rect).h).toBe(180)
    expect(applyPointerToHsv({ h: 0, s: 1, v: 1, a: 1 }, 'alpha', { x: 50, y: 0 }, rect).a).toBeCloseTo(0.5)
    // 越界 clamp
    expect(applyPointerToHsv({ h: 0, s: 1, v: 1, a: 1 }, 'saturation', { x: 200, y: -50 }, rect).s).toBe(1)
    expect(applyPointerToHsv({ h: 0, s: 1, v: 1, a: 1 }, 'saturation', { x: 200, y: -50 }, rect).v).toBe(1)
  })

  it('内联样式视图（饱和度板 / 指针 / 拇指 / 面板 / 预设色板）', () => {
    expect(buildSaturationStyle({ h: 120, s: 1, v: 1, a: 1 })).toBe(
      'background-color: hsl(120, 100%, 50%);',
    )
    expect(buildPointerStyle({ h: 0, s: 0.5, v: 0.75, a: 1 })).toBe('left: 50%; top: 25%;')
    expect(buildThumbStyle(0.25)).toBe('left: 25%;')
    expect(buildPopperStyle(10, 20, 2001)).toContain('visibility: visible;')
    expect(
      buildPredefineSwatches(['#FF0000', 'bad', 'rgb(0, 0, 255)']),
    ).toEqual([{ color: '#ff0000' }, { color: '#0000ff' }])
  })
})
