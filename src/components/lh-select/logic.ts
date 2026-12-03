/**
 * lh-select 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Select props 对齐：value / options / placeholder /
 * disabled / clearable / filterable / size / popperClass / zIndex；事件 change /
 * clear / visible-change / close / focus。
 * share 的 findSelectOption 是「值 → 选项」的真源。
 *
 * 【平台差异登记】
 * - 显隐受控（visible prop，与 lh-dropdown 同款）：点按触发器发 visible-change，
 *   由外层决定显隐；面板展开时渲染透明遮罩拦截层外点按（内联 fixed 定位）。
 * - 无 hover / 键盘语义：方向键高亮（share getNextListIndex /
 *   getSelectTriggerAria 的 activedescendant 链路）端上不落图，选项点按直接
 *   选中；aria 属性包经 logic 层展平为 camelCase 字段落图（触发器
 *   role=combobox + aria-expanded/haspopup/controls，面板 role=listbox，
 *   选项 role=option + aria-selected/aria-disabled，见下方展平函数）。
 * - filterable：触发器内渲染内置 <input> 过滤选项（query 为组件内部状态，
 *   选中后清空）；占位回退取语言包 select.placeholder。
 * - 无 DOM 测量与 popper 运行时，面板定位为 scss 预设（祖先 .lh-select 相对
 *   定位 + .lh-select__dropdown 绝对定位），z-index 走 props > 全局配置。
 * - 多选（multiple）/ 远程搜索端上不支持，留待后续批次。
 */
import {
  findSelectOption,
  getSelectListboxAria,
  getSelectOptionAria,
  getSelectTriggerAria,
} from '@lh-ui/share/lib/core/select/logic'
import type { LhSelectOption } from '@lh-ui/share/lib/core/select/types'
export type { LhSelectOption } from '@lh-ui/share/lib/core/select/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'

/** 下拉面板节点 id（AXML 静态 id，兼作 aria-controls 关联键） */
const SELECT_DROPDOWN_ID = 'lh-select-dropdown'

/** 选项（数据驱动形态，与 share LhSelectOption 对齐） */
export type LhSelectPropsOption = LhSelectOption

/** 选择器组件的属性 */
export interface LhSelectProps {
  /** 当前值（options[].value 之一；null/undefined 表示未选） */
  value: unknown
  /** 选项数据 */
  options: LhSelectOption[]
  /** 占位文案（未传时取语言包 select.placeholder） */
  placeholder: string
  /** 是否禁用 */
  disabled: boolean
  /** 是否可清空 */
  clearable: boolean
  /** 是否可过滤（触发器内的输入框按 label 过滤选项） */
  filterable: boolean
  /** 尺寸 */
  size: string | undefined
  /** 下拉面板是否展开（受控） */
  visible: boolean
  /** 弹出层自定义类名 */
  popperClass: string
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus 的 withDefaults 对齐 */
export const LH_SELECT_DEFAULTS: LhSelectProps = {
  value: null,
  options: [] as LhSelectOption[],
  placeholder: '',
  disabled: false,
  clearable: false,
  filterable: false,
  size: undefined,
  visible: false,
  popperClass: '',
  zIndex: undefined,
}

/** change 事件 detail 形态 */
export interface LhSelectChangeEventDetail {
  value: unknown
  option: LhSelectOption | undefined
  index: number
}

/** 当前值命中的选项（share findSelectOption 真源，按 Object.is 匹配） */
export function getSelectedOption(props: LhSelectProps): LhSelectOption | undefined {
  return findSelectOption(props.options, props.value)
}

/** 是否已选中（命中选项才算，未命中值的 value 视为未选） */
export function hasSelectedValue(props: LhSelectProps): boolean {
  return getSelectedOption(props) !== undefined
}

/** 触发器文案：选中 label，否则占位（语言包 select.placeholder 兜底） */
export function getTriggerLabel(props: LhSelectProps): string {
  const option = getSelectedOption(props)
  if (option) return option.label
  return props.placeholder || lhlocale.t('select.placeholder', '请选择')
}

/** 空面板文案：过滤无结果取 noMatch，无数据取 noData（语言包真源） */
export function getEmptyText(props: LhSelectProps, query: string): string {
  if (props.filterable && query) return lhlocale.t('select.noMatch', '无匹配数据')
  return lhlocale.t('select.noData', '暂无数据')
}

/** size 优先级：props > ConfigProvider 全局 > medium */
function resolveSize(props: LhSelectProps): string {
  return props.size || getLhConfig().size || 'medium'
}

/**
 * 计算 class 列表
 *
 * share select core 无类名函数（core 只承载选项匹配 / 键盘导航），修饰类按
 * share styles/select 的 BEM 在端侧组装：lh-select / --open / --small /
 * --large / --disabled（medium 为基础样式不产出修饰类）。
 */
export function getSelectClasses(props: LhSelectProps): string[] {
  const size = resolveSize(props)
  return [
    'lh-select',
    ...(props.visible ? ['lh-select--open'] : []),
    ...(size === 'small' || size === 'large' ? [`lh-select--${size}`] : []),
    ...(props.disabled ? ['lh-select--disabled'] : []),
  ]
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhSelectProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 下拉面板内联样式（z-index 覆盖遮罩；定位走 scss 预设） */
export function getSelectDropdownStyleText(props: LhSelectProps): string {
  const zIndex = resolveZIndex(props)
  return zIndex !== undefined ? `z-index: ${zIndex};` : ''
}

/**
 * 预计算选项渲染视图（直接喂 setData）：
 * filterable 时按 query 过滤 label；每项含下标与 class 字符串与 aria 展平字段，
 * 模板零计算渲染。
 */
export interface LhSelectOptionView {
  /** 原始选项下标（过滤后仍指向 props.options，模板经 data- 回传给 ts 层） */
  index: number
  key: string
  label: string
  classes: string
  disabled: boolean
  /** 选项 aria（share getSelectOptionAria 真源展平） */
  ariaRole: string
  ariaSelected: boolean
  ariaDisabled: boolean
}

export function buildSelectOptions(props: LhSelectProps, query: string): LhSelectOptionView[] {
  const queryText = props.filterable && query ? query.toLowerCase() : ''
  return props.options
    .map((option, index) => ({ option, index }))
    .filter(({ option }) => {
      if (!queryText) return true
      return option.label.toLowerCase().includes(queryText)
    })
    .map(({ option, index }) => {
      const selected = Object.is(option.value, props.value)
      const attrs = getSelectOptionAria({ index, selected, disabled: !!option.disabled })
      return {
        index,
        key: String(index),
        label: option.label,
        classes: [
          'lh-select__option',
          ...(selected ? ['lh-select__option--selected'] : []),
          ...(option.disabled ? ['lh-select__option--disabled'] : []),
        ].join(' '),
        disabled: !!option.disabled,
        ariaRole: String(attrs.role ?? ''),
        ariaSelected: attrs['aria-selected'] === true,
        ariaDisabled: attrs['aria-disabled'] === true,
      }
    })
}

/**
 * 触发器的 aria 属性（share getSelectTriggerAria 真源，端侧展平为 AXML
 * 可绑字段）：role=combobox + aria-expanded / aria-haspopup=listbox /
 * aria-controls 指向下拉面板；禁用时附 aria-disabled。
 *
 * 端上无键盘高亮，highlightedIndex 恒传 -1（aria-activedescendant 不落图）。
 */
export interface LhSelectTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getSelectTriggerAriaFields(props: LhSelectProps): LhSelectTriggerAria {
  const attrs = getSelectTriggerAria({
    visible: props.visible,
    listboxId: SELECT_DROPDOWN_ID,
    highlightedIndex: -1,
  })
  return {
    role: String(attrs.role ?? ''),
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/** 下拉面板的 aria（share getSelectListboxAria 真源）：role=listbox */
export function getSelectDropdownRole(): string {
  return String(getSelectListboxAria(SELECT_DROPDOWN_ID).role ?? '')
}

/** 受控切换的目标 visible（禁用 / filterable 已展开时不响应） */
export function getNextVisible(props: LhSelectProps): boolean | undefined {
  if (props.disabled) return undefined
  if (props.filterable && props.visible) return undefined
  return !props.visible
}
