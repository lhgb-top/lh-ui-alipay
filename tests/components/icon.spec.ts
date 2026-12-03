/**
 * lh-icon 逻辑层单测（share core icon 契约的端侧包装）
 *
 * 图标走 iconfont 字体（小程序无 <svg>），内联样式经 styleToString
 * 序列化为 kebab-case CSS 文本后喂 setData。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_ICON_DEFAULTS,
  getIconClasses,
  getIconStyle,
} from '../../src/components/lh-icon/logic'
import type { LhIconProps } from '../../src/components/lh-icon/logic'
import { styleToString } from '../../src/utils/props'

const base: LhIconProps = { ...LH_ICON_DEFAULTS }

describe('lh-icon logic', () => {
  it('默认值与 LH_ICON_DEFAULTS 一致', () => {
    expect(LH_ICON_DEFAULTS.name).toBe('')
    expect(LH_ICON_DEFAULTS.size).toBeUndefined()
    expect(LH_ICON_DEFAULTS.color).toBeUndefined()
  })

  it('尺寸数值补 px（share getIconSize 真源）', () => {
    expect(getIconStyle({ ...base, name: 'check', size: 24 }).fontSize).toBe('24px')
    // 0 是 falsy，share getIconSize 兜底 16（不穿透 0px）
    expect(getIconStyle({ ...base, name: 'check', size: 0 }).fontSize).toBe('16px')
  })

  it('尺寸预设档位映射像素值，未设置 / 空串不产出 fontSize', () => {
    expect(getIconStyle({ ...base, name: 'check', size: 'large' }).fontSize).toBe('20px')
    expect(getIconStyle({ ...base, name: 'check', size: 'mini' }).fontSize).toBe('12px')
    expect(getIconStyle({ ...base, name: 'check', size: 'x-large' }).fontSize).toBe('24px')
    // 未知字符串档位回退 16（getIconSize 兜底）
    expect(getIconStyle({ ...base, name: 'check', size: 'huge' }).fontSize).toBe('16px')
    expect(getIconStyle({ ...base, name: 'check', size: undefined }).fontSize).toBeUndefined()
    expect(getIconStyle({ ...base, name: 'check', size: '' }).fontSize).toBeUndefined()
  })

  it('颜色走内联 style（ACSS 无 currentColor 继承语义）', () => {
    expect(getIconStyle({ ...base, name: 'check', color: '#f00' }).color).toBe('#f00')
    expect(getIconStyle({ ...base, name: 'check', color: undefined }).color).toBeUndefined()
  })

  it('图标 class 走 iconfont 语义类', () => {
    expect(getIconClasses({ ...base, name: 'check' })).toEqual(['lh-iconfont--check'])
    expect(getIconClasses({ ...base, name: 'info' })).toEqual(['lh-iconfont--info'])
    // name 为空时仍产出类名骨架（模板侧按 name 可选渲染）
    expect(getIconClasses({ ...base, name: '' })).toEqual(['lh-iconfont--'])
  })

  it('内联样式序列化为 kebab-case CSS 文本（font-size 形态，setData-ready）', () => {
    const style = getIconStyle({ ...base, name: 'check', size: 24, color: '#f00' })
    const text = styleToString(style as Record<string, string>)
    expect(text).toBe('font-size: 24px; color: #f00;')
    expect(text).toContain('font-size:')
    // 无 size / color 时输出空字符串，不产出脏声明
    expect(styleToString(getIconStyle({ ...base, name: 'check' }) as Record<string, string>)).toBe('')
    // 全部值都是字符串形态，可直接喂 setData
    Object.values(getIconStyle({ ...base, name: 'check', size: 16, color: '#0f0' })).forEach(
      (v) => expect(typeof v).toBe('string'),
    )
  })
})
