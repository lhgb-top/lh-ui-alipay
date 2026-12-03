/**
 * lh-select 逻辑层单测（share core select 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SELECT_DEFAULTS,
  buildSelectOptions,
  getEmptyText,
  getNextVisible,
  getSelectClasses,
  getSelectDropdownRole,
  getSelectDropdownStyleText,
  getSelectTriggerAriaFields,
  getSelectedOption,
  getTriggerLabel,
  hasSelectedValue,
} from '../../src/components/lh-select/logic'
import type { LhSelectOption, LhSelectProps } from '../../src/components/lh-select/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const options: LhSelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '西瓜', value: 'melon', disabled: true },
]

const base: LhSelectProps = { ...LH_SELECT_DEFAULTS, options }

describe('lh-select logic', () => {
  it('默认值与 LH_SELECT_DEFAULTS 一致', () => {
    expect(LH_SELECT_DEFAULTS.value).toBeNull()
    expect(LH_SELECT_DEFAULTS.options).toEqual([])
    expect(LH_SELECT_DEFAULTS.disabled).toBe(false)
    expect(LH_SELECT_DEFAULTS.clearable).toBe(false)
    expect(LH_SELECT_DEFAULTS.filterable).toBe(false)
    expect(LH_SELECT_DEFAULTS.visible).toBe(false)
  })

  it('值 → 选项匹配（share findSelectOption 真源，Object.is）', () => {
    expect(getSelectedOption({ ...base, value: 'banana' })?.label).toBe('香蕉')
    expect(getSelectedOption({ ...base, value: 'unknown' })).toBeUndefined()
    expect(hasSelectedValue({ ...base, value: 'apple' })).toBe(true)
    expect(hasSelectedValue({ ...base, value: null })).toBe(false)
    expect(hasSelectedValue({ ...base, value: 'unknown' })).toBe(false)
  })

  it('触发器文案：选中 label，否则占位（语言包 select.placeholder 兜底）', () => {
    expect(getTriggerLabel({ ...base, value: 'apple' })).toBe('苹果')
    expect(getTriggerLabel({ ...base })).toBe('请选择')
    expect(getTriggerLabel({ ...base, placeholder: '挑一个' })).toBe('挑一个')
    expect(getTriggerLabel({ ...base, value: 'unknown' })).toBe('请选择')
  })

  it('空面板文案：过滤无结果取 noMatch，无数据取 noData', () => {
    expect(getEmptyText({ ...base }, '')).toBe('暂无数据')
    expect(getEmptyText({ ...base, filterable: true }, '不存在')).toBe('无匹配数据')
    expect(getEmptyText({ ...base, filterable: true }, '')).toBe('暂无数据')
  })

  it('类名：lh-select 基类 + open / 尺寸 / 禁用修饰', () => {
    expect(getSelectClasses({ ...base })[0]).toBe('lh-select')
    expect(getSelectClasses({ ...base, visible: true })).toContain('lh-select--open')
    expect(getSelectClasses({ ...base, size: 'small' })).toContain('lh-select--small')
    expect(getSelectClasses({ ...base, size: 'large' })).toContain('lh-select--large')
    expect(getSelectClasses({ ...base, size: 'medium' })).not.toContain('lh-select--medium')
    expect(getSelectClasses({ ...base, disabled: true })).toContain('lh-select--disabled')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getSelectDropdownStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getSelectDropdownStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('预计算选项视图：选中 / 禁用修饰类，可直接喂 setData', () => {
    const items = buildSelectOptions({ ...base, value: 'banana' }, '')
    expect(items).toHaveLength(3)
    expect(items[0].key).toBe('0')
    expect(items[0].index).toBe(0)
    expect(items[0].classes).toBe('lh-select__option')
    expect(items[1].classes).toContain('lh-select__option--selected')
    expect(items[2].classes).toContain('lh-select__option--disabled')
    items.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
    })
  })

  it('filterable 按 label 过滤，且保留原始下标', () => {
    const items = buildSelectOptions({ ...base, filterable: true }, '蕉')
    expect(items).toHaveLength(1)
    expect(items[0].label).toBe('香蕉')
    expect(items[0].index).toBe(1)
    // 过滤为空时走 empty 文案路径（视图层配套断言）
    expect(buildSelectOptions({ ...base, filterable: true }, 'zzz')).toHaveLength(0)
  })

  it('受控切换：禁用 / filterable 已展开时不响应（平台简化登记：无键盘高亮）', () => {
    expect(getNextVisible({ ...base, visible: false })).toBe(true)
    expect(getNextVisible({ ...base, visible: true })).toBe(false)
    expect(getNextVisible({ ...base, disabled: true })).toBeUndefined()
    expect(getNextVisible({ ...base, filterable: true, visible: true })).toBeUndefined()
    expect(getNextVisible({ ...base, filterable: true, visible: false })).toBe(true)
  })

  it('aria 来自 share getSelectTriggerAria / ListboxAria / OptionAria（展开 / 选中 / 禁用联动）', () => {
    // 触发器：role=combobox + 展开态 / haspopup / controls / 禁用
    const collapsed = getSelectTriggerAriaFields({ ...base, visible: false })
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('listbox')
    expect(collapsed.controls).toBe('lh-select-dropdown')
    expect(getSelectTriggerAriaFields({ ...base, visible: true }).expanded).toBe(true)
    expect(getSelectTriggerAriaFields({ ...base, disabled: true }).disabled).toBe(true)
    // 面板容器：role=listbox（share getSelectListboxAria 真源）
    expect(getSelectDropdownRole()).toBe('listbox')
    // 选项：role=option + aria-selected 命中当前值 + aria-disabled
    const items = buildSelectOptions({ ...base, value: 'banana' }, '')
    expect(items[0].ariaRole).toBe('option')
    expect(items[0].ariaSelected).toBe(false)
    expect(items[1].ariaSelected).toBe(true)
    expect(items[2].ariaDisabled).toBe(true)
  })
})
