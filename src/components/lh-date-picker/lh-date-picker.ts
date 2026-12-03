/**
 * lh-date-picker —— 支付宝小程序原生 DatePicker 组件
 *
 * 【契约】props 与各端对齐：visible / value / mode / size / disabled /
 * clearable / placeholder / format / first-day-of-week / min-date / max-date；
 * 事件 change / confirm / clear / visible-change / close。
 * 显隐受控：组件本身不持有 visible，点按触发器 / 遮罩 / 取消只发事件。
 *
 * 【平台差异登记】
 * - 值的形态：properties 不能承载 Date，value / min-date / max-date 一律是按
 *   format 格式化的字符串（range 为 `start ~ end`），双向转换走 share
 *   parseDate / formatDate（logic 层）。
 * - 面板定位 fixed 居中（无 popper 测量），遮罩与面板 catchTouchMove 拦截滚动穿透。
 * - 面板年月导航 / 视图切换 / range 拾取半程是组件内部状态（panel），
 *   不对外暴露；选择结果以事件 + 受控 value 回写。
 * - datetime 模式的时间分量在面板内以三列选项呈现，点击即改时间（端上无滚轮
 *   picker 的原生控件，滚动列实现见 lh-time-picker 组件）。
 * - setData 数据全部为可序列化 plain 结构（logic 层已 plain 化，无 Date 实例）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_DATE_PICKER_DEFAULTS,
  buildConfirmValue,
  buildDayGrid,
  buildMonthGrid,
  buildMonthValue,
  buildTimeColumns,
  buildWeekdays,
  buildYearGrid,
  buildYearValue,
  createPanelState,
  getDatePickerClasses,
  getDatePickerPanelRole,
  getDatePickerTriggerAriaFields,
  getInputClasses,
  getPanelStyleText,
  getPanelTitle,
  getTriggerValueText,
  resolveCancelText,
  resolveConfirmText,
  resolvePlaceholder,
  selectDay,
  shiftPanelMonth,
  shiftPanelYearPage,
} from './logic'
import type { LhDatePickerPanelState, LhDatePickerPlainDay, LhDatePickerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhDatePickerInstance extends AlipayComponentInstance {
  buildViewState(props: LhDatePickerProps, panel: LhDatePickerPanelState): Record<string, unknown>
  applyPanel(panel: LhDatePickerPanelState): void
}

export function createLhDatePickerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.visible },
      value: { type: String, value: LH_DATE_PICKER_DEFAULTS.value },
      mode: { type: String, value: LH_DATE_PICKER_DEFAULTS.mode },
      size: { type: String, value: LH_DATE_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_DATE_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_DATE_PICKER_DEFAULTS.placeholder },
      format: { type: String, value: LH_DATE_PICKER_DEFAULTS.format },
      'first-day-of-week': { type: Number, value: LH_DATE_PICKER_DEFAULTS.firstDayOfWeek },
      'min-date': { type: String, value: LH_DATE_PICKER_DEFAULTS.minDate },
      'max-date': { type: String, value: LH_DATE_PICKER_DEFAULTS.maxDate },
      'z-index': { type: null, value: LH_DATE_PICKER_DEFAULTS.zIndex },
    },

    data: {
      triggerClasses: [] as string[],
      inputClasses: [] as string[],
      valueText: '',
      showClear: false,
      placeholderText: '',
      panelStyle: '',
      panel: createPanelState(LH_DATE_PICKER_DEFAULTS),
      weekdays: [] as string[],
      days: [] as LhDatePickerPlainDay[],
      months: [] as UnknownRecord[],
      years: [] as UnknownRecord[],
      timeColumns: [] as UnknownRecord[],
      panelTitle: '',
      showTime: false,
      confirmText: '',
      cancelText: '',
      // 无障碍（getDatePickerTriggerAriaFields / getDatePickerPanelRole 真源）
      ariaExpanded: false,
      ariaHaspopup: 'dialog',
      ariaControls: '',
      ariaDisabled: false,
      panelRole: 'dialog',
    },

    observers: {
      'visible, value, mode, size, disabled, clearable, placeholder, format, first-day-of-week, min-date, max-date, z-index':
        function (this: LhDatePickerInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
          // value / mode 变更时以新值为基准重建面板（保持面板与绑定值同步）
          this.applyPanel(createPanelState(props))
        },
    },

    lifetimes: {
      attached(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        this.applyPanel(createPanelState(props))
      },
    },

    methods: {
      buildViewState(this: LhDatePickerInstance, props: LhDatePickerProps, panel: LhDatePickerPanelState) {
        const triggerAria = getDatePickerTriggerAriaFields(props)
        return {
          triggerClasses: getDatePickerClasses(props),
          inputClasses: getInputClasses(props),
          valueText: getTriggerValueText(props),
          showClear: props.clearable && props.value !== '',
          placeholderText: resolvePlaceholder(props),
          panelStyle: getPanelStyleText(props),
          panel,
          weekdays: buildWeekdays(props.firstDayOfWeek),
          days: panel.viewMode === 'day' ? buildDayGrid(props, panel) : [],
          months: panel.viewMode === 'month' ? buildMonthGrid(props, panel) : [],
          years: panel.viewMode === 'year' ? buildYearGrid(props, panel) : [],
          timeColumns: props.mode === 'datetime' && panel.viewMode === 'day' ? buildTimeColumns(props, panel) : [],
          panelTitle: getPanelTitle(props, panel),
          showTime: props.mode === 'datetime' && panel.viewMode === 'day',
          confirmText: resolveConfirmText(),
          cancelText: resolveCancelText(),
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          panelRole: getDatePickerPanelRole(),
        }
      },
      applyPanel(this: LhDatePickerInstance, panel: LhDatePickerPanelState) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        this.setData(this.buildViewState(props, panel))
      },
      onTriggerTap(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        if (props.disabled) return
        this.triggerEvent('visible-change', { visible: !props.visible })
      },
      onMaskTap(this: LhDatePickerInstance) {
        this.triggerEvent('close', { reason: 'maskClick' })
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
      onPrev(this: LhDatePickerInstance) {
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        this.applyPanel(
          panel.viewMode === 'day' ? shiftPanelMonth(panel, -1) : shiftPanelYearPage(panel, -1),
        )
      },
      onNext(this: LhDatePickerInstance) {
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        this.applyPanel(
          panel.viewMode === 'day' ? shiftPanelMonth(panel, 1) : shiftPanelYearPage(panel, 1),
        )
      },
      onTitleTap(this: LhDatePickerInstance) {
        // 日视图标题切换到月面板；月面板标题切换到年面板；年面板不再上钻
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        const mode = (normalizePropsKeys(this.properties) as unknown as LhDatePickerProps).mode
        if (mode === 'month' || mode === 'year') return
        const nextView = panel.viewMode === 'day' ? 'month' : panel.viewMode === 'month' ? 'year' : 'year'
        this.applyPanel({ ...panel, viewMode: nextView })
      },
      onDayTap(this: LhDatePickerInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        const index = Number(e.currentTarget?.dataset?.index)
        const day: LhDatePickerPlainDay | undefined = (this.data as { days: LhDatePickerPlainDay[] }).days[index]
        if (!day) return
        const result = selectDay(props, panel, day)
        if (result.kind === 'none') return
        this.applyPanel(result.panel)
        if (result.kind === 'picked') {
          this.triggerEvent('change', { value: result.value })
        }
      },
      onMonthTap(this: LhDatePickerInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        const { months } = this.data as { months: Array<{ month: number; year: number }> }
        const index = Number(e.currentTarget?.dataset?.index)
        const cell = months[index]
        if (!cell) return
        this.applyPanel({ ...panel, year: cell.year, month: cell.month, viewMode: 'day' })
        // month 模式：选月即出值（logic 层 buildMonthValue 按 mode 推导 format）
        if (props.mode === 'month') {
          this.triggerEvent('change', { value: buildMonthValue(cell.year, cell.month, props) })
        }
      },
      onYearTap(this: LhDatePickerInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        const { years } = this.data as { years: Array<{ year: number }> }
        const index = Number(e.currentTarget?.dataset?.index)
        const cell = years[index]
        if (!cell) return
        this.applyPanel({ ...panel, year: cell.year, viewMode: props.mode === 'year' ? 'year' : 'month' })
        if (props.mode === 'year') {
          this.triggerEvent('change', { value: buildYearValue(cell.year, props) })
        }
      },
      onTimeItemTap(this: LhDatePickerInstance, e: AlipayBaseEvent) {
        const dataset = e.currentTarget?.dataset ?? {}
        const { panel } = this.data as { panel: LhDatePickerPanelState }
        const type = String(dataset.type) as 'hour' | 'minute' | 'second'
        const value = Number(dataset.value)
        const next: LhDatePickerPanelState = { ...panel }
        if (type === 'hour') next.hours = value
        else if (type === 'minute') next.minutes = value
        else next.seconds = value
        this.applyPanel(next)
      },
      onConfirm(this: LhDatePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDatePickerProps
        // datetime 的确认值 = 已选日期 + 面板时间分量（logic 层 buildConfirmValue）
        if (props.mode === 'datetime') {
          const { panel } = this.data as { panel: LhDatePickerPanelState }
          const merged = buildConfirmValue(props, panel)
          this.triggerEvent('change', { value: merged })
          this.triggerEvent('confirm', { value: merged })
        } else {
          this.triggerEvent('confirm', { value: props.value })
        }
        this.triggerEvent('visible-change', { visible: false })
      },
      onCancel(this: LhDatePickerInstance) {
        this.triggerEvent('close', { reason: 'cancel' })
        this.triggerEvent('visible-change', { visible: false })
      },
      onClear(this: LhDatePickerInstance) {
        this.triggerEvent('clear', {})
        this.triggerEvent('change', { value: '' })
      },
    },
  }
}

/** data 中无强类型的过渡记录类型（编译期占位） */
type UnknownRecord = Record<string, unknown>

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDatePickerOptions())
}
