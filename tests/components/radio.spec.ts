/**
 * lh-radio 逻辑层单测（share core radio 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_RADIO_DEFAULTS,
  LH_RADIO_TYPES,
  getRadioAria,
  getRadioClasses,
  isRadioSelected,
} from '../../src/components/lh-radio/logic'
import type { LhRadioProps } from '../../src/components/lh-radio/logic'

const base: LhRadioProps = { ...LH_RADIO_DEFAULTS }

describe('lh-radio logic', () => {
  it('默认值与 LH_RADIO_DEFAULTS 一致', () => {
    expect(LH_RADIO_DEFAULTS.value).toBeUndefined()
    expect(LH_RADIO_DEFAULTS.label).toBe('')
    expect(LH_RADIO_DEFAULTS.disabled).toBe(false)
    expect(LH_RADIO_DEFAULTS.modelValue).toBeUndefined()
    expect(LH_RADIO_DEFAULTS.type).toBe('primary')
  })

  it('语义类型白名单与 share LH_TYPES_CONST 一致', () => {
    expect(LH_RADIO_TYPES).toEqual({
      success: 'success',
      warning: 'warning',
      error: 'error',
      info: 'info',
      danger: 'danger',
    })
  })

  it('选中判定走 Object.is（share isRadioChecked 真源）', () => {
    expect(
      isRadioSelected({ ...base, value: 'b', modelValue: 'b' }),
    ).toBe(true)
    expect(
      isRadioSelected({ ...base, value: 'b', modelValue: 'a' }),
    ).toBe(false)
    // modelValue 未设（undefined === undefined → 选中未设值项）
    expect(isRadioSelected({ ...base, value: undefined, modelValue: undefined })).toBe(true)
    expect(isRadioSelected({ ...base, value: undefined, modelValue: 'a' })).toBe(false)
    // 严格相等：数字与字符串不等价
    expect(isRadioSelected({ ...base, value: 1, modelValue: '1' })).toBe(false)
    expect(isRadioSelected({ ...base, value: 1, modelValue: 1 })).toBe(true)
  })

  it('类名挂 type 语义修饰 + 选中 / 禁用修饰', () => {
    const classes = getRadioClasses({ ...base, value: 'b', modelValue: 'b' })
    expect(classes[0]).toBe('lh-radio')
    expect(classes).toContain('lh-radio--primary')
    expect(classes).toContain('lh-radio--checked')
    expect(getRadioClasses({ ...base, type: 'success' })).toContain('lh-radio--success')
    expect(getRadioClasses({ ...base, disabled: true })).toContain('lh-radio--disabled')
    expect(
      getRadioClasses({ ...base, value: 'b', modelValue: 'a' }),
    ).not.toContain('lh-radio--checked')
  })

  it('空 type 不产出修饰类（选中态独立于 type）', () => {
    expect(getRadioClasses({ ...base, value: 'a', modelValue: 'b', type: '' })).toEqual([
      'lh-radio',
    ])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getRadioClasses({ ...base, value: 'b', modelValue: 'b', disabled: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })

  it('aria 属性包（getRadioAria，share 无 radio 专属 aria 的端侧纯函数）', () => {
    // 选中态走 share isRadioChecked 真源（Object.is 比较）
    expect(
      getRadioAria({ ...base, value: 'b', modelValue: 'b', label: '选项 B' }),
    ).toEqual({ role: 'radio', checked: true, disabled: false, label: '选项 B' })
    expect(
      getRadioAria({ ...base, value: 'b', modelValue: 'a' }).checked,
    ).toBe(false)
    expect(
      getRadioAria({ ...base, value: 'a', modelValue: 'b', disabled: true, label: '禁用项' }),
    ).toEqual({
      role: 'radio',
      checked: false,
      disabled: true,
      label: '禁用项',
    })
    // label 未设时空串（AXML 无法条件渲染属性，空值落图限制见 logic.ts 登记）
    expect(getRadioAria(base).label).toBe('')
  })
})
