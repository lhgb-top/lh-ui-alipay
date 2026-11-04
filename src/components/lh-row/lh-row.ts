/**
 * lh-row —— 栅格行（CSS Grid 容器）
 *
 * virtualHost：内部 .lh-row 视图必须是外部布局的直接子节点（见 lh-space 说明）。
 * 样式来自 share styles/grid 的净化产物（挂在 lh-row 上；lh-col 经
 * styleIsolation: 'shared' 复用同一份规则，与 uniapp 的 col 无独立样式同构）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getRowClasses, LH_ROW_DEFAULTS } from './logic'
import type { LhRowProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhRowOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      justify: { type: String, value: LH_ROW_DEFAULTS.justify },
      align: { type: String, value: LH_ROW_DEFAULTS.align },
      wrap: { type: Boolean, value: LH_ROW_DEFAULTS.wrap },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'justify, align, wrap': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhRowProps
        this.setData({ classes: getRowClasses(props) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhRowProps
        this.setData({ classes: getRowClasses(props) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRowOptions())
}
