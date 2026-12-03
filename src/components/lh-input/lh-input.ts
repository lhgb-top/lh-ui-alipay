/**
 * lh-input —— 支付宝小程序原生 Input 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * 内置 <input> 标签的 value 受控：bindinput 回调里 setData 回显，
 * 并 triggerEvent('input') 供使用方同步（与 vue3 v-model 语义一致，
 * 使用方需在事件回调里回写 value 才能完全受控）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_INPUT_DEFAULTS,
  clampInputValue,
  getInputAriaFields,
  getLabelClasses,
  getInputStyleText,
  getWrapperClasses,
  getWordCountText,
  shouldShowLimit,
} from './logic'
import type { LhInputProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhInputInstance extends AlipayComponentInstance {
  buildViewState(props: LhInputProps): Record<string, unknown>
}

export function createLhInputOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: String, value: LH_INPUT_DEFAULTS.value },
      type: { type: String, value: LH_INPUT_DEFAULTS.type },
      size: { type: String, value: '' },
      label: { type: String, value: LH_INPUT_DEFAULTS.label },
      'label-position': { type: String, value: LH_INPUT_DEFAULTS.labelPosition },
      placeholder: { type: String, value: LH_INPUT_DEFAULTS.placeholder },
      password: { type: Boolean, value: LH_INPUT_DEFAULTS.password },
      disabled: { type: Boolean, value: LH_INPUT_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_INPUT_DEFAULTS.clearable },
      'show-word-limit': { type: Boolean, value: LH_INPUT_DEFAULTS.showWordLimit },
      maxlength: { type: null, value: LH_INPUT_DEFAULTS.maxlength },
      minlength: { type: null, value: LH_INPUT_DEFAULTS.minlength },
    },

    data: {
      wrapperClasses: [] as string[],
      labelClasses: [] as string[],
      controlStyle: '',
      wordCount: '',
      showLimit: false,
      // 内置 <input> 的可达名称（getInputAriaFields 真源，见 logic.ts）
      ariaLabel: '',
    },

    observers: {
      'value, label, label-position, disabled, size, show-word-limit, maxlength, focused':
        function (this: LhInputInstance) {
          // kebab 键归一 camelCase（'label-position' → labelPosition），见 utils/props
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhInputProps))
        },
    },

    lifetimes: {
      attached(this: LhInputInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhInputProps))
      },
    },

    methods: {
      buildViewState(this: AlipayComponentInstance, props: LhInputProps) {
        return {
          wrapperClasses: getWrapperClasses(props),
          labelClasses: getLabelClasses(props),
          controlStyle: getInputStyleText(props),
          wordCount: getWordCountText(props),
          showLimit: shouldShowLimit(props),
          ariaLabel: getInputAriaFields(props).label,
        }
      },
      onInput(this: AlipayComponentInstance, event: { detail?: { value?: string } }) {
        const raw = event.detail?.value ?? ''
        const value = clampInputValue(raw, this.properties.maxlength as number | undefined)
        this.setData({ value })
        this.triggerEvent('input', { value })
        this.triggerEvent('change', { value })
      },
      onFocus(this: LhInputInstance) {
        this.setData({ focused: true })
        const props = normalizePropsKeys(this.properties) as unknown as LhInputProps
        this.setData(this.buildViewState({ ...props, focused: true }))
        this.triggerEvent('focus', {})
      },
      onBlur(this: LhInputInstance) {
        this.setData({ focused: false })
        const props = normalizePropsKeys(this.properties) as unknown as LhInputProps
        this.setData(this.buildViewState({ ...props, focused: false }))
        this.triggerEvent('blur', {})
      },
      onClear(this: LhInputInstance) {
        this.setData({ value: '' })
        this.triggerEvent('clear', {})
        this.triggerEvent('input', { value: '' })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhInputOptions())
}
