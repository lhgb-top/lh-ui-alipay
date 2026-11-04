/**
 * lh-col —— 栅格列
 *
 * 无独立 acss：本组件的 .lh-col 规则在 lh-row 的净化产物里
 * （share styles/grid 一份源），经 styleIsolation: 'shared' 跨组件生效——
 * 与 uniapp 的 lh-col 无独立 style.css 同构。栅格定位走内联 grid-column
 * （share core getColStyle 真源）。
 *
 * 【平台差异登记】wxapp 端靠 virtualHost 让宿主节点虚拟化，内联 grid-column
 * 直接落在 Grid 容器的真实子项上；支付宝宿主是真实节点，grid-column 内联
 * 样式写在宿主内部 view 上时不会作为 Grid 子项定位——支付宝端以宿主节点为
 * 子项，栅格表现以支付宝开发者工具实测为准（差异地图 R 级风险点）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getColClasses, getColStyleText, LH_COL_DEFAULTS } from './logic'
import type { LhColProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhColOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      span: { type: Number, value: LH_COL_DEFAULTS.span },
      offset: { type: Number, value: LH_COL_DEFAULTS.offset },
      push: { type: Number, value: LH_COL_DEFAULTS.push },
      pull: { type: Number, value: LH_COL_DEFAULTS.pull },
    },

    data: {
      classes: [] as string[],
      colStyle: '',
    },

    observers: {
      'span, offset, push, pull': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColProps
        this.setData({
          classes: getColClasses(props),
          colStyle: getColStyleText(props),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColProps
        this.setData({
          classes: getColClasses(props),
          colStyle: getColStyleText(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhColOptions())
}
