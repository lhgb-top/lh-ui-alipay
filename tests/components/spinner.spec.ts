/**
 * lh-spinner 逻辑层单测（share core spinner 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SPINNER_DEFAULTS,
  buildSpinnerViewState,
  getSpinnerClasses,
  getSpinnerDiameter,
  getSpinnerRingStyleText,
  getSpinnerStyleText,
} from '../../src/components/lh-spinner/logic'
import type { LhSpinnerProps } from '../../src/components/lh-spinner/logic'
import type { LhSpinnerSize } from '../../src/components/lh-spinner/types'

const base: LhSpinnerProps = { ...LH_SPINNER_DEFAULTS }

describe('lh-spinner logic', () => {
  it('默认值与 LH_SPINNER_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_SPINNER_DEFAULTS.size).toBe('medium')
    expect(LH_SPINNER_DEFAULTS.color).toBeUndefined()
  })

  it('根类名挂尺寸修饰（share getSpinnerClassNames 真源）', () => {
    expect(getSpinnerClasses(base)).toEqual(['lh-spinner', 'lh-spinner--medium'])
    expect(getSpinnerClasses({ ...base, size: 'small' })).toContain('lh-spinner--small')
    expect(getSpinnerClasses({ ...base, size: 'x-large' })).toContain('lh-spinner--x-large')
    ;(['mini', 'small', 'medium', 'large', 'x-large'] as LhSpinnerSize[]).forEach((size) => {
      expect(getSpinnerClasses({ ...base, size })[0]).toBe('lh-spinner')
    })
  })

  it('直径映射（share LH_SPINNER_SIZE_PX 真源），未知尺寸兜底 medium', () => {
    expect(getSpinnerDiameter('mini')).toBe(12)
    expect(getSpinnerDiameter('small')).toBe(16)
    expect(getSpinnerDiameter('medium')).toBe(24)
    expect(getSpinnerDiameter('large')).toBe(32)
    expect(getSpinnerDiameter('x-large')).toBe(40)
    // 防御性兜底：share 之外的尺寸值回落 medium 档
    expect(getSpinnerDiameter('huge' as LhSpinnerSize)).toBe(24)
  })

  it('根内联样式：直径 px，color 仅在传入时声明（未传时继承外层文本色）', () => {
    const style = getSpinnerStyleText(base)
    expect(style).toContain('width: 24px;')
    expect(style).toContain('height: 24px;')
    // 未传 color：样式不含 color 声明
    expect(style).not.toContain('color')
    expect(getSpinnerStyleText({ ...base, color: '' })).not.toContain('color')
    // 传入 color：内联声明
    expect(getSpinnerStyleText({ ...base, color: '#2B4C7C' })).toContain('color: #2B4C7C;')
    expect(getSpinnerStyleText({ ...base, size: 'large' })).toContain('width: 32px;')
  })

  it('圆环降级样式：三边 currentColor + 左边透明，描边宽度按直径 10%（最小 1px）', () => {
    const ring = getSpinnerRingStyleText(base)
    expect(ring).toContain('border-radius: 50%;')
    expect(ring).toContain('border-top-color: currentColor;')
    expect(ring).toContain('border-right-color: currentColor;')
    expect(ring).toContain('border-bottom-color: currentColor;')
    expect(ring).toContain('border-left-color: transparent;')
    // medium 24px → 24 / 10 = 2.4px
    expect(ring).toContain('border-width: 2.4px;')
    // 小尺寸兜底：mini 12px → 1.2px（仍 > 1），特殊值再兜底到 1px 由 max 保证
    expect(getSpinnerRingStyleText({ ...base, size: 'mini' })).toContain('border-width: 1.2px;')
    expect(getSpinnerRingStyleText({ ...base, size: 'large' })).toContain('border-width: 3.2px;')
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 数组形态、无函数 / 无 Date）', () => {
    const state = buildSpinnerViewState({ ...base, size: 'large', color: '#2B4C7C' })
    expect(state.classes).toEqual(['lh-spinner', 'lh-spinner--large'])
    expect(typeof state.spinnerStyle).toBe('string')
    expect(typeof state.ringStyle).toBe('string')
    expect(state.spinnerStyle).toContain('width: 32px;')
    expect(state.spinnerStyle).toContain('color: #2B4C7C;')
    expect(state.ringStyle).toContain('border-radius: 50%;')
  })
})
