/**
 * lh-icon —— 支付宝小程序原生 Icon 组件
 *
 * 【契约】props 与各端对齐：name / size / color。
 * 小程序不支持 <svg>，渲染 <text class="lh-iconfont lh-iconfont--<name>">
 * （iconfont 由 build-iconfont.mjs 从 share 的 LH_ICON_SVGS_CONST 生成，
 * 使用方需在 app.acss 引入 @lh-ui/alipay/dist/icon/iconfont.acss）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getIconClasses, LH_ICON_DEFAULTS, getIconStyle } from './logic'
import type { LhIconProps } from './logic'

export function createLhIconOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      name: { type: String, value: LH_ICON_DEFAULTS.name },
      size: { type: null, value: LH_ICON_DEFAULTS.size },
      color: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      iconStyle: '',
    },

    observers: {
      'name, size, color': function (this: AlipayComponentInstance) {
        const props = this.properties as unknown as LhIconProps
        const style = getIconStyle(props)
        this.setData({
          classes: getIconClasses(props),
          iconStyle: Object.entries(style)
            .map(([key, value]) => `${key}: ${value};`)
            .join(' '),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = this.properties as unknown as LhIconProps
        const style = getIconStyle(props)
        this.setData({
          classes: getIconClasses(props),
          iconStyle: Object.entries(style)
            .map(([key, value]) => `${key}: ${value};`)
            .join(' '),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhIconOptions())
}
