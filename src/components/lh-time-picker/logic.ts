/**
 * lh-time-picker 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 TimePicker props 对齐：visible / value / format / size /
 * disabled / clearable / placeholder；事件 change / confirm / clear /
 * visible-change / close。share 的 generateTimeColumn（列数据）、parseTime /
 * formatTime（值域）、getTimePickerClassNames（类名）是真源。
 *
 * 【端内差异 / 平台简化登记】
 * - 小程序 properties 不能传 Date / 函数：value 一律是按 format 格式化的时间
 *   字符串（format 中出现的 HH / mm / ss token 决定列数），双向转换走 share
 *   parseTime / formatTime。share 的 LhTimePickerOptions 禁用回调
 *   （disabledHours / disabledMinutes / disabledSeconds）函数无法跨 property
 *   传递，端上不暴露；step 契约保留为 hour-step / minute-step / second-step
 *   数字属性（share getHourStep / getMinuteStep / getSecondStep 同语义）。
 * - share 的 isRange（时间段选择）与 start/end 范围（getHourRange /
 *   wrapTimeValueInRange）端上不暴露：端上只做单时间选择；范围 / 时间段由
 *   两个 time-picker 组合实现。
 * - 面板定位：支付宝无 popper / DOM 测量，面板 fixed 居中弹出（与 dialog
 *   端上形态一致），层外拦截层在模板内以结构性元素实现。
 * - 端上无滚轮选择器原生语义，时间列以点按列表呈现（点击即选中并实时发
 *   change，confirm 再发最终值）；--column--selecting / __arrow 等 share
 *   滚动态 / 箭头类在端上无消费面。
 *
 * 【setData 约束】generateTimeColumn 输出本身可序列化（value / text /
 * 布尔），本层补 isActive 预计算并拼好 class 字符串，渲染数据零 Date 实例。
 */
import {
  formatTime,
  generateTimeColumn,
  getTimePickerClassNames,
  getTimePickerColumnAria,
  getTimePickerPanelAria,
  getTimePickerTriggerAria,
  parseTime,
} from '@lh-ui/share/lib/core/time-picker/logic'
import type { LhTimeColumnType } from '@lh-ui/share/lib/core/time-picker/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 面板节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const TIME_PICKER_PANEL_ID = 'lh-time-picker-panel'

/**
 * 触发器的 aria 属性（share getTimePickerTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=dialog + aria-controls 指向面板；
 * 禁用时附 aria-disabled。
 */
export interface LhTimePickerTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getTimePickerTriggerAriaFields(props: LhTimePickerProps): LhTimePickerTriggerAria {
  const attrs = getTimePickerTriggerAria(props.visible, TIME_PICKER_PANEL_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/** 面板的 aria（share getTimePickerPanelAria 真源）：role=dialog */
export function getTimePickerPanelRole(): string {
  return String(getTimePickerPanelAria(TIME_PICKER_PANEL_ID).role ?? '')
}

/**
 * 时间列的 aria（share getTimePickerColumnAria 真源，端侧展平）：
 * 每列 role=listbox + aria-label 标注「时/分/秒」语义。
 */
export interface LhTimePickerColumnAria {
  role: string
  label: string
}

export function getTimePickerColumnAriaFields(label: string): LhTimePickerColumnAria {
  const attrs = getTimePickerColumnAria(label)
  return {
    role: String(attrs.role ?? ''),
    label: String(attrs['aria-label'] ?? ''),
  }
}

/** 可序列化时间列项（share generateTimeColumn 输出 + 选中态预计算） */
export interface LhTimePickerPlainItem {
  value: number
  text: string
  classes: string
  /** 列项 aria（端侧展平：aria-selected 命中当前选中值） */
  ariaSelected: boolean
}

/** 可序列化时间列 */
export interface LhTimePickerPlainColumn {
  type: LhTimeColumnType
  title: string
  items: LhTimePickerPlainItem[]
  /** 列 aria（share getTimePickerColumnAria 真源展平） */
  ariaRole: string
  ariaLabel: string
}

/** 面板内部状态：当前选中时间分量（可序列化，可直接 setData） */
export interface LhTimePickerSelection {
  hours: number
  minutes: number
  seconds: number
}

/** 时间选择器组件的属性 */
export interface LhTimePickerProps {
  /** 是否显示面板（受控） */
  visible: boolean
  /** 绑定值：按 format 格式化的时间字符串（如 09:30:00） */
  value: string
  /** 格式化串（出现的 HH / mm / ss token 决定面板列） */
  format: string
  /** 尺寸 */
  size: LhComponentSize
  /** 是否禁用 */
  disabled: boolean
  /** 是否可清空 */
  clearable: boolean
  /** 占位文案（未传时取语言包 timepicker.placeholder） */
  placeholder: string
  /** 小时步长（share getHourStep 同语义） */
  hourStep: number
  /** 分钟步长（share getMinuteStep 同语义） */
  minuteStep: number
  /** 秒步长（share getSecondStep 同语义） */
  secondStep: number
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 share / plus 契约对齐（format 默认全量三列） */
export const LH_TIME_PICKER_DEFAULTS: LhTimePickerProps = {
  visible: false,
  value: '',
  format: 'HH:mm:ss',
  size: 'medium',
  disabled: false,
  clearable: false,
  placeholder: '',
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhTimePickerProps): number {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 占位文案：props > 语言包 */
export function resolvePlaceholder(props: LhTimePickerProps): string {
  return props.placeholder || lhlocale.t('timepicker.placeholder', '请选择时间')
}

/** 面板确认按钮文案（语言包 timepicker.confirm） */
export function resolveConfirmText(): string {
  return lhlocale.t('timepicker.confirm', '确定')
}

/** 面板取消按钮文案（语言包 timepicker.cancel） */
export function resolveCancelText(): string {
  return lhlocale.t('timepicker.cancel', '取消')
}

/** 根 class 列表（share getTimePickerClassNames 真源） */
export function getTimePickerClasses(props: LhTimePickerProps): string[] {
  return getTimePickerClassNames({
    size: props.size,
    disabled: props.disabled,
    visible: props.visible,
  })
}

/** 触发器输入框 class 列表（share styles 的 __input / --disabled BEM） */
export function getInputClasses(props: LhTimePickerProps): string[] {
  const classes = ['lh-time-picker__input']
  if (props.disabled) classes.push('lh-time-picker__input--disabled')
  return classes
}

/** 面板内联样式（fixed 居中 + z-index；端上无 popper 测量） */
export function getPanelStyleText(props: LhTimePickerProps): string {
  return styleToString({
    position: 'fixed',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: String(resolveZIndex(props)),
  })
}

/** 由 value 构造面板选中状态（parse 失败回退 00:00:00，与 share isValidTime 兜底一致） */
export function createSelection(props: LhTimePickerProps): LhTimePickerSelection {
  const parsed = parseTime(props.value, props.format)
  if (parsed) return { hours: parsed.hours, minutes: parsed.minutes, seconds: parsed.seconds }
  return { hours: 0, minutes: 0, seconds: 0 }
}

/** 触发器展示文本（parse/format 归一；非法值原样回显不吞用户输入） */
export function getTriggerValueText(props: LhTimePickerProps): string {
  const { hours, minutes, seconds } = createSelection(props)
  if (!props.value) return ''
  return formatTime(hours, minutes, seconds, props.format)
}

/**
 * 面板时间列（share generateTimeColumn 真源 + plain 化）。
 *
 * 列数由 format 中出现的 token 决定（HH / mm / ss 各一列），与 share
 * parseTime / formatTime 的 token 对称性一致；每项预计算 classes，
 * 模板零计算渲染。
 */
export function buildTimeColumns(
  props: LhTimePickerProps,
  selection: LhTimePickerSelection,
): LhTimePickerPlainColumn[] {
  const columnTitles: Record<LhTimeColumnType, string> = {
    hour: lhlocale.t('timepicker.hour', '时'),
    minute: lhlocale.t('timepicker.minute', '分'),
    second: lhlocale.t('timepicker.second', '秒'),
  }
  const steps: Record<LhTimeColumnType, number> = {
    hour: props.hourStep,
    minute: props.minuteStep,
    second: props.secondStep,
  }
  const current: Record<LhTimeColumnType, number> = {
    hour: selection.hours,
    minute: selection.minutes,
    second: selection.seconds,
  }
  const columns: LhTimePickerPlainColumn[] = []
  const tokens: Array<{ type: LhTimeColumnType; token: string }> = [
    { type: 'hour', token: 'HH' },
    { type: 'minute', token: 'mm' },
    { type: 'second', token: 'ss' },
  ]
  for (const { type, token } of tokens) {
    if (!props.format.includes(token)) continue
    const columnAria = getTimePickerColumnAriaFields(columnTitles[type])
    const items = generateTimeColumn(type, steps[type]).map((item) => ({
      value: item.value,
      text: item.text,
      classes:
        item.value === current[type]
          ? 'lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active'
          : 'lh-time-picker-panel__column-item',
      ariaSelected: item.value === current[type],
    }))
    columns.push({
      type,
      title: columnTitles[type],
      items,
      ariaRole: columnAria.role,
      ariaLabel: columnAria.label,
    })
  }
  return columns
}

/** 把面板选中状态格式化为绑定值字符串（share formatTime 真源） */
export function formatSelection(props: LhTimePickerProps, selection: LhTimePickerSelection): string {
  return formatTime(selection.hours, selection.minutes, selection.seconds, props.format)
}

/** 点击列项的纯计算：返回新选中状态与格式化值 */
export function selectColumnItem(
  props: LhTimePickerProps,
  selection: LhTimePickerSelection,
  type: LhTimeColumnType,
  value: number,
): { selection: LhTimePickerSelection; value: string } {
  const next: LhTimePickerSelection = { ...selection }
  if (type === 'hour') next.hours = value
  else if (type === 'minute') next.minutes = value
  else next.seconds = value
  return {
    selection: next,
    value: formatTime(next.hours, next.minutes, next.seconds, props.format),
  }
}
