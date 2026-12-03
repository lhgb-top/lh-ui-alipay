/**
 * lh-input 逻辑层单测（share core input 契约的端侧包装）
 *
 * 模板类名修复后的行为断言：label 元素挂 --float，wrapper 挂
 * --label-<position> 落点；内联样式经 styleToString 序列化为 kebab-case。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_INPUT_DEFAULTS,
  clampInputValue,
  getInputStyleText,
  getLabelClasses,
  getWrapperClasses,
  getWordCountText,
  shouldShowLimit,
} from '../../src/components/lh-input/logic'
import type { LhInputProps } from '../../src/components/lh-input/logic'

const base: LhInputProps = { ...LH_INPUT_DEFAULTS }

describe('lh-input logic', () => {
  it('默认值与 LH_INPUT_DEFAULTS 一致', () => {
    expect(LH_INPUT_DEFAULTS.value).toBe('')
    expect(LH_INPUT_DEFAULTS.type).toBe('text')
    expect(LH_INPUT_DEFAULTS.size).toBeUndefined()
    expect(LH_INPUT_DEFAULTS.label).toBe('')
    expect(LH_INPUT_DEFAULTS.labelPosition).toBe('float')
    expect(LH_INPUT_DEFAULTS.placeholder).toBe('')
    expect(LH_INPUT_DEFAULTS.password).toBe(false)
    expect(LH_INPUT_DEFAULTS.disabled).toBe(false)
    expect(LH_INPUT_DEFAULTS.clearable).toBe(false)
    expect(LH_INPUT_DEFAULTS.showWordLimit).toBe(false)
    expect(LH_INPUT_DEFAULTS.maxlength).toBeUndefined()
    expect(LH_INPUT_DEFAULTS.minlength).toBeUndefined()
    expect(LH_INPUT_DEFAULTS.focused).toBe(false)
  })

  it('float label 浮起：聚焦或有值（share isInputLabelFloating 真源）', () => {
    expect(
      getLabelClasses({ value: '', focused: true, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: 'abc', focused: false, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: '', focused: false, labelPosition: 'float' }),
    ).not.toContain('lh-input__label--float')
  })

  it('静态位置（top / left / right / bottom）不浮动', () => {
    expect(
      getLabelClasses({ value: 'abc', focused: true, labelPosition: 'top' }),
    ).not.toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: 'abc', focused: true, labelPosition: 'left' }),
    ).not.toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: 'abc', focused: true, labelPosition: 'right' }),
    ).not.toContain('lh-input__label--float')
  })

  it('label 元素类名恒含基类 lh-input__label', () => {
    expect(getLabelClasses({ value: '', focused: false, labelPosition: 'float' })).toEqual([
      'lh-input__label',
    ])
  })

  it('wrapper 修饰：has-label / has-value，label 位置落点 --label-<position>', () => {
    const classes = getWrapperClasses({ ...base, value: 'x', label: '名' })
    expect(classes[0]).toBe('lh-input')
    expect(classes).toContain('lh-input__wrapper--has-label')
    expect(classes).toContain('lh-input__wrapper--has-value')
    // float 位置落点
    expect(classes).toContain('lh-input__wrapper--label-float')
    // 静态右置 label 落点（模板类名修复后断言）
    expect(
      getWrapperClasses({ ...base, label: '名', labelPosition: 'right' }),
    ).toContain('lh-input__wrapper--label-right')
    expect(
      getWrapperClasses({ ...base, label: '名', labelPosition: 'left' }),
    ).toContain('lh-input__wrapper--label-left')
  })

  it('wrapper 无 label / 无值时不产出对应修饰类', () => {
    const classes = getWrapperClasses({ ...base })
    expect(classes).toContain('lh-input__wrapper--label-float')
    expect(classes).not.toContain('lh-input__wrapper--has-label')
    expect(classes).not.toContain('lh-input__wrapper--has-value')
  })

  it('wrapper 禁用修饰', () => {
    expect(getWrapperClasses({ ...base, disabled: true })).toContain('lh-input--disabled')
    expect(getWrapperClasses({ ...base, disabled: false })).not.toContain('lh-input--disabled')
  })

  it('字数统计：count/maxlength，未设上限显示 ∞（share getWordCount 真源）', () => {
    expect(getWordCountText({ ...base, value: 'abc', maxlength: 20 })).toBe('3/20')
    expect(getWordCountText({ ...base, value: '', maxlength: 20 })).toBe('0/20')
    expect(getWordCountText({ ...base, value: 'abc', maxlength: undefined })).toBe('3/∞')
  })

  it('字数统计展示开关：showWordLimit 强制开，否则由 maxlength / minlength 存在性决定', () => {
    expect(shouldShowLimit({ ...base, showWordLimit: false, maxlength: 20 })).toBe(true)
    expect(shouldShowLimit({ ...base, showWordLimit: false, maxlength: undefined })).toBe(false)
    expect(shouldShowLimit({ ...base, showWordLimit: false, minlength: 5 })).toBe(true)
    expect(shouldShowLimit({ ...base, showWordLimit: true, maxlength: undefined })).toBe(true)
  })

  it('控件内联样式：尺寸映射 padding + font-size，序列化为 kebab-case（share getInputStyle 真源）', () => {
    // 默认 medium（size 未设走全局配置兜底，全局未设亦 medium）
    const text = getInputStyleText({ ...base })
    expect(text).toContain('font-size: 14px;')
    expect(text).toContain('padding: 8px 12px;')
    // 显式档位
    expect(getInputStyleText({ ...base, size: 'large' })).toContain('font-size: 16px;')
    expect(getInputStyleText({ ...base, size: 'small' })).toContain('font-size: 12px;')
    // 未知尺寸回退 medium
    expect(getInputStyleText({ ...base, size: 'huge' })).toContain('font-size: 14px;')
  })

  it('输入值钳制：maxlength 截断、未设不处理（share clampString 真源）', () => {
    expect(clampInputValue('abcdef', 3)).toBe('abc')
    expect(clampInputValue('abc', 3)).toBe('abc')
    expect(clampInputValue('abcdef', undefined)).toBe('abcdef')
    expect(clampInputValue('', 10)).toBe('')
  })

  it('预计算视图可直接喂 setData：类名与样式均为字符串形态', () => {
    const classes = getWrapperClasses({ ...base, value: 'x', label: '名', labelPosition: 'right' })
    expect(classes.every((c) => typeof c === 'string')).toBe(true)
    expect(typeof getInputStyleText({ ...base })).toBe('string')
    expect(typeof getWordCountText({ ...base, maxlength: 10 })).toBe('string')
  })
})
