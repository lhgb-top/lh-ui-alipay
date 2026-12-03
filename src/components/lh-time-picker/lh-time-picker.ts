/**
 * lh-time-picker —— 支付宝小程序原生 TimePicker 组件
 *
 * 【契约】props 与各端对齐：visible / value / format / size / disabled /
 * clearable / placeholder / hour-step / minute-step / second-step；事件
 * change / confirm / clear / visible-change / close。
 * 显隐受控：组件本身不持有 visible，点按触发器 / 遮罩 / 取消只发事件。
 *
 * 【平台差异登记】
 * - 值的形态：properties 不能承载 Date，value 是按 format 格式化的时间字符串，
 *   双向转换走 share parseTime / formatTime（logic 层）。
 * - 面板定位 fixed 居中（无 popper 测量），遮罩与面板 catchTouchMove 拦截滚动穿透。
 * - 时间列以点按列表呈现（端上无滚轮 picker 控件）：点击列项即时发 change，
 *   confirm 发最终值；列数由 format 中 HH / mm / ss token 决定。
 * - share 的 isRange / 禁用回调函数契约端上不暴露（见 logic 头注释登记）。
 * - 渲染数据全部为可序列化 plain 结构（无 Date 实例）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_TIME_PICKER_DEFAULTS,
  buildTimeColumns,
  createSelection,
  formatSelection,
  getInputClasses,
  getPanelStyleText,
  getTimePickerClasses,
  getTimePickerPanelRole,
  getTimePickerTriggerAriaFields,
  getTriggerValueText,
  resolveCancelText,
  resolveConfirmText,
  resolvePlaceholder,
  selectColumnItem,
} from './logic'
import type {
  LhTimePickerProps,
  LhTimePickerSelection,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTimePickerInstance extends AlipayComponentInstance {
  buildViewState(props: LhTimePickerProps, selection: LhTimePickerSelection): Record<string, unknown>
  applySelection(selection: LhTimePickerSelection): void
}

export function createLhTimePickerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.visible },
      value: { type: String, value: LH_TIME_PICKER_DEFAULTS.value },
      format: { type: String, value: LH_TIME_PICKER_DEFAULTS.format },
      size: { type: String, value: LH_TIME_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_TIME_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_TIME_PICKER_DEFAULTS.placeholder },
      'hour-step': { type: Number, value: LH_TIME_PICKER_DEFAULTS.hourStep },
      'minute-step': { type: Number, value: LH_TIME_PICKER_DEFAULTS.minuteStep },
      'second-step': { type: Number, value: LH_TIME_PICKER_DEFAULTS.secondStep },
      'z-index': { type: null, value: LH_TIME_PICKER_DEFAULTS.zIndex },
    },

    data: {
      rootClasses: [] as string[],
      inputClasses: [] as string[],
      valueText: '',
      placeholderText: '',
      showClear: false,
      panelStyle: '',
      columns: [] as UnknownRecord[],
      confirmText: '',
      cancelText: '',
      selection: createSelection(LH_TIME_PICKER_DEFAULTS),
      // 无障碍（getTimePickerTriggerAriaFields / getTimePickerPanelRole 真源）
      ariaExpanded: false,
      ariaHaspopup: 'dialog',
      ariaControls: '',
      ariaDisabled: false,
      panelRole: 'dialog',
    },

    observers: {
      'visible, value, format, size, disabled, clearable, placeholder, hour-step, minute-step, second-step, z-index':
        function (this: LhTimePickerInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
          // value / format / step 变更时重建面板选中状态（保持面板与绑定值同步）
          this.applySelection(createSelection(props))
        },
    },

    lifetimes: {
      attached(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        this.applySelection(createSelection(props))
      },
    },

    methods: {
      buildViewState(this: LhTimePickerInstance, props: LhTimePickerProps, selection: LhTimePickerSelection) {
        const triggerAria = getTimePickerTriggerAriaFields(props)
        return {
          rootClasses: getTimePickerClasses(props),
          inputClasses: getInputClasses(props),
          valueText: getTriggerValueText(props),
          placeholderText: resolvePlaceholder(props),
          showClear: props.clearable && props.value !== '',
          panelStyle: getPanelStyleText(props),
          columns: buildTimeColumns(props, selection),
          confirmText: resolveConfirmText(),
          cancelText: resolveCancelText(),
          selection,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          panelRole: getTimePickerPanelRole(),
        }
      },
      applySelection(this: LhTimePickerInstance, selection: LhTimePickerSelection) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        this.setData(this.buildViewState(props, selection))
      },
      onTriggerTap(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        if (props.disabled) return
        this.triggerEvent('visible-change', { visible: !props.visible })
      },
      onMaskTap(this: LhTimePickerInstance) {
        this.triggerEvent('close', { reason: 'maskClick' })
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
      onColumnItemTap(this: LhTimePickerInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const dataset = e.currentTarget?.dataset ?? {}
        const { selection } = this.data as { selection: LhTimePickerSelection }
        const type = String(dataset.type) as 'hour' | 'minute' | 'second'
        const value = Number(dataset.value)
        if (!type) return
        const result = selectColumnItem(props, selection, type, value)
        this.applySelection(result.selection)
        this.triggerEvent('change', { value: result.value })
      },
      onConfirm(this: LhTimePickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimePickerProps
        const { selection } = this.data as { selection: LhTimePickerSelection }
        // 确认值 = 面板当前选中（logic 层 formatSelection）
        this.triggerEvent('confirm', { value: formatSelection(props, selection) })
        this.triggerEvent('visible-change', { visible: false })
      },
      onCancel(this: LhTimePickerInstance) {
        this.triggerEvent('close', { reason: 'cancel' })
        this.triggerEvent('visible-change', { visible: false })
      },
      onClear(this: LhTimePickerInstance) {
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
  Component(createLhTimePickerOptions())
}
