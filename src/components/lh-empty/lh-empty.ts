/**
 * lh-empty —— 空状态
 *
 * 视觉区：image prop 或默认插槽 > iconfont 图标兜底（svg 插画的小程序降级，
 * 见 logic.ts）；actions 具名插槽承载操作按钮。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getEmptyClasses, LH_EMPTY_DEFAULTS } from './logic'
import type { LhEmptyProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhEmptyOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      description: { type: String, value: LH_EMPTY_DEFAULTS.description },
      image: { type: String, value: LH_EMPTY_DEFAULTS.image },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'description, image': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhEmptyProps
        this.setData({ classes: getEmptyClasses(props) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhEmptyProps
        this.setData({ classes: getEmptyClasses(props) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhEmptyOptions())
}
