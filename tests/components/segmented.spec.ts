/**
 * lh-segmented 逻辑层单测（share core segmented 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SEGMENTED_DEFAULTS,
  buildSegmentedOptions,
  getSegmentedClasses,
  getNextSegmentedValue,
  isGroupDisabled,
} from '../../src/components/lh-segmented/logic'
import type { LhSegmentedProps } from '../../src/components/lh-segmented/logic'
import type { LhSegmentedInput } from '../../src/components/lh-segmented/types'

const options: LhSegmentedInput[] = ['每日', { label: '每周', value: 'week' }, { label: '每月', value: 'month', disabled: true }]

const base: LhSegmentedProps = { ...LH_SEGMENTED_DEFAULTS, options }

describe('lh-segmented logic', () => {
  it('默认值与 LH_SEGMENTED_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_SEGMENTED_DEFAULTS.modelValue).toBeUndefined()
    expect(LH_SEGMENTED_DEFAULTS.disabled).toBe(false)
    expect(LH_SEGMENTED_DEFAULTS.block).toBe(false)
    expect(LH_SEGMENTED_DEFAULTS.options).toEqual([])
  })

  it('整组禁用判定（share isSegmentedDisabled 真源）：组禁用或全部选项禁用', () => {
    expect(isGroupDisabled(base)).toBe(false)
    expect(isGroupDisabled({ ...base, disabled: true })).toBe(true)
    expect(
      isGroupDisabled({
        ...base,
        disabled: false,
        options: [{ label: 'a', value: 'a', disabled: true }, { label: 'b', value: 'b', disabled: true }],
      }),
    ).toBe(true)
    expect(
      isGroupDisabled({
        ...base,
        disabled: false,
        options: [{ label: 'a', value: 'a', disabled: true }, { label: 'b', value: 'b' }],
      }),
    ).toBe(false)
  })

  it('根类名挂禁用 / 撑满修饰（share getSegmentedClassNames 真源）', () => {
    expect(getSegmentedClasses(base)).toEqual(['lh-segmented'])
    expect(getSegmentedClasses({ ...base, disabled: true })).toContain('lh-segmented--disabled')
    expect(getSegmentedClasses({ ...base, block: true })).toContain('lh-segmented--block')
    // 组级禁用同样落 --disabled（全部选项禁用）
    expect(
      getSegmentedClasses({
        ...base,
        options: [{ label: 'a', value: 'a', disabled: true }],
      }),
    ).toContain('lh-segmented--disabled')
  })

  it('选项规范化（share normalizeSegmentedOptions 真源）：字符串快捷写法 → { label, value, disabled }', () => {
    const view = buildSegmentedOptions(base)
    expect(view).toHaveLength(3)
    expect(view[0].key).toBe('每日')
    expect(view[0].label).toBe('每日')
    expect(view[0].value).toBe('每日')
    expect(view[0].disabled).toBe(false)
    expect(view[1].label).toBe('每周')
    expect(view[1].value).toBe('week')
    expect(view[2].disabled).toBe(true)
  })

  it('选中态：value === modelValue 挂 --checked', () => {
    const view = buildSegmentedOptions({ ...base, modelValue: 'week' })
    expect(view[1].selected).toBe(true)
    expect(view[1].classes).toContain('lh-segmented__option--checked')
    expect(view[0].selected).toBe(false)
    expect(view[0].classes).toBe('lh-segmented__option')
    // 无匹配值时无选中项
    expect(buildSegmentedOptions({ ...base, modelValue: 'none' }).every((item) => !item.selected)).toBe(true)
  })

  it('getNextSegmentedValue：禁用组 / 禁用项 / 已选中同值均不动作', () => {
    expect(getNextSegmentedValue({ ...base, modelValue: '每日' }, 'week')).toBe('week')
    expect(getNextSegmentedValue({ ...base, modelValue: 'week' }, 'week')).toBeUndefined()
    expect(getNextSegmentedValue({ ...base, modelValue: '每日' }, 'month')).toBeUndefined()
    expect(getNextSegmentedValue({ ...base, disabled: true }, 'week')).toBeUndefined()
    expect(getNextSegmentedValue({ ...base, modelValue: '每日' }, '未知值')).toBeUndefined()
  })

  it('数字 value 与字符串 value 共存（key 稳定去重）', () => {
    const view = buildSegmentedOptions({
      ...LH_SEGMENTED_DEFAULTS,
      options: [1, 2, { label: '三', value: 3 }],
      modelValue: 2,
    })
    expect(view.map((item) => item.value)).toEqual([1, 2, 3])
    expect(view[1].selected).toBe(true)
  })

  it('预计算选项视图可直接喂 setData：纯数据形态（无函数 / 无 Date）', () => {
    const view = buildSegmentedOptions(base)
    view.forEach((item) => {
      expect(typeof item.key).toBe('string')
      expect(typeof item.label).toBe('string')
      expect(['string', 'number']).toContain(typeof item.value)
      expect(typeof item.disabled).toBe('boolean')
      expect(typeof item.selected).toBe('boolean')
      expect(typeof item.classes).toBe('string')
    })
  })
})
