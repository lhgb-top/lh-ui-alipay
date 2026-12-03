/**
 * lh-switch 逻辑层单测（share core switch 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SWITCH_DEFAULTS,
  getSwitchAriaAttrs,
  getSwitchClasses,
  getSwitchLabelText,
} from '../../src/components/lh-switch/logic'
import type { LhSwitchProps } from '../../src/components/lh-switch/logic'

const base: LhSwitchProps = { ...LH_SWITCH_DEFAULTS }

describe('lh-switch logic', () => {
  it('默认值与 LH_SWITCH_DEFAULTS 一致', () => {
    expect(LH_SWITCH_DEFAULTS.checked).toBe(false)
    expect(LH_SWITCH_DEFAULTS.disabled).toBe(false)
    expect(LH_SWITCH_DEFAULTS.loading).toBe(false)
    expect(LH_SWITCH_DEFAULTS.size).toBeUndefined()
    expect(LH_SWITCH_DEFAULTS.activeText).toBe('')
    expect(LH_SWITCH_DEFAULTS.inactiveText).toBe('')
  })

  it('未选时取 inactiveText（share getSwitchLabel 真源）', () => {
    expect(
      getSwitchLabelText({ ...base, activeText: '开', inactiveText: '关' }),
    ).toBe('关')
  })

  it('选中后取 activeText', () => {
    expect(
      getSwitchLabelText({ ...base, checked: true, activeText: '开', inactiveText: '关' }),
    ).toBe('开')
  })

  it('文案未设时返回空串（模板不渲染文案节点）', () => {
    expect(getSwitchLabelText(base)).toBe('')
    expect(getSwitchLabelText({ ...base, checked: true })).toBe('')
  })

  it('类名挂 checked / disabled / loading / 尺寸修饰（share getSwitchClassNames 真源）', () => {
    expect(getSwitchClasses(base)).toEqual(['lh-switch', 'lh-switch--medium'])
    expect(getSwitchClasses({ ...base, checked: true })).toContain('lh-switch--checked')
    expect(getSwitchClasses({ ...base, disabled: true })).toContain('lh-switch--disabled')
    expect(getSwitchClasses({ ...base, loading: true })).toContain('lh-switch--loading')
    expect(getSwitchClasses({ ...base, size: 'small' })).toContain('lh-switch--small')
    expect(getSwitchClasses({ ...base, size: 'large' })).toContain('lh-switch--large')
    // 空尺寸走全局配置兜底 → medium
    expect(getSwitchClasses({ ...base, size: '' })).toContain('lh-switch--medium')
  })

  it('全开修饰时类名成套产出', () => {
    const classes = getSwitchClasses({
      ...base,
      checked: true,
      disabled: true,
      loading: true,
      size: 'large',
    })
    expect(classes).toEqual([
      'lh-switch',
      'lh-switch--checked',
      'lh-switch--disabled',
      'lh-switch--loading',
      'lh-switch--large',
    ])
  })

  it('文案与类名输出可直接喂 setData（纯字符串形态）', () => {
    expect(typeof getSwitchLabelText({ ...base, activeText: '开', inactiveText: '关' })).toBe(
      'string',
    )
    getSwitchClasses({ ...base, checked: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })

  it('aria 属性包（share getSwitchAria 真源）：role/checked/disabled/label', () => {
    expect(getSwitchAriaAttrs({ ...base, activeText: '开', inactiveText: '关' })).toEqual({
      role: 'switch',
      checked: false,
      disabled: false,
      label: '关',
    })
    // 选中取 activeText
    expect(getSwitchAriaAttrs({ ...base, checked: true, activeText: '开' })).toMatchObject({
      checked: true,
      label: '开',
    })
    // disabled / loading 都输出 aria-disabled（share getSwitchAria 真源）
    expect(getSwitchAriaAttrs({ ...base, disabled: true }).disabled).toBe(true)
    expect(getSwitchAriaAttrs({ ...base, loading: true }).disabled).toBe(true)
    // 文案未设时空串（AXML 无法条件渲染属性，空值落图限制见 logic.ts 登记）
    expect(getSwitchAriaAttrs(base).label).toBe('')
  })
})
