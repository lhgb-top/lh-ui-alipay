/**
 * lh-aside —— 布局侧栏
 *
 * 无独立 acss：样式规则在 lh-layout 的净化产物里，
 * 经 styleIsolation: 'shared' 复用（与 uniapp 的子组件无独立 style.css 同构）。
 *
 * 【平台差异登记】wxapp 端用 virtualHost 让宿主节点虚拟化参与外部排版；
 * 支付宝无此机制，宿主是真实节点——作为 flex 子项不受影响，参与 CSS Grid
 * 定位时以宿主节点为子项（见 lh-col 登记与支付宝开发者工具实测结论）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getAsideClasses, getAsideStyleText, LH_ASIDE_DEFAULTS } from './logic'
import type { LhAsideProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhAsideOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      width: { type: null, value: LH_ASIDE_DEFAULTS.width },
      'extra-class': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      asideStyle: '',
    },

    observers: {
      'width, extra-class': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAsideProps
        this.setData({
          classes: getAsideClasses(props),
          asideStyle: getAsideStyleText(props),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAsideProps
        this.setData({
          classes: getAsideClasses(props),
          asideStyle: getAsideStyleText(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAsideOptions())
}
