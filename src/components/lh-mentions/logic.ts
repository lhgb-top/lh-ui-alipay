/**
 * lh-mentions 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Mentions props 对齐（端内可行子集）：
 * model-value / options / prefix / placeholder / disabled / multiline。
 * 事件 change / select / visible-change（wxapp 的 update:model-value 端上
 * 以 change 承载，见 ts 层头注释）。share 的 getMentionContext /
 * insertMention / filterMentionOptions / getMentions 是真源。
 *
 * 【端内机制】输入框（multiline 走 textarea）输入时以「文本末尾」作为
 * 光标位置（MP input 不暴露真实光标位置）计算提及上下文，活动时展示
 * 建议面板（组件树内内联 fixed 定位 + SelectorQuery 度量 + 页内透明
 * 遮罩，ts 层）；选中写回 `prefix + label + 空格`（share insertMention
 * 真源）。
 *
 * 【端内降级登记】
 * - 光标位置不可读取：MP input 的 onInput 不携带光标位置，一律以文本
 *   末尾作为光标（仅支持「在文本尾部 @ 触发」的形态，光标中间位置的
 *   @ 触发不支持，与 wxapp / uniapp MP 分支同口径）
 * - 键盘导航不接入（MP 无键盘事件）；aria 属性走 share
 *   getMentionsTriggerAria / getMentionsListboxAria /
 *   getMentionOptionAria 真源（触发器 role=combobox / 面板 role=listbox /
 *   选项 role=option，见下方端侧展平函数）
 */
import {
  filterMentionOptions,
  getMentionContext,
  getMentionOptionAria,
  getMentions,
  getMentionsListboxAria,
  getMentionsTriggerAria,
  insertMention,
} from '@lh-ui/share/lib/core/mentions/logic'
import type {
  LhMentionContext,
  LhMentionOption,
} from '@lh-ui/share/lib/core/mentions/types'
import { styleToString } from '../../utils/props'

/** mentions 组件的属性（端内可行子集） */
export interface LhMentionsProps {
  /** 当前文本（含 @ 片段） */
  modelValue: string
  /** 候选成员（label 展示与写回文本，value 为机器标识；可 disabled） */
  options: LhMentionOption[]
  /** 触发字符（默认 '@'） */
  prefix: string
  /** 占位符 */
  placeholder: string
  /** 禁用 */
  disabled: boolean
  /** 多行（textarea 形态） */
  multiline: boolean
}

/** 默认值与 plus / wxapp 的默认值一致（端内可行子集） */
export const LH_MENTIONS_DEFAULTS: LhMentionsProps = {
  modelValue: '',
  options: [],
  prefix: '@',
  placeholder: '',
  disabled: false,
  multiline: false,
}

/** 容器 class 列表 */
export function getMentionsClasses(
  props: LhMentionsProps,
  innerVisible: boolean,
): string[] {
  const classes = ['lh-mentions']
  if (props.disabled) classes.push('lh-mentions--disabled')
  if (innerVisible) classes.push('lh-mentions--visible')
  return classes
}

/**
 * 提及上下文（share getMentionContext 真源）：端内光标位置恒取文本末尾
 * （MP 不可读取真实光标，见端内降级）。
 */
export function getTrailingMentionContext(
  text: string,
  prefix: string,
): LhMentionContext {
  return getMentionContext(text, text.length, prefix)
}

/** 建议过滤（share filterMentionOptions 真源） */
export function filterMentionsOptions(
  options: LhMentionOption[],
  searchText: string,
): LhMentionOption[] {
  return filterMentionOptions(options, searchText)
}

/** 建议面板选中写回（share insertMention 真源，返回新文本） */
export function applyMention(
  text: string,
  context: LhMentionContext,
  option: LhMentionOption,
  prefix: string,
): string {
  return insertMention(text, context, option, prefix).text
}

/** 从文本提取全部已完成提及（share getMentions 真源） */
export function extractMentions(text: string, prefix: string): string[] {
  return getMentions(text, prefix)
}

/** 选项 class 列表 */
export function getMentionOptionClasses(
  option: LhMentionOption,
  selected: boolean,
): string[] {
  const classes = ['lh-mentions__option']
  if (selected) classes.push('lh-mentions__option--selected')
  if (option.disabled) classes.push('lh-mentions__option--disabled')
  return classes
}

/** 触发器 / 面板节点 id（AXML 静态 id，兼作 aria-controls 关联键） */
const MENTIONS_PANEL_ID = 'lh-mentions-panel'

/**
 * 触发器（输入框）的 aria 属性（share getMentionsTriggerAria 真源，
 * 端侧展平为 AXML 可绑字段）：role=combobox + aria-expanded /
 * aria-haspopup=listbox / aria-controls 指向建议面板。
 *
 * 端上无键盘高亮，highlightedIndex 恒传 -1（aria-activedescendant 不落图）。
 */
export interface LhMentionsTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  controls: string
}

export function getMentionsTriggerAriaFields(visible: boolean): LhMentionsTriggerAria {
  const attrs = getMentionsTriggerAria({
    visible,
    listboxId: MENTIONS_PANEL_ID,
    highlightedIndex: -1,
  })
  return {
    role: String(attrs.role ?? ''),
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
  }
}

/** 建议面板的 aria（share getMentionsListboxAria 真源）：role=listbox */
export function getMentionsPanelRole(): string {
  return String(getMentionsListboxAria(MENTIONS_PANEL_ID).role ?? '')
}

/**
 * 候选选项的 aria 属性（share getMentionOptionAria 真源，端侧展平）：
 * role=option + aria-selected + aria-disabled。
 *
 * 【登记】端上无键盘高亮，aria-selected 消费「选项被点选命中」态
 * （与 --selected 修饰类的判定同源）。
 */
export interface LhMentionOptionAria {
  role: string
  selected: boolean
  disabled: boolean
}

export function getMentionOptionAriaFields(
  option: LhMentionOption,
  selected: boolean,
  index: number,
): LhMentionOptionAria {
  const attrs = getMentionOptionAria({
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
