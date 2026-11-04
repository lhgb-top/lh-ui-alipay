/**
 * lh-badge —— 徽标
 *
 * 结构对齐 share styles/badge：修饰类在包装器上，角标本体是
 * .lh-badge__content（绝对定位钉在末尾角）。默认插槽承载被标记内容。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getBadgeClasses, getBadgeDisplayValue, isBadgeHidden, LH_BADGE_DEFAULTS } from './logic'
import type { LhBadgeProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhBadgeOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_BADGE_DEFAULTS.type },
      value: { type: null, value: LH_BADGE_DEFAULTS.value },
      size: { type: String, value: LH_BADGE_DEFAULTS.size },
      max: { type: Number, value: LH_BADGE_DEFAULTS.max },
      'is-dot': { type: Boolean, value: LH_BADGE_DEFAULTS.isDot },
      hidden: { type: Boolean, value: LH_BADGE_DEFAULTS.hidden },
      'show-zero': { type: Boolean, value: LH_BADGE_DEFAULTS.showZero },
      content: { type: String, value: LH_BADGE_DEFAULTS.content },
    },

    data: {
      classes: [] as string[],
      displayValue: '',
    },

    observers: {
      'type, value, size, max, is-dot, hidden, show-zero, content': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBadgeProps
        this.setData({
          classes: getBadgeClasses(props),
          displayValue: getBadgeDisplayValue(props),
          hidden: isBadgeHidden(props),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBadgeProps
        this.setData({
          classes: getBadgeClasses(props),
          displayValue: getBadgeDisplayValue(props),
          hidden: isBadgeHidden(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBadgeOptions())
}
