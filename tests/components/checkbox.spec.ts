/**
 * lh-checkbox 逻辑层单测（share core checkbox 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_CHECKBOX_DEFAULTS,
  getCheckboxAria,
  getCheckboxClasses,
  isValueChecked,
  toggleValues,
} from '../../src/components/lh-checkbox/logic'
import type { LhCheckboxProps } from '../../src/components/lh-checkbox/logic'

const base: LhCheckboxProps = { ...LH_CHECKBOX_DEFAULTS }

describe('lh-checkbox logic', () => {
  it('默认值与 LH_CHECKBOX_DEFAULTS 一致', () => {
    expect(LH_CHECKBOX_DEFAULTS.value).toBeUndefined()
    expect(LH_CHECKBOX_DEFAULTS.label).toBe('')
    expect(LH_CHECKBOX_DEFAULTS.disabled).toBe(false)
    expect(LH_CHECKBOX_DEFAULTS.checked).toBe(false)
  })

  it('选中集合判定走 Object.is（share isCheckboxChecked 真源）', () => {
    expect(isValueChecked(['a', 'b'], 'a')).toBe(true)
    expect(isValueChecked(['a', 'b'], 'c')).toBe(false)
    expect(isValueChecked([], 'a')).toBe(false)
    // 严格相等：数字 1 不等于字符串 '1'
    expect(isValueChecked([1], '1')).toBe(false)
    expect(isValueChecked([1], 1)).toBe(true)
    // NaN 唯一自等
    expect(isValueChecked([Number.NaN], Number.NaN)).toBe(true)
  })

  it('切换已选集合不可变（share toggleCheckboxValue 真源）', () => {
    const origin = ['a']
    expect(toggleValues(origin, 'b', true)).toEqual(['a', 'b'])
    // 原数组未被修改
    expect(origin).toEqual(['a'])
    expect(toggleValues(['a', 'b'], 'a', false)).toEqual(['b'])
    // 已存在再选中：去重后追加到末尾（顺序语义）
    expect(toggleValues(['a', 'b'], 'a', true)).toEqual(['b', 'a'])
    // 取消一个不在集合内的值：原样返回
    expect(toggleValues(['a'], 'z', false)).toEqual(['a'])
    expect(toggleValues([], 'a', false)).toEqual([])
  })

  it('checkbox class 列表：checked / disabled 修饰', () => {
    expect(getCheckboxClasses(base)).toEqual(['lh-checkbox'])
    expect(getCheckboxClasses({ ...base, checked: true })).toContain('lh-checkbox--checked')
    expect(getCheckboxClasses({ ...base, disabled: true })).toContain('lh-checkbox--disabled')
    expect(
      getCheckboxClasses({ ...base, checked: true, disabled: true }),
    ).toEqual(['lh-checkbox', 'lh-checkbox--checked', 'lh-checkbox--disabled'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getCheckboxClasses({ ...base, checked: true, disabled: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })

  it('aria 属性包（getCheckboxAria，share 无 checkbox 专属 aria 的端侧纯函数）', () => {
    expect(getCheckboxAria({ ...base, label: '选项' })).toEqual({
      role: 'checkbox',
      checked: false,
      disabled: false,
      label: '选项',
    })
    expect(
      getCheckboxAria({ ...base, checked: true, disabled: true, label: '同意' }),
    ).toEqual({ role: 'checkbox', checked: true, disabled: true, label: '同意' })
    // label 未设时空串（AXML 无法条件渲染属性，空值落图限制见 logic.ts 登记）
    expect(getCheckboxAria(base).label).toBe('')
  })
})
