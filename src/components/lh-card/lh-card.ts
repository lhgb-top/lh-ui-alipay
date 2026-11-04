/**
 * lh-card —— 卡片
 *
 * 结构对齐 share styles/card：__header（title 或 header 插槽）+ __body
 * （loading 骨架或默认插槽）+ __footer（footer 插槽，与 lh-dialog 的常驻
 * footer 惯用法一致）+ extra 具名插槽拼在标题行。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getCardClasses, LH_CARD_DEFAULTS } from './logic'
import type { LhCardProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhCardOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_CARD_DEFAULTS.title },
      shadow: { type: String, value: LH_CARD_DEFAULTS.shadow },
      clickable: { type: Boolean, value: LH_CARD_DEFAULTS.clickable },
      loading: { type: Boolean, value: LH_CARD_DEFAULTS.loading },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'title, shadow, clickable, loading': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCardProps
        this.setData({ classes: getCardClasses(props) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCardProps
        this.setData({ classes: getCardClasses(props) })
      },
    },

    methods: {
      onTap(this: AlipayComponentInstance) {
        if (!this.properties.clickable) return
        this.triggerEvent('click', {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCardOptions())
}
