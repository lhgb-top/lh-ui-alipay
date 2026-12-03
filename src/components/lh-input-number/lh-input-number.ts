/**
 * lh-input-number —— 支付宝小程序原生 InputNumber 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * value 受控：内置 <input> 的 bindinput 回调里 setData 回显并 triggerEvent('input')，
 * 使用方需在事件回调里回写 value 才能完全受控（与 lh-input 同款）。
 * 步进按钮点按经 share increment/decrement 计算，越过边界不发事件。
 *
 * 【平台差异登记】见 logic.ts 头注释（digit 键盘 / view 按钮禁用标记 / aria 落图）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_INPUT_NUMBER_DEFAULTS,
  clampInputNumberValue,
  getDisplayText,
  getWrapperClasses,
  isDecreaseDisabled,
  isIncreaseDisabled,
  parseInputNumberText,
  stepInputNumberValue,
} from './logic'
import type { LhInputNumberProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhInputNumberInstance extends AlipayComponentInstance {
  buildViewState(props: LhInputNumberProps): Record<string, unknown>
}

export function createLhInputNumberOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_INPUT_NUMBER_DEFAULTS.value },
      min: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.min },
      max: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.max },
      step: { type: Number, value: LH_INPUT_NUMBER_DEFAULTS.step },
      precision: { type: null, value: LH_INPUT_NUMBER_DEFAULTS.precision },
      size: { type: String, value: '' },
      disabled: { type: Boolean, value: LH_INPUT_NUMBER_DEFAULTS.disabled },
      controls: { type: Boolean, value: LH_INPUT_NUMBER_DEFAULTS.controls },
      placeholder: { type: String, value: LH_INPUT_NUMBER_DEFAULTS.placeholder },
    },

    data: {
      wrapperClasses: [] as string[],
      displayValue: '',
      decreaseDisabled: false,
      increaseDisabled: false,
    },

    observers: {
      'value, min, max, step, precision, size, disabled, controls, placeholder':
        function (this: LhInputNumberInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhInputNumberProps))
        },
    },

    lifetimes: {
      attached(this: LhInputNumberInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhInputNumberProps))
      },
    },

    methods: {
      buildViewState(props: LhInputNumberProps) {
        return {
          wrapperClasses: getWrapperClasses(props),
          displayValue: getDisplayText(props),
          decreaseDisabled: isDecreaseDisabled(props),
          increaseDisabled: isIncreaseDisabled(props),
        }
      },
      onInput(this: LhInputNumberInstance, event: { detail?: { value?: string } }) {
        if (this.properties.disabled) return
        const raw = event.detail?.value ?? ''
        const value = parseInputNumberText(raw)
        this.setData({ value, displayValue: value === null ? '' : String(value) })
        this.triggerEvent('input', { value })
      },
      onFocus(this: LhInputNumberInstance) {
        this.triggerEvent('focus', {})
      },
      onBlur(this: LhInputNumberInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        // blur 收敛：空值保持 null；越界值钳回 [min, max]
        const parsed = parseInputNumberText(event.detail?.value ?? '')
        const value =
          parsed === null ? null : clampInputNumberValue(parsed, props.min, props.max)
        this.setData({ value, displayValue: value === null ? '' : String(value) })
        this.triggerEvent('blur', { value })
        this.triggerEvent('change', { value })
      },
      onDecrease(this: LhInputNumberInstance, _e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        if (isDecreaseDisabled(props)) return
        const value = stepInputNumberValue(props, -1)
        this.setData({ value, displayValue: String(value) })
        this.triggerEvent('decrease', { value })
        this.triggerEvent('input', { value })
        this.triggerEvent('change', { value })
      },
      onIncrease(this: LhInputNumberInstance, _e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputNumberProps
        if (isIncreaseDisabled(props)) return
        const value = stepInputNumberValue(props, 1)
        this.setData({ value, displayValue: String(value) })
        this.triggerEvent('increase', { value })
        this.triggerEvent('input', { value })
        this.triggerEvent('change', { value })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhInputNumberOptions())
}
