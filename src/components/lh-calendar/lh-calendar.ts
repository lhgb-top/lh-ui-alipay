/**
 * lh-calendar —— 支付宝小程序原生 Calendar 组件
 *
 * 【契约】props 与各端对齐：value / selection / min-date / max-date /
 * first-day-of-week / input-mode / visible / z-index；事件 change / select /
 * visible-change。
 *
 * 【平台差异登记】
 * - 值的形态：properties 不能承载 Date，value 是字符串（single → 'yyyy-MM-dd'；
 *   range → 'start ~ end'；multiple → 'd1,d2'），双向转换与区间归一 / 多选
 *   排序走 logic 层的 share 纯函数。
 * - 默认面板模式直接平铺（visible 默认 true）；input 模式下面板 absolute
 *   于输入框下方，显隐受 visible 控制（share styles 的 --input / __input）。
 * - 年月导航 / range 拾取半程是组件内部状态（panel），不对外暴露。
 * - 渲染数据全部为可序列化 plain 结构（logic 层已 plain 化，无 Date 实例）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_CALENDAR_DEFAULTS,
  buildDayGrid,
  buildWeekdays,
  createPanelState,
  getCalendarClasses,
  getPanelsStyleText,
  getPanelTitle,
  getTriggerValueText,
  resolveTodayText,
  selectCell,
  shiftPanel,
} from './logic'
import type {
  LhCalendarPanelState,
  LhCalendarPlainCell,
  LhCalendarProps,
} from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhCalendarInstance extends AlipayComponentInstance {
  buildViewState(props: LhCalendarProps, panel: LhCalendarPanelState): Record<string, unknown>
  applyPanel(panel: LhCalendarPanelState): void
}

export function createLhCalendarOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: String, value: LH_CALENDAR_DEFAULTS.value },
      selection: { type: String, value: LH_CALENDAR_DEFAULTS.selection },
      'min-date': { type: String, value: LH_CALENDAR_DEFAULTS.minDate },
      'max-date': { type: String, value: LH_CALENDAR_DEFAULTS.maxDate },
      'first-day-of-week': { type: Number, value: LH_CALENDAR_DEFAULTS.firstDayOfWeek },
      'input-mode': { type: Boolean, value: LH_CALENDAR_DEFAULTS.inputMode },
      visible: { type: Boolean, value: LH_CALENDAR_DEFAULTS.visible },
      'z-index': { type: null, value: LH_CALENDAR_DEFAULTS.zIndex },
    },

    data: {
      rootClasses: [] as string[],
      valueText: '',
      panel: createPanelState(LH_CALENDAR_DEFAULTS),
      weekdays: [] as string[],
      cells: [] as LhCalendarPlainCell[],
      title: '',
      panelsStyle: '',
      todayText: '',
    },

    observers: {
      'value, selection, min-date, max-date, first-day-of-week, input-mode, visible, z-index':
        function (this: LhCalendarInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
          // value / selection 变更时以新值为基准重建面板（保持面板与绑定值同步）
          this.applyPanel(createPanelState(props))
        },
    },

    lifetimes: {
      attached(this: LhCalendarInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        this.applyPanel(createPanelState(props))
      },
    },

    methods: {
      buildViewState(this: LhCalendarInstance, props: LhCalendarProps, panel: LhCalendarPanelState) {
        return {
          rootClasses: getCalendarClasses(props),
          valueText: getTriggerValueText(props),
          panel,
          weekdays: buildWeekdays(props.firstDayOfWeek),
          cells: buildDayGrid(props, panel),
          title: getPanelTitle(panel),
          panelsStyle: getPanelsStyleText(props),
          todayText: resolveTodayText(),
        }
      },
      applyPanel(this: LhCalendarInstance, panel: LhCalendarPanelState) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        this.setData(this.buildViewState(props, panel))
      },
      onPrev(this: LhCalendarInstance) {
        const { panel } = this.data as { panel: LhCalendarPanelState }
        this.applyPanel(shiftPanel(normalizePropsKeys(this.properties) as unknown as LhCalendarProps, panel, -1))
      },
      onNext(this: LhCalendarInstance) {
        const { panel } = this.data as { panel: LhCalendarPanelState }
        this.applyPanel(shiftPanel(normalizePropsKeys(this.properties) as unknown as LhCalendarProps, panel, 1))
      },
      onToday(this: LhCalendarInstance) {
        this.applyPanel({ year: now().getFullYear(), month: now().getMonth(), pickingStart: null })
      },
      onCellTap(this: LhCalendarInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCalendarProps
        const { panel } = this.data as { panel: LhCalendarPanelState }
        const index = Number(e.currentTarget?.dataset?.index)
        const cell: LhCalendarPlainCell | undefined = (this.data as { cells: LhCalendarPlainCell[] }).cells[index]
        if (!cell) return
        const result = selectCell(props, panel, cell)
        if (result.kind === 'none') return
        this.applyPanel(result.panel)
        if (result.kind === 'picked') {
          this.triggerEvent('change', { value: result.value })
          this.triggerEvent('select', {
            value: result.value,
            year: cell.year,
            month: cell.month,
            day: cell.day,
          })
        }
      },
      onInputTap(this: LhCalendarInstance) {
        this.triggerEvent('visible-change', { visible: true })
      },
      onMaskTap(this: LhCalendarInstance) {
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
    },
  }
}

/** 当前时间（抽函数便于单测替换语义；组件运行时即 new Date()） */
function now(): Date {
  return new Date()
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCalendarOptions())
}
