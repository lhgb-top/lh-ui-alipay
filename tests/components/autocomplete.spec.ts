/**
 * lh-autocomplete 逻辑层单测（share core autocomplete 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  buildMaskStyle,
  buildPopperStyle,
  filterAutocompleteSuggestions,
  getAutocompleteClasses,
  getAutocompleteOptionAriaFields,
  getAutocompleteOptionClasses,
  getAutocompletePanelRole,
  getAutocompleteTriggerAriaFields,
  getAutocompleteValue,
  getInitialPopperStyle,
  LH_AUTOCOMPLETE_DEFAULTS,
} from '../../src/components/lh-autocomplete/logic'
import type { LhAutocompleteProps } from '../../src/components/lh-autocomplete/logic'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'

const options: LhAutocompleteOption[] = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou', disabled: true },
]

const base: LhAutocompleteProps = { ...LH_AUTOCOMPLETE_DEFAULTS, options }

describe('lh-autocomplete logic', () => {
  it('默认值与 LH_AUTOCOMPLETE_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_AUTOCOMPLETE_DEFAULTS.modelValue).toBe('')
    expect(LH_AUTOCOMPLETE_DEFAULTS.caseSensitive).toBe(false)
    expect(LH_AUTOCOMPLETE_DEFAULTS.trim).toBe(true)
    expect(LH_AUTOCOMPLETE_DEFAULTS.openOnFocus).toBe(true)
    expect(LH_AUTOCOMPLETE_DEFAULTS.placement).toBe('bottom')
  })

  it('建议过滤（share filterSuggestions 真源：大小写 / trim / disabled 不过滤）', () => {
    expect(filterAutocompleteSuggestions(options, '北', base)).toHaveLength(1)
    expect(filterAutocompleteSuggestions(options, '北', base)[0].value).toBe('beijing')
    expect(filterAutocompleteSuggestions(options, '', base)).toHaveLength(3)
    expect(
      filterAutocompleteSuggestions(options, ' 北 ', { ...base, trim: false }),
    ).toHaveLength(0)
    expect(
      filterAutocompleteSuggestions(options, ' 北 ', { ...base, trim: true }),
    ).toHaveLength(1)
  })

  it('选项提交值（share getAutocompleteOptionValue 真源）', () => {
    expect(getAutocompleteValue(options[0])).toBe('beijing')
    expect(getAutocompleteValue({ label: 'only' })).toBe('only')
  })

  it('容器与选项类名（端内组装：--disabled / --visible / 选项 selected / disabled）', () => {
    expect(getAutocompleteClasses(base, false)).toEqual(['lh-autocomplete'])
    expect(getAutocompleteClasses(base, true)).toContain('lh-autocomplete--visible')
    expect(getAutocompleteClasses({ ...base, disabled: true }, false)).toContain(
      'lh-autocomplete--disabled',
    )
    expect(getAutocompleteOptionClasses(options[0], true)).toEqual([
      'lh-autocomplete__option',
      'lh-autocomplete__option--selected',
    ])
    expect(getAutocompleteOptionClasses(options[2], false)).toContain(
      'lh-autocomplete__option--disabled',
    )
  })

  it('弹层内联样式：初始隐藏占位 / 最终定位 + 触发器宽度 / 全屏遮罩', () => {
    expect(getInitialPopperStyle()).toContain('visibility: hidden;')
    const style = buildPopperStyle(100, 20, 2001, 320)
    expect(style).toContain('position: fixed;')
    expect(style).toContain('top: 100px;')
    expect(style).toContain('left: 20px;')
    expect(style).toContain('z-index: 2001;')
    expect(style).toContain('width: 320px;')
    expect(buildMaskStyle(2000)).toContain('position: fixed;')
  })

  it('aria 来自 share getAutocompleteTriggerAria / ListboxAria / OptionAria（展开 / 命中 / 禁用联动）', () => {
    // 触发器：role=combobox + 展开态 / haspopup / controls
    const collapsed = getAutocompleteTriggerAriaFields(false)
    expect(collapsed.role).toBe('combobox')
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('listbox')
    expect(collapsed.controls).toBe('lh-autocomplete-panel')
    expect(getAutocompleteTriggerAriaFields(true).expanded).toBe(true)
    // 建议面板：role=listbox（share getAutocompleteListboxAria 真源）
    expect(getAutocompletePanelRole()).toBe('listbox')
    // 选项：role=option + aria-selected 命中当前输入值 + aria-disabled
    const hit = getAutocompleteOptionAriaFields(options[0], true, 0)
    expect(hit.role).toBe('option')
    expect(hit.selected).toBe(true)
    expect(hit.disabled).toBe(false)
    expect(getAutocompleteOptionAriaFields(options[0], false, 0).selected).toBe(false)
    expect(getAutocompleteOptionAriaFields(options[2], false, 2).disabled).toBe(true)
  })
})
