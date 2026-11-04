/**
 * lh-layout —— 页面布局容器
 *
 * 【平台差异登记】wxapp 端用 virtualHost 让布局家族宿主节点虚拟化以便参与
 * 外部排版；支付宝无此机制，宿主是真实节点——作为 flex 容器/子项不受影响。
 * 子组件（lh-aside / lh-header / lh-main / lh-footer）无独立 acss，样式经
 * styleIsolation: 'shared' 复用本目录的净化产物（与 uniapp 同构）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getLayoutClasses, LH_LAYOUT_DEFAULTS } from './logic'
import type { LhLayoutProps } from './logic'

export function createLhLayoutOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      direction: { type: String, value: LH_LAYOUT_DEFAULTS.direction },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      direction(this: AlipayComponentInstance) {
        const direction = this.properties.direction as LhLayoutProps['direction']
        this.setData({ classes: getLayoutClasses({ direction }) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const direction = this.properties.direction as LhLayoutProps['direction']
        this.setData({ classes: getLayoutClasses({ direction }) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhLayoutOptions())
}
