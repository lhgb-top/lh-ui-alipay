/**
 * lh-checkbox —— 支付宝小程序原生 Checkbox 组件
 *
 * 【契约】props 与各端对齐：value / label / disabled / checked。
 * 两种用法：
 *   1. 单项受控：使用方维护 checked，监听 bind:change 回写
 *   2. group 模式：配合 lh-checkbox-group（page 层维护 values 数组）
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getCheckboxClasses, LH_CHECKBOX_DEFAULTS } from './logic'
import type { LhCheckboxProps } from './logic'

export function createLhCheckboxOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_CHECKBOX_DEFAULTS.value },
      label: { type: String, value: LH_CHECKBOX_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_CHECKBOX_DEFAULTS.disabled },
      checked: { type: Boolean, value: LH_CHECKBOX_DEFAULTS.checked },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'checked, disabled': function (this: AlipayComponentInstance) {
        this.setData({ classes: getCheckboxClasses(this.properties as unknown as LhCheckboxProps) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        this.setData({ classes: getCheckboxClasses(this.properties as unknown as LhCheckboxProps) })
      },
    },

    methods: {
      onTap(this: AlipayComponentInstance) {
        const { disabled, checked } = this.properties as unknown as LhCheckboxProps
        if (disabled) return
        const next = !checked
        this.setData({ checked: next, classes: getCheckboxClasses({ ...(this.properties as unknown as LhCheckboxProps), checked: next }) })
        this.triggerEvent('change', { checked: next, value: this.properties.value })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCheckboxOptions())
}
