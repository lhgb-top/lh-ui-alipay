/**
 * lh-switch —— 支付宝小程序原生 Switch 组件
 *
 * 【契约】props 与各端对齐：checked / disabled / loading / size /
 * active-text / inactive-text；事件 change（detail: { checked }）。
 * 自绘 view（内置 <switch> 样式难统一，与 vue3 视觉一致），加载态用
 * lh-icon（name=loading）旋转。
 *
 * 【aria】根节点落 role="switch" + aria-checked/aria-disabled/aria-label
 * （share getSwitchAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getSwitchAriaAttrs, getSwitchClasses, LH_SWITCH_DEFAULTS, getSwitchLabelText } from './logic'
import type { LhSwitchProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSwitchInstance extends AlipayComponentInstance {
  buildViewState(props: LhSwitchProps): Record<string, unknown>
}

export function createLhSwitchOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      checked: { type: Boolean, value: LH_SWITCH_DEFAULTS.checked },
      disabled: { type: Boolean, value: LH_SWITCH_DEFAULTS.disabled },
      loading: { type: Boolean, value: LH_SWITCH_DEFAULTS.loading },
      size: { type: String, value: '' },
      'active-text': { type: String, value: LH_SWITCH_DEFAULTS.activeText },
      'inactive-text': { type: String, value: LH_SWITCH_DEFAULTS.inactiveText },
    },

    data: {
      classes: [] as string[],
      labelText: '',
      ariaRole: 'switch',
      ariaChecked: false,
      ariaDisabled: false,
      ariaLabel: '',
    },

    observers: {
      'checked, disabled, loading, size, active-text, inactive-text':
        function (this: LhSwitchInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSwitchProps))
        },
    },

    lifetimes: {
      attached(this: LhSwitchInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSwitchProps))
      },
    },

    methods: {
      buildViewState(props: LhSwitchProps) {
        const aria = getSwitchAriaAttrs(props)
        return {
          classes: getSwitchClasses(props),
          labelText: getSwitchLabelText(props),
          ariaRole: aria.role,
          ariaChecked: aria.checked,
          ariaDisabled: aria.disabled,
          ariaLabel: aria.label,
        }
      },
      onTap(this: LhSwitchInstance) {
        const { disabled, loading, checked } = this.properties as unknown as LhSwitchProps
        if (disabled || loading) return
        const next = !checked
        this.setData({ checked: next })
        this.setData(
          this.buildViewState(normalizePropsKeys({ ...this.properties, checked: next }) as unknown as LhSwitchProps),
        )
        this.triggerEvent('change', { checked: next })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSwitchOptions())
}
