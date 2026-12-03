/**
 * lh-radio —— 支付宝小程序原生 Radio 组件
 *
 * 【契约】props 与各端对齐：value / label / disabled / modelValue / type。
 * 选中规则（share isRadioChecked 真源）：modelValue 用 Object.is 等于该项 value。
 *
 * 【aria】根节点落 role="radio" + aria-checked/aria-disabled/aria-label
 * （getRadioAria 端侧纯函数，share core 无 radio 专属 aria，见 logic.ts 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getRadioAria, getRadioClasses, LH_RADIO_DEFAULTS, isRadioSelected } from './logic'
import type { LhRadioProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhRadioInstance extends AlipayComponentInstance {
  buildViewState(props: LhRadioProps): Record<string, unknown>
}

export function createLhRadioOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_RADIO_DEFAULTS.value },
      label: { type: String, value: LH_RADIO_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_RADIO_DEFAULTS.disabled },
      'model-value': { type: null, value: LH_RADIO_DEFAULTS.modelValue },
      type: { type: String, value: LH_RADIO_DEFAULTS.type },
    },

    data: {
      classes: [] as string[],
      selected: false,
      ariaRole: 'radio',
      ariaChecked: false,
      ariaDisabled: false,
      ariaLabel: '',
    },

    observers: {
      'value, model-value, disabled, type': function (this: LhRadioInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhRadioProps))
      },
    },

    lifetimes: {
      attached(this: LhRadioInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhRadioProps))
      },
    },

    methods: {
      buildViewState(props: LhRadioProps) {
        const aria = getRadioAria(props)
        return {
          classes: getRadioClasses(props),
          selected: isRadioSelected(props),
          ariaRole: aria.role,
          ariaChecked: aria.checked,
          ariaDisabled: aria.disabled,
          ariaLabel: aria.label,
        }
      },
      onTap(this: LhRadioInstance) {
        const { disabled, value } = this.properties as unknown as LhRadioProps
        if (disabled) return
        this.triggerEvent('change', { value })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRadioOptions())
}
