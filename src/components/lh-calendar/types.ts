/**
 * lh-calendar 类型（端侧视图模型，消费 share core calendar / date-picker 契约）
 *
 * 【setData 约束】generateCalendarDays 的输出含 Date 实例（date 字段），
 * 支付宝 setData 不支持 Date：渲染层只消费 LhCalendarPlainCell 等可序列化
 * 字段（plain 化见 logic.ts 的 buildDayGrid 与文件头契约说明）。
 */
import type { LhCalendarSelection } from '@lh-ui/share/lib/core/calendar/types'

/** 可序列化日历单元格（generateCalendarDays 输出 plain 化，date 字段被丢弃） */
export interface LhCalendarPlainCell {
  key: string
  year: number
  month: number
  day: number
  isCurrentMonth: boolean
  isToday: boolean
  isDisabled: boolean
  classes: string
  /** 单元格 aria（share getCalendarCellAria 真源展平） */
  ariaCurrent: string
  ariaDisabled: boolean
}

/** 面板内部状态（年月导航 / range 拾取半程），全部可序列化 */
export interface LhCalendarPanelState {
  year: number
  month: number
  /** range 模式第一次点击确定的起点（plain 天） */
  pickingStart: { year: number; month: number; day: number } | null
}

/** 日历组件的属性 */
export interface LhCalendarProps {
  /**
   * 绑定值（字符串形态，见 logic.ts 文件头契约）：
   * single → 'yyyy-MM-dd'；range → 'start ~ end'；multiple → 'd1,d2'
   */
  value: string
  /** 选择模式（share LhCalendarSelection） */
  selection: LhCalendarSelection
  /** 可选下限（'yyyy-MM-dd'；与上限构成 LhCalendarRange） */
  minDate: string
  /** 可选上限（'yyyy-MM-dd'） */
  maxDate: string
  /** 一周起始（0=周日 … 6=周六） */
  firstDayOfWeek: number
  /** 输入框触发模式（share styles --input / __input） */
  inputMode: boolean
  /** 是否显示面板（input 模式下受控） */
  visible: boolean
  /** 层级（input 模式面板用） */
  zIndex: number | undefined
}

/** 点击单元格的纯计算结果（component 方法据此决定 setData 与事件发射） */
export type LhCalendarSelectionResult =
  | { kind: 'none' }
  | { kind: 'pending'; panel: LhCalendarPanelState }
  | { kind: 'picked'; panel: LhCalendarPanelState; value: string }
