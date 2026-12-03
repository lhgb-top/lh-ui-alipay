/**
 * lh-calendar 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Calendar props 对齐：value / selection / min-date /
 * max-date / first-day-of-week / input-mode / visible；事件 change / select /
 * visible-change。share 的 generateCalendarDays（日历网格，calendar 是
 * date-picker 的日历视图）、isCalendarDateDisabled（范围禁用）、
 * isCalendarInSpan（区间填充）、toggleCalendarDate（多选切换）、
 * normalizeCalendarSpan（区间归一）、shiftCalendarMonth（月份平移）、
 * getCalendarClassNames（类名）是真源。
 *
 * 【端内差异 / 平台简化登记】
 * - 小程序 properties 不能承载 Date：value 一律为字符串。
 *   - selection=single：'yyyy-MM-dd'
 *   - selection=range：`start ~ end`（起止分隔同 date-picker 端上形态）
 *   - selection=multiple：逗号分隔的多个 'yyyy-MM-dd'
 *   双向转换走 share formatDate / parseDate，区间归一 / 排序走 share 纯函数。
 * - min-date / max-date 解析为 LhCalendarRange（share isCalendarDateDisabled
 *   的入参形态），反序区间由 share normalizeCalendarSpan 归一。
 * - input 模式（styles 的 --input / __input）：触发器为输入框形态，面板
 *   absolute 定位在输入框下方，显隐受 visible 控制；默认面板模式直接平铺。
 * - 面板年月导航是组件内部状态（panel），不对外暴露；多选 / 区间的拾取
 *   半程同样是内部状态。
 *
 * 【setData 约束】generateCalendarDays 的输出含 Date 实例（date 字段），
 * 支付宝 setData 不支持 Date。本层做 plain 化：网格只消费 year / month /
 * day 等可序列化字段（见 LhCalendarPlainCell），Date 实例绝不进入渲染数据。
 */
import {
  getCalendarCellAria,
  getCalendarClassNames,
  isCalendarDateDisabled,
  normalizeCalendarSpan,
  shiftCalendarMonth,
  toggleCalendarDate,
} from '@lh-ui/share/lib/core/calendar/logic'
// 日历网格算法定义在 date-picker core（calendar 是它的日历视图，share 语义依赖）；
// 日期原语与 generateCalendarDays 走各自显式路径：rollup 的 CJS
// preserveModules 产物会剪除纯 re-export（calendar/logic 里的
// generateCalendarDays / isSameDay 在 lib/（cjs）被剪除，es/ 保留），
// 端上运行时与 vitest 都消费 lib/，必须从定义处直接引入
import { generateCalendarDays } from '@lh-ui/share/lib/core/date-picker/logic'
import { formatDate, parseDate } from '@lh-ui/share/lib/core/shared/date'
import type { LhCalendarRange } from '@lh-ui/share/lib/core/calendar/types'
import type { LhFirstDayOfWeek } from '@lh-ui/share/lib/core/date-picker/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'
import type { LhCalendarPanelState, LhCalendarPlainCell, LhCalendarProps, LhCalendarSelectionResult } from './types'

/** range 绑定值的起止分隔符（与 date-picker 端上形态一致） */
export const LH_CALENDAR_RANGE_SEPARATOR = ' ~ '

/** multiple 绑定值的日期分隔符 */
export const LH_CALENDAR_MULTIPLE_SEPARATOR = ','

/** 默认值与 share / plus 契约对齐 */
export const LH_CALENDAR_DEFAULTS: LhCalendarProps = {
  value: '',
  selection: 'single',
  minDate: '',
  maxDate: '',
  firstDayOfWeek: 0,
  inputMode: false,
  visible: true,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhCalendarProps): number {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 根 class 列表（share getCalendarClassNames 真源 + input 模式修饰） */
export function getCalendarClasses(props: LhCalendarProps): string[] {
  const classes = getCalendarClassNames()
  if (props.inputMode) classes.push('lh-calendar--input')
  return classes
}

/** 端侧 props → share LhCalendarRange（min/max 缺端为对应极值，全缺返回 undefined） */
function resolveRange(props: LhCalendarProps): LhCalendarRange | undefined {
  if (!props.minDate && !props.maxDate) return undefined
  const min = props.minDate ? parseDate(props.minDate, 'yyyy-MM-dd') : new Date(1970, 0, 1)
  const max = props.maxDate ? parseDate(props.maxDate, 'yyyy-MM-dd') : new Date(2100, 11, 31)
  if (!min || !max) return undefined
  return normalizeCalendarSpan(min, max)
}

/** 端侧 props → 已选日期集合（single / multiple / range 各形态） */
function resolveSelected(props: LhCalendarProps): {
  dates: Date[]
  rangeStart: Date | null
  rangeEnd: Date | null
} {
  if (props.selection === 'range') {
    const parts = props.value.split(LH_CALENDAR_RANGE_SEPARATOR)
    const start = parts[0] ? parseDate(parts[0], 'yyyy-MM-dd') : null
    const end = parts[1] ? parseDate(parts[1], 'yyyy-MM-dd') : null
    return { dates: [], rangeStart: start, rangeEnd: end }
  }
  if (props.selection === 'multiple') {
    const dates = props.value
      .split(LH_CALENDAR_MULTIPLE_SEPARATOR)
      .map((part) => (part ? parseDate(part, 'yyyy-MM-dd') : null))
      .filter((d): d is Date => d !== null)
    return { dates, rangeStart: null, rangeEnd: null }
  }
  const single = props.value ? parseDate(props.value, 'yyyy-MM-dd') : null
  return { dates: single ? [single] : [], rangeStart: null, rangeEnd: null }
}

/** 触发器（input 模式）展示文本 */
export function getTriggerValueText(props: LhCalendarProps): string {
  if (props.selection === 'range') {
    const { rangeStart, rangeEnd } = resolveSelected(props)
    if (!rangeStart && !rangeEnd) return ''
    const text = (d: Date | null) => (d ? formatDate(d, 'yyyy-MM-dd') : '')
    return `${text(rangeStart)}${LH_CALENDAR_RANGE_SEPARATOR}${text(rangeEnd)}`
  }
  if (props.selection === 'multiple') {
    const { dates } = resolveSelected(props)
    return dates.map((d) => formatDate(d, 'yyyy-MM-dd')).join(LH_CALENDAR_MULTIPLE_SEPARATOR)
  }
  return props.value
}

/** 「今天」按钮文案（语言包 datepicker.today） */
export function resolveTodayText(): string {
  return lhlocale.t('datepicker.today', '今天')
}

/** input 模式面板内联样式（absolute 贴输入框下方 + z-index） */
export function getPanelsStyleText(props: LhCalendarProps): string {
  return styleToString({ zIndex: String(resolveZIndex(props)) })
}

/** 由 value 或当前日期构造面板初始状态 */
export function createPanelState(props: LhCalendarProps): LhCalendarPanelState {
  const { dates, rangeStart } = resolveSelected(props)
  const base = dates[0] ?? rangeStart ?? new Date()
  return { year: base.getFullYear(), month: base.getMonth(), pickingStart: null }
}

/** 面板年月平移（share shiftCalendarMonth 真源） */
export function shiftPanel(props: LhCalendarProps, panel: LhCalendarPanelState, delta: number): LhCalendarPanelState {
  const { year, month } = shiftCalendarMonth(panel.year, panel.month, delta)
  return { ...panel, year, month }
}

/** 星期表头（语言包 datepicker.weeks，按 firstDayOfWeek 轮转） */
export function buildWeekdays(firstDayOfWeek: number): string[] {
  const keys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  const fallback = '日一二三四五六'
  const labels = keys.map((k, i) => lhlocale.t(`datepicker.weeks.${k}`, fallback[i]))
  const offset = (((firstDayOfWeek % 7) + 7) % 7) as LhFirstDayOfWeek
  return [...labels.slice(offset), ...labels.slice(0, offset)]
}

/** 单元格 class 拼接（share styles 的 BEM：--outside/--today/--selected/--in-range） */
function buildCellClasses(modifiers: {
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
  isInRange: boolean
  isDisabled: boolean
}): string {
  const classes = ['lh-calendar__cell']
  if (!modifiers.isCurrentMonth) classes.push('lh-calendar__cell--outside')
  if (modifiers.isToday) classes.push('lh-calendar__cell--today')
  if (modifiers.isInRange) classes.push('lh-calendar__cell--in-range')
  if (modifiers.isSelected) classes.push('lh-calendar__cell--selected')
  return classes.join(' ')
}

/**
 * 日历网格（share generateCalendarDays 真源 + plain 化）。
 *
 * plain 化要点：share 输出的 `date: Date` 不进 setData；禁用判定走 share
 * isCalendarDateDisabled（range 入参由 min/max props 解析归一），区间填充
 * 走 share isCalendarInSpan，多选选中态以 share 同日比较逐日计算。
 */
export function buildDayGrid(
  props: LhCalendarProps,
  panel: LhCalendarPanelState,
): LhCalendarPlainCell[] {
  const range = resolveRange(props)
  const { dates, rangeStart, rangeEnd } = resolveSelected(props)
  const today = new Date()

  let selected: Date | null = null
  let start: Date | null = rangeStart
  let end: Date | null = rangeEnd
  if (props.selection === 'range' && panel.pickingStart) {
    // 拾取半程：起点高亮（只有 isStart 命中，无区间填充）
    start = new Date(panel.pickingStart.year, panel.pickingStart.month, panel.pickingStart.day)
    end = null
    selected = null
  } else if (props.selection === 'single') {
    selected = dates[0] ?? null
  }

  const days = generateCalendarDays(
    panel.year,
    panel.month,
    selected,
    start,
    end,
    today,
    (((props.firstDayOfWeek % 7) + 7) % 7) as LhFirstDayOfWeek,
  )

  return days.map((d) => {
    const date = new Date(d.year, d.month, d.day)
    const isDisabled = isCalendarDateDisabled(date, range)
    // 多选：逐日与已选集合做同日比较；range 端点（share isStart/isEnd）
    // 与 single / 多选选中态统一以 --selected 呈现（calendar styles 无
    // --start/--end 类）
    const isSelected =
      d.isSelected ||
      d.isStart ||
      d.isEnd ||
      (props.selection === 'multiple' && dates.some((sel) => sel.getTime() === date.getTime()))
    // 单元格 aria（share getCalendarCellAria 真源）：selected 端点命中
    // aria-current=date；端上多选 / range 端点的选中态并入同一标记
    const cellAria = getCalendarCellAria({ date, selected, range })
    return {
      key: `${d.year}-${d.month}-${d.day}`,
      year: d.year,
      month: d.month,
      day: d.day,
      isCurrentMonth: d.isCurrentMonth,
      isToday: d.isToday,
      isDisabled,
      ariaCurrent: isSelected || cellAria['aria-current'] === 'date' ? 'date' : '',
      ariaDisabled: cellAria['aria-disabled'] === true || isDisabled,
      classes: buildCellClasses({
        isCurrentMonth: d.isCurrentMonth,
        isToday: d.isToday,
        isSelected,
        // 区间填充：share generateCalendarDays 的 isInRange（不含端点）
        isInRange: props.selection === 'range' && d.isInRange,
        isDisabled,
      }),
    }
  })
}

/** 面板标题（语言包 datepicker.panelTitle 插值） */
export function getPanelTitle(panel: LhCalendarPanelState): string {
  const months = lhlocale.tm('datepicker.months', [
    '1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月',
  ])
  return lhlocale.t('datepicker.panelTitle', {
    year: String(panel.year),
    month: months[panel.month] ?? '',
  })
}

/**
 * 点击某天的选择计算（端侧胶水，区间归一 / 多选切换全部走 share 纯函数）：
 * - range：第一次点击进 pending（半程高亮），第二次点击归一区间后 picked；
 * - multiple：命中已选则移除，否则加入并按时间排序（share toggleCalendarDate）；
 * - single：直接 picked；
 * - 禁用日不响应（share isCalendarDateDisabled）。
 */
export function selectCell(
  props: LhCalendarProps,
  panel: LhCalendarPanelState,
  cell: LhCalendarPlainCell,
): LhCalendarSelectionResult {
  if (cell.isDisabled) return { kind: 'none' }

  if (props.selection === 'range') {
    if (!panel.pickingStart) {
      return {
        kind: 'pending',
        panel: { ...panel, pickingStart: { year: cell.year, month: cell.month, day: cell.day } },
      }
    }
    const start = new Date(panel.pickingStart.year, panel.pickingStart.month, panel.pickingStart.day)
    const end = new Date(cell.year, cell.month, cell.day)
    const [from, to] = normalizeCalendarSpan(start, end)
    return {
      kind: 'picked',
      panel: { ...panel, pickingStart: null },
      value: `${formatDate(from, 'yyyy-MM-dd')}${LH_CALENDAR_RANGE_SEPARATOR}${formatDate(to, 'yyyy-MM-dd')}`,
    }
  }

  if (props.selection === 'multiple') {
    const { dates } = resolveSelected(props)
    const next = toggleCalendarDate(dates, new Date(cell.year, cell.month, cell.day))
    return {
      kind: 'picked',
      panel,
      value: next.map((d) => formatDate(d, 'yyyy-MM-dd')).join(LH_CALENDAR_MULTIPLE_SEPARATOR),
    }
  }

  return {
    kind: 'picked',
    panel,
    value: `${formatDate(new Date(cell.year, cell.month, cell.day), 'yyyy-MM-dd')}`,
  }
}
