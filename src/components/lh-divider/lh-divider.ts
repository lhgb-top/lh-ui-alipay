/**
 * lh-divider —— 分割线
 *
 * 类名由 share 的 getDividerClassNames 计算（BEM lh-divider / lh-divider--<mod>）；
 * 文案 prop `text` 为小程序端等价形态（vue3 / uniapp 走默认插槽，见 logic.ts 说明）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getDividerClasses, LH_DIVIDER_DEFAULTS } from './logic'
import type { LhDividerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhDividerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      direction: { type: String, value: LH_DIVIDER_DEFAULTS.direction },
      dashed: { type: Boolean, value: LH_DIVIDER_DEFAULTS.dashed },
      'label-position': { type: String, value: LH_DIVIDER_DEFAULTS.labelPosition },
      'border-style': { type: String, value: LH_DIVIDER_DEFAULTS.borderStyle },
      text: { type: String, value: LH_DIVIDER_DEFAULTS.text },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'direction, dashed, label-position, border-style, text': function (this: AlipayComponentInstance) {
        this.setData({
          classes: getDividerClasses(
            normalizePropsKeys(this.properties) as unknown as LhDividerProps,
          ),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        this.setData({
          classes: getDividerClasses(
            normalizePropsKeys(this.properties) as unknown as LhDividerProps,
          ),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDividerOptions())
}
