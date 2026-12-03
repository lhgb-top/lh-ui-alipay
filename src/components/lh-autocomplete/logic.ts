/**
 * lh-autocomplete 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Autocomplete props 对齐（端内可行子集）：
 * model-value / options / case-sensitive / trim / placeholder / disabled /
 * open-on-focus / placement。事件 change / select / visible-change /
 * focus。share 的 filterSuggestions / getAutocompleteOptionValue 是真源。
 *
 * 【端内机制】触发器即 `<input id="lh-autocomplete-trigger"
 * class="lh-autocomplete__inner">`（受控值双绑）；建议面板在组件树内
 * 以内联 fixed style 定位（无 root-portal，同本仓浮层先例）+ 页内透明
 * 遮罩 + SelectorQuery 度量 + share computePosition（ts 层）。
 *
 * 【端内降级登记】
 * - 键盘导航（上下高亮 / Esc / Enter 选中）不接入：MP input 无按键事件，
 *   点击选项即选中
 * - highlight 跟随手势不接入（无键盘高亮态）；aria 属性 share
 *   getAutocompleteTriggerAria / getAutocompleteListboxAria /
 *   getAutocompleteOptionAria 已可落图（触发器 role=combobox / 面板
 *   role=listbox / 选项 role=option，见下方端侧展平函数）
 * - fetch-suggestions 函数类 prop 不接入：过滤统一走 options 静态列表
 *   + share filterSuggestions
 */
import {
  filterSuggestions,
  getAutocompleteListboxAria,
  getAutocompleteOptionAria,
  getAutocompleteOptionValue,
  getAutocompleteTriggerAria,
} from '@lh-ui/share/lib/core/autocomplete/logic'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'
import type { LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import { styleToString } from '../../utils/props'

/** autocomplete 组件的属性（端内可行子集） */
export interface LhAutocompleteProps {
  /** 当前值（输入态即查询串；选中后为选项的 value） */
  modelValue: string
  /** 选项（label 展示与输入回填，value 提交；可 disabled） */
  options: LhAutocompleteOption[]
  /** 过滤大小写敏感 */
  caseSensitive: boolean
  /** 过滤前 trim 查询串 */
  trim: boolean
  /** 占位符 */
  placeholder: string
  /** 禁用 */
  disabled: boolean
  /** 聚焦即展开建议面板 */
  openOnFocus: boolean
  /** 弹出方位 */
  placement: LhPlacement
}

/** 默认值与 plus / wxapp 的默认值一致（端内可行子集） */
export const LH_AUTOCOMPLETE_DEFAULTS: LhAutocompleteProps = {
  modelValue: '',
  options: [],
  caseSensitive: false,
  trim: true,
  placeholder: '',
  disabled: false,
  openOnFocus: true,
  placement: 'bottom',
}

/** 容器 class 列表 */
export function getAutocompleteClasses(
  props: LhAutocompleteProps,
  innerVisible: boolean,
): string[] {
  const classes = ['lh-autocomplete']
  if (props.disabled) classes.push('lh-autocomplete--disabled')
  if (innerVisible) classes.push('lh-autocomplete--visible')
  return classes
}

/** 建议过滤（share filterSuggestions 真源） */
export function filterAutocompleteSuggestions(
  options: LhAutocompleteOption[],
  query: string,
  props: LhAutocompleteProps,
): LhAutocompleteOption[] {
  return filterSuggestions(options, query, {
    caseSensitive: props.caseSensitive,
    trim: props.trim,
  })
}

/** 选项提交值（share getAutocompleteOptionValue 真源） */
export function getAutocompleteValue(option: LhAutocompleteOption): string | number {
  return getAutocompleteOptionValue(option)
}

/** 选项 class 列表 */
export function getAutocompleteOptionClasses(
  option: LhAutocompleteOption,
  selected: boolean,
): string[] {
  const classes = ['lh-autocomplete__option']
  if (selected) classes.push('lh-autocomplete__option--selected')
  if (option.disabled) classes.push('lh-autocomplete__option--disabled')
  return classes
}

/** 触发器 / 面板节点 id（AXML 静态 id，兼作 aria-controls 关联键） */
const AUTOCOMPLETE_PANEL_ID = 'lh-autocomplete-panel'

/**
 * 触发器（输入框）的 aria 属性（share getAutocompleteTriggerAria 真源，
 * 端侧展平为 AXML 可绑字段）：role=combobox + aria-expanded /
 * aria-haspopup=listbox / aria-controls 指向建议面板。
 *
 * 端上无键盘高亮，highlightedIndex 恒传 -1（aria-activedescendant
 * 不落图，share 在无高亮时本就省略该属性）。
 */
export interface LhAutocompleteTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
}

export function getAutocompleteTriggerAriaFields(visible: boolean): LhAutocompleteTriggerAria {
  const attrs = getAutocompleteTriggerAria({
    visible,
    listboxId: AUTOCOMPLETE_PANEL_ID,
    highlightedIndex: -1,
  })
  return {
    role: String(attrs.role ?? ''),
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
  }
}

/**
 * 建议面板的 aria（share getAutocompleteListboxAria 真源）：
 * role=listbox（面板元素 id 为 AXML 静态 id，无需再经属性绑定）。
 */
export function getAutocompletePanelRole(): string {
  return String(getAutocompleteListboxAria(AUTOCOMPLETE_PANEL_ID).role ?? '')
}

/**
 * 建议选项的 aria 属性（share getAutocompleteOptionAria 真源，
 * 端侧展平）：role=option + aria-selected + aria-disabled。
 *
 * 【登记】端上无键盘高亮，aria-selected 消费「选项值等于当前输入值」
 * 的命中态（与 --selected 修饰类的判定同源）。
 */
export interface LhAutocompleteOptionAria {
  role: string
  selected: boolean
  disabled: boolean
}

export function getAutocompleteOptionAriaFields(
  option: LhAutocompleteOption,
  selected: boolean,
  index: number,
): LhAutocompleteOptionAria {
  const attrs = getAutocompleteOptionAria({
    index,
    highlighted: selected,
    disabled: !!option.disabled,
  })
  return {
    role: String(attrs.role ?? ''),
    selected: attrs['aria-selected'] === true,
    disabled: attrs['aria-disabled'] === true,
  }
}

/** 弹层初始 style（隐藏占位，度量完成后替换） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（度量结果 + 触发器宽度） */
export function buildPopperStyle(
  top: number,
  left: number,
  zIndex: number,
  triggerWidth: number | null,
): string {
  const width = triggerWidth ? `width: ${Math.round(triggerWidth)}px;` : ''
  return `${styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })} ${width}`
}

/** 遮罩 style（全屏透明，捕获点击用于关闭） */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}
