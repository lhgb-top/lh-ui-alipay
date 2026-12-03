/**
 * lh-date-picker 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 DatePicker props 对齐：visible / value / mode / size /
 * disabled / clearable / placeholder / format；事件 change / confirm / clear /
 * visible-change / close。share 的 generateCalendarDays / generateMonths /
 * generateYears（面板数据）、getDatePickerClassNames（类名）、formatDate /
 * parseDate / isDateDisabled（值域）是真源。
 *
 * 【端内差异 / 平台简化登记】
 * - 小程序 properties 不能传 Date / 函数：value（及 minDate / maxDate）一律是
 *   按 format 格式化的字符串，端内用 share parseDate / formatDate 做双向转换；
 *   share 的 disabledDate 函数契约端上不暴露（函数无法跨 property 传递），
 *   禁用判定下沉到 minDate / maxDate（share isDateDisabled 真源）。
 * - range 模式的绑定值为 `start + sep + end` 字符串（默认分隔 ' ~ '），端上
 *   无法传 [Date, Date] 元组；选择区间归一（start <= end）用 share compareDate。
 * - 面板定位：支付宝无 popper / DOM 测量，面板 fixed 居中弹出（与 dialog 端上
 *   形态一致），层外拦截层在模板内以结构性元素实现。
 * - share 无 ESC / 键盘导航契约消费面，端上只做点按交互。
 * - datetime 模式的时间列复用 share time-picker core 的 generateTimeColumn
 *   （share 内部即共享日历/时间算法，非 core 副本）。
 * - 月份导航：share date-picker core 无 shift 原语（calendar core 的
 *   shiftCalendarMonth 是同族实现），面板年月平移直接引 calendar core 的
 *   shiftCalendarMonth，不写本地副本（红线 1）。
 *
 * 【setData 约束】generateCalendarDays 的输出含 Date 实例（date 字段），
 * 支付宝 setData 不支持 Date。本层做 plain 化：网格只消费 year / month / day
 * 等可序列化字段（见 LhDatePickerPlainDay），Date 实例绝不进入渲染数据。
 */
import {
  generateCalendarDays,
  generateMonths,
  generateYears,
  getDatePickerClassNames,
  getDatePickerPanelAria,
  getDatePickerTriggerAria,
} from '@lh-ui/share/lib/core/date-picker/logic'
// 日期原语走共享内核显式路径：rollup 的 CJS preserveModules 产物会剪除
// date-picker/logic 里的纯 re-export（es/ 保留、lib/ 剪除），端上运行时与
// vitest 都消费 lib/（cjs），必须从 shared/date 直接引入
import { compareDate, formatDate, isDateDisabled, parseDate } from '@lh-ui/share/lib/core/shared/date'
import type { LhDatePickerMode } from '@lh-ui/share/lib/core/date-picker/types'
import { shiftCalendarMonth } from '@lh-ui/share/lib/core/calendar/logic'
import { generateTimeColumn } from '@lh-ui/share/lib/core/time-picker/logic'
import type { LhFirstDayOfWeek } from '@lh-ui/share/lib/core/date-picker/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** range 模式绑定值的起止分隔符 */
export const LH_DATE_PICKER_RANGE_SEPARATOR = ' ~ '

/** 面板视图层级（日 / 月 / 年） */
export type LhDatePickerViewMode = 'day' | 'month' | 'year'

/** 可序列化天单元格（generateCalendarDays 输出 plain 化，date 字段被丢弃） */
export interface LhDatePickerPlainDay {
  key: string
  year: number
  month: number
  day: number
  isCurrentMonth: boolean
  isToday: boolean
  isDisabled: boolean
  classes: string
  /** 天单元格 aria（端侧展平：aria-selected 命中已选 / aria-disabled 禁用） */
  ariaSelected: boolean
  ariaDisabled: boolean
}

/** 月面板单元格（generateMonths 输出 plain 化） */
export interface LhDatePickerPlainMonth {
  key: string
  month: number
  year: number
  label: string
  classes: string
}

/** 年面板单元格（generateYears 输出 plain 化） */
export interface LhDatePickerPlainYear {
  key: string
  year: number
  label: string
  classes: string
}

/** 时间列项（datetime 模式） */
export interface LhDatePickerPlainTimeItem {
  value: number
  text: string
  classes: string
}

/** 时间列（datetime 模式） */
export interface LhDatePickerPlainTimeColumn {
  type: 'hour' | 'minute' | 'second'
  title: string
  items: LhDatePickerPlainTimeItem[]
}

/**
 * 面板内部状态（年月导航 / 视图层级 / range 拾取半程 / datetime 时间分量）。
 * 全部可序列化，可直接 setData。
 */
export interface LhDatePickerPanelState {
  year: number
  month: number
  viewMode: LhDatePickerViewMode
  /** range 模式第一次点击确定的起点（plain 天，未提交前的高亮依据） */
  pickingStart: { year: number; month: number; day: number } | null
  hours: number
  minutes: number
  seconds: number
}

/** 日期选择器组件的属性 */
export interface LhDatePickerProps {
  /** 是否显示面板（受控） */
  visible: boolean
  /** 绑定值：按 format 格式化的字符串；range 为 `start ~ end` */
  value: string
  /** 选择模式 */
  mode: LhDatePickerMode
  /** 尺寸 */
  size: LhComponentSize
  /** 是否禁用 */
  disabled: boolean
  /** 是否可清空 */
  clearable: boolean
  /** 占位文案（未传时取语言包 datepicker.placeholder） */
  placeholder: string
  /** 格式化串（token yyyy / MM / dd / HH / mm / ss；未传按 mode 推导） */
  format: string
  /** 一周起始（0=周日 … 6=周六） */
  firstDayOfWeek: number
  /** 可选下限（与 value 同格式） */
  minDate: string
  /** 可选上限（与 value 同格式） */
  maxDate: string
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 share / plus 契约对齐（占位文案走语言包兜底，见 resolvePlaceholder） */
export const LH_DATE_PICKER_DEFAULTS: LhDatePickerProps = {
  visible: false,
  value: '',
  mode: 'date',
  size: 'medium',
  disabled: false,
  clearable: false,
  placeholder: '',
  format: '',
  firstDayOfWeek: 0,
  minDate: '',
  maxDate: '',
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhDatePickerProps): number {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 面板节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const DATE_PICKER_PANEL_ID = 'lh-date-picker-panel'

/**
 * 触发器的 aria 属性（share getDatePickerTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=dialog + aria-controls 指向面板；
 * 禁用时附 aria-disabled。
 */
export interface LhDatePickerTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getDatePickerTriggerAriaFields(
  props: LhDatePickerProps,
): LhDatePickerTriggerAria {
  const attrs = getDatePickerTriggerAria(props.visible, DATE_PICKER_PANEL_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/** 面板的 aria（share getDatePickerPanelAria 真源）：role=dialog */
export function getDatePickerPanelRole(): string {
  return String(getDatePickerPanelAria(DATE_PICKER_PANEL_ID).role ?? '')
}

/** 按 mode 推导 format（props.format 优先） */
export function resolveFormat(props: LhDatePickerProps): string {
  if (props.format) return props.format
  switch (props.mode) {
    case 'datetime':
      return 'yyyy-MM-dd HH:mm:ss'
    case 'month':
      return 'yyyy-MM'
    case 'year':
      return 'yyyy'
    default:
      return 'yyyy-MM-dd'
  }
}

/** 占位文案：props > 语言包 */
export function resolvePlaceholder(props: LhDatePickerProps): string {
  return props.placeholder || lhlocale.t('datepicker.placeholder', '请选择日期')
}

/** 面板确认按钮文案（语言包 datepicker.confirm） */
export function resolveConfirmText(): string {
  return lhlocale.t('datepicker.confirm', '确定')
}

/** 面板取消按钮文案（语言包 datepicker.cancel） */
export function resolveCancelText(): string {
  return lhlocale.t('datepicker.cancel', '取消')
}

/** month 模式的选中值（share formatDate 真源，格式由 mode 推导） */
export function buildMonthValue(year: number, month: number, props: LhDatePickerProps): string {
  return formatDate(new Date(year, month, 1), resolveFormat(props))
}

/** year 模式的选中值 */
export function buildYearValue(year: number, props: LhDatePickerProps): string {
  return formatDate(new Date(year, 0, 1), resolveFormat(props))
}

/** datetime 模式确认值 = 已选日期 + 面板时间分量（无日期部分则返回原值） */
export function buildConfirmValue(props: LhDatePickerProps, panel: LhDatePickerPanelState): string {
  const fmt = resolveFormat(props)
  const parsed = parseSingle(props)
  if (!parsed) return props.value
  parsed.setHours(panel.hours, panel.minutes, panel.seconds, 0)
  return formatDate(parsed, fmt)
}

/** 触发器 class 列表（share getDatePickerClassNames 真源） */
export function getDatePickerClasses(props: LhDatePickerProps): string[] {
  return getDatePickerClassNames({
    size: props.size,
    disabled: props.disabled,
    visible: props.visible,
  })
}

/** 触发器输入框 class 列表（share styles 的 __input / --disabled BEM） */
export function getInputClasses(props: LhDatePickerProps): string[] {
  const classes = ['lh-date-picker__input']
  if (props.disabled) classes.push('lh-date-picker__input--disabled')
  return classes
}

/** 端侧 props → 单选 Date（parse 失败返回 null） */
function parseSingle(props: LhDatePickerProps): Date | null {
  return parseDate(props.value, resolveFormat(props))
}

/** 端侧 props → range 两端（缺端为 null） */
function parseRange(props: LhDatePickerProps): [Date | null, Date | null] {
  const fmt = resolveFormat(props)
  const parts = props.value.split(LH_DATE_PICKER_RANGE_SEPARATOR)
  return [parts[0] ? parseDate(parts[0], fmt) : null, parts[1] ? parseDate(parts[1], fmt) : null]
}

/** 触发器展示文本（range 拼接分隔符；parse 失败原样回显，不吞用户输入） */
export function getTriggerValueText(props: LhDatePickerProps): string {
  const fmt = resolveFormat(props)
  if (props.mode === 'range') {
    const [start, end] = parseRange(props)
    if (!start && !end) return ''
    const text = (d: Date | null) => (d ? formatDate(d, fmt) : '')
    return `${text(start)}${LH_DATE_PICKER_RANGE_SEPARATOR}${text(end)}`
  }
  const parsed = parseSingle(props)
  return parsed ? formatDate(parsed, fmt) : props.value
}

/** 面板内联样式（fixed 居中 + z-index；端上无 popper 测量） */
export function getPanelStyleText(props: LhDatePickerProps): string {
  return styleToString({
    position: 'fixed',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: String(resolveZIndex(props)),
  })
}

/** 由 value 或当前日期构造面板初始状态（attached / value 变更时用） */
export function createPanelState(props: LhDatePickerProps): LhDatePickerPanelState {
  const base =
    props.mode === 'range'
      ? (parseRange(props)[0] ?? new Date())
      : (parseSingle(props) ?? new Date())
  const initialView: LhDatePickerViewMode =
    props.mode === 'month' ? 'month' : props.mode === 'year' ? 'year' : 'day'
  return {
    year: base.getFullYear(),
    month: base.getMonth(),
    viewMode: initialView,
    pickingStart: null,
    hours: base.getHours(),
    minutes: base.getMinutes(),
    seconds: base.getSeconds(),
  }
}

/** 面板年月平移（share calendar core shiftCalendarMonth 真源，不本地复制） */
export function shiftPanelMonth(
  panel: LhDatePickerPanelState,
  delta: number,
): LhDatePickerPanelState {
  const { year, month } = shiftCalendarMonth(panel.year, panel.month, delta)
  return { ...panel, year, month }
}

/** 年面板平移（一屏 12 年，generateYears 的窗口宽度） */
export function shiftPanelYearPage(
  panel: LhDatePickerPanelState,
  delta: number,
): LhDatePickerPanelState {
  return { ...panel, year: panel.year + delta * 12 }
}

/** 星期表头（语言包 datepicker.weeks，按 firstDayOfWeek 轮转） */
export function buildWeekdays(firstDayOfWeek: number): string[] {
  const keys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  const fallback = '日一二三四五六'
  const labels = keys.map((k, i) => lhlocale.t(`datepicker.weeks.${k}`, fallback[i]))
  const offset = ((firstDayOfWeek % 7) + 7) % 7
  return [...labels.slice(offset), ...labels.slice(0, offset)]
}

/** 天单元格 class 拼接（修饰类即 share styles 的 BEM：--other/--today/--selected/…） */
function buildDayClasses(
  modifiers: { isCurrentMonth: boolean; isToday: boolean; isSelected: boolean; isInRange: boolean; isStart: boolean; isEnd: boolean; isDisabled: boolean },
): string {
  const classes = ['lh-date-picker-panel__day']
  if (!modifiers.isCurrentMonth) classes.push('lh-date-picker-panel--other')
  if (modifiers.isToday) classes.push('lh-date-picker-panel--today')
  if (modifiers.isStart) classes.push('lh-date-picker-panel--start')
  if (modifiers.isEnd) classes.push('lh-date-picker-panel--end')
  if (modifiers.isInRange) classes.push('lh-date-picker-panel--in-range')
  if (modifiers.isSelected) classes.push('lh-date-picker-panel--selected')
  if (modifiers.isDisabled) classes.push('lh-date-picker-panel--disabled')
  return classes.join(' ')
}

/**
 * 日面板网格（share generateCalendarDays 真源 + plain 化）。
 *
 * plain 化要点：share 输出的 `date: Date` 不进 setData；单元格的禁用判定在
 * 端内用 share isDateDisabled（min/max 解析自 props 字符串）计算，其余布尔
 * 状态全部由 share 算好后照抄。
 */
export function buildDayGrid(
  props: LhDatePickerProps,
  panel: LhDatePickerPanelState,
): LhDatePickerPlainDay[] {
  const fmt = resolveFormat(props)
  const minDate = props.minDate ? parseDate(props.minDate, fmt) : null
  const maxDate = props.maxDate ? parseDate(props.maxDate, fmt) : null
  const today = new Date()

  let selected: Date | null = null
  let rangeStart: Date | null = null
  let rangeEnd: Date | null = null
  if (props.mode === 'range') {
    if (panel.pickingStart) {
      // 拾取半程：起点高亮由 isStart 承载（rangeEnd=null → 无区间填充）
      rangeStart = new Date(panel.pickingStart.year, panel.pickingStart.month, panel.pickingStart.day)
    } else {
      ;[rangeStart, rangeEnd] = parseRange(props)
    }
  } else {
    selected = parseSingle(props)
  }

  const days = generateCalendarDays(
    panel.year,
    panel.month,
    selected,
    rangeStart,
    rangeEnd,
    today,
    (((props.firstDayOfWeek % 7) + 7) % 7) as LhFirstDayOfWeek,
  )

  return days.map((d) => {
    // Date 重新构造仅为禁用判定（纯计算，不进渲染数据）
    const date = new Date(d.year, d.month, d.day)
    const isDisabled = isDateDisabled(date, minDate, maxDate, null)
    return {
      key: `${d.year}-${d.month}-${d.day}`,
      year: d.year,
      month: d.month,
      day: d.day,
      isCurrentMonth: d.isCurrentMonth,
      isToday: d.isToday,
      isDisabled,
      ariaSelected: d.isSelected || d.isStart || d.isEnd,
      ariaDisabled: isDisabled,
      classes: buildDayClasses({
        isCurrentMonth: d.isCurrentMonth,
        isToday: d.isToday,
        isSelected: d.isSelected,
        isInRange: d.isInRange,
        isStart: d.isStart,
        isEnd: d.isEnd,
        isDisabled,
      }),
    }
  })
}

/** 月面板网格（share generateMonths 真源 + plain 化 + 语言包月份名） */
export function buildMonthGrid(
  props: LhDatePickerProps,
  panel: LhDatePickerPanelState,
): LhDatePickerPlainMonth[] {
  const selected = parseSingle(props)
  const months = generateMonths(panel.year, selected)
  const labels = lhlocale.tm('datepicker.months', [
    '1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月',
  ])
  return months.map((m) => ({
    key: `${m.year}-${m.month}`,
    month: m.month,
    year: m.year,
    label: labels[m.month] ?? `${m.month + 1}月`,
    classes: m.isSelected
      ? 'lh-date-picker-panel__month-cell lh-date-picker-panel--selected'
      : 'lh-date-picker-panel__month-cell',
  }))
}

/** 年面板网格（share generateYears 真源 + plain 化；窗口为 12 年） */
export function buildYearGrid(
  props: LhDatePickerProps,
  panel: LhDatePickerPanelState,
): LhDatePickerPlainYear[] {
  const selected = parseSingle(props)
  const startYear = panel.year - (panel.year % 12)
  const years = generateYears(startYear, selected)
  return years.map((y) => ({
    key: String(y.year),
    year: y.year,
    label: String(y.year),
    classes: y.isSelected
      ? 'lh-date-picker-panel__year-cell lh-date-picker-panel--selected'
      : 'lh-date-picker-panel__year-cell',
  }))
}

/** datetime 模式的时间列（share time-picker generateTimeColumn 真源 + plain 化） */
export function buildTimeColumns(
  props: LhDatePickerProps,
  panel: LhDatePickerPanelState,
): LhDatePickerPlainTimeColumn[] {
  const titles: Record<'hour' | 'minute' | 'second', string> = {
    hour: lhlocale.t('timepicker.hour', '时'),
    minute: lhlocale.t('timepicker.minute', '分'),
    second: lhlocale.t('timepicker.second', '秒'),
  }
  const current: Record<'hour' | 'minute' | 'second', number> = {
    hour: panel.hours,
    minute: panel.minutes,
    second: panel.seconds,
  }
  const columns: LhDatePickerPlainTimeColumn[] = [];
  (['hour', 'minute', 'second'] as const).forEach((type) => {
    const items = generateTimeColumn(type, 1).map((item) => ({
      value: item.value,
      text: item.text,
      classes: item.value === current[type]
        ? 'lh-date-picker-panel__time-item lh-date-picker-panel__time-item--active'
        : 'lh-date-picker-panel__time-item',
    }))
    columns.push({ type, title: titles[type], items })
  })
  return columns
}

/** 面板标题（日视图走语言包 datepicker.panelTitle 插值；月 / 年视图拼区间） */
export function getPanelTitle(props: LhDatePickerProps, panel: LhDatePickerPanelState): string {
  const months = lhlocale.tm('datepicker.months', [
    '1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月',
  ])
  const yearSuffix = lhlocale.t('datepicker.year', '年')
  if (panel.viewMode === 'month') return `${panel.year}${yearSuffix}`

  if (panel.viewMode === 'year') {
    const start = panel.year - (panel.year % 12)
    return `${start} - ${start + 11}`
  }
  return lhlocale.t('datepicker.panelTitle', {
    year: String(panel.year),
    month: months[panel.month] ?? '',
  })
}

/** 点击日期的纯计算结果（component 方法据此决定 setData 与事件发射） */
export type LhDatePickerSelectionResult =
  | { kind: 'none' }
  | { kind: 'pending'; panel: LhDatePickerPanelState }
  | { kind: 'picked'; panel: LhDatePickerPanelState; value: string }

/**
 * 点击某天的选择计算（端侧胶水，值域判定 / 区间归一全部走 share 纯函数）：
 * - range：第一次点击进 pending（半程高亮），第二次点击归一区间后 picked；
 * - 其余模式：立即 picked（datetime 保留时间分量）；
 * - 禁用日 / 非当前月视为不可选（other 月日期只做导航视图，不参与选择）。
 */
export function selectDay(
  props: LhDatePickerProps,
  panel: LhDatePickerPanelState,
  day: LhDatePickerPlainDay,
): LhDatePickerSelectionResult {
  if (day.isDisabled || !day.isCurrentMonth) return { kind: 'none' }
  const fmt = resolveFormat(props)

  if (props.mode === 'range') {
    if (!panel.pickingStart) {
      return {
        kind: 'pending',
        panel: { ...panel, pickingStart: { year: day.year, month: day.month, day: day.day } },
      }
    }
    const start = new Date(panel.pickingStart.year, panel.pickingStart.month, panel.pickingStart.day)
    const end = new Date(day.year, day.month, day.day)
    const [from, to] = compareDate(start, end) <= 0 ? [start, end] : [end, start]
    return {
      kind: 'picked',
      panel: { ...panel, pickingStart: null },
      value: `${formatDate(from, fmt)}${LH_DATE_PICKER_RANGE_SEPARATOR}${formatDate(to, fmt)}`,
    }
  }

  const date = new Date(
    day.year,
    day.month,
    day.day,
    props.mode === 'datetime' ? panel.hours : 0,
    props.mode === 'datetime' ? panel.minutes : 0,
    props.mode === 'datetime' ? panel.seconds : 0,
  )
  return {
    kind: 'picked',
    panel: { ...panel, pickingStart: null },
    value: formatDate(date, fmt),
  }
}
