/**
 * lh-select —— 支付宝小程序原生 Select 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）；显隐受控（visible prop），
 * 点按触发器 / 遮罩 / 选项后只发事件，由外层决定 visible。
 * filterable 时触发器内渲染内置 <input>，query 为组件内部状态，选中后清空。
 *
 * 【平台差异登记】见 logic.ts 头注释（受控显隐 / 无键盘高亮 / 过滤态 / 无 popper）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_SELECT_DEFAULTS,
  buildSelectOptions,
  getEmptyText,
  getNextVisible,
  getSelectClasses,
  getSelectDropdownRole,
  getSelectDropdownStyleText,
  getSelectTriggerAriaFields,
  getTriggerLabel,
  hasSelectedValue,
} from './logic'
import type { LhSelectProps, LhSelectOptionView } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法与内部 query 状态） */
interface LhSelectInstance extends AlipayComponentInstance {
  buildViewState(props: LhSelectProps, query: string): Record<string, unknown>
}

export function createLhSelectOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_SELECT_DEFAULTS.value },
      options: { type: Array, value: LH_SELECT_DEFAULTS.options },
      placeholder: { type: String, value: LH_SELECT_DEFAULTS.placeholder },
      disabled: { type: Boolean, value: LH_SELECT_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_SELECT_DEFAULTS.clearable },
      filterable: { type: Boolean, value: LH_SELECT_DEFAULTS.filterable },
      size: { type: String, value: '' },
      visible: { type: Boolean, value: LH_SELECT_DEFAULTS.visible },
      'popper-class': { type: String, value: LH_SELECT_DEFAULTS.popperClass },
      'z-index': { type: null, value: LH_SELECT_DEFAULTS.zIndex },
    },

    data: {
      wrapperClasses: [] as string[],
      dropdownStyle: '',
      popperClass: '',
      triggerLabel: '',
      hasValue: false,
      optionItems: [] as LhSelectOptionView[],
      emptyText: '',
      // filterable 的过滤串（内部状态，选中后清空）
      query: '',
      // 无障碍（getSelectTriggerAriaFields / getSelectDropdownRole 真源）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      ariaDisabled: false,
      dropdownRole: 'listbox',
    },

    observers: {
      'value, options, placeholder, disabled, clearable, filterable, size, visible, popper-class, z-index':
        function (this: LhSelectInstance) {
          this.setData(
            this.buildViewState(
              normalizePropsKeys(this.properties) as unknown as LhSelectProps,
              String(this.data.query ?? ''),
            ),
          )
        },
    },

    lifetimes: {
      attached(this: LhSelectInstance) {
        this.setData(
          this.buildViewState(
            normalizePropsKeys(this.properties) as unknown as LhSelectProps,
            '',
          ),
        )
      },
    },

    methods: {
      buildViewState(this: LhSelectInstance, props: LhSelectProps, query: string) {
        const triggerAria = getSelectTriggerAriaFields(props)
        return {
          wrapperClasses: getSelectClasses(props),
          dropdownStyle: getSelectDropdownStyleText(props),
          popperClass: props.popperClass || '',
          triggerLabel: getTriggerLabel(props),
          hasValue: hasSelectedValue(props),
          optionItems: buildSelectOptions(props, query),
          emptyText: getEmptyText(props, query),
          query,
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          dropdownRole: getSelectDropdownRole(),
        }
      },
      onTriggerTap(this: LhSelectInstance, _e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        const next = getNextVisible(props)
        if (next === undefined) return
        this.triggerEvent('visible-change', { visible: next })
      },
      onQueryInput(this: LhSelectInstance, event: { detail?: { value?: string } }) {
        const query = event.detail?.value ?? ''
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        this.setData(this.buildViewState(props, query))
      },
      onOptionTap(this: LhSelectInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        const index = Number(e.currentTarget?.dataset?.index)
        const option = props.options[index]
        if (!option || option.disabled) return
        // 选中后清空过滤串（显隐由外层受控）
        this.setData(this.buildViewState({ ...props, value: option.value }, ''))
        this.triggerEvent('change', { value: option.value, option, index })
        this.triggerEvent('visible-change', { visible: false })
        this.triggerEvent('close', {})
      },
      onClear(this: LhSelectInstance, _e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSelectProps
        if (props.disabled) return
        this.setData(this.buildViewState({ ...props, value: null }, String(this.data.query ?? '')))
        this.triggerEvent('clear', {})
        this.triggerEvent('change', { value: null, option: undefined, index: -1 })
      },
      onMaskTap(this: LhSelectInstance) {
        this.triggerEvent('close', {})
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSelectOptions())
}
