/**
 * lh-space —— 间距容器
 *
 * virtualHost：本组件常作为 flex/grid 子项参与外部布局，宿主节点必须虚拟化，
 * 让内部 .lh-space 视图成为外部布局的直接子节点（与 row/col/layout 家族一致，
 * 见 AGENTS.md 组件 json 约定的 virtualHost 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getSpaceClasses, getSpaceStyleText, LH_SPACE_DEFAULTS } from './logic'
import type { LhSpaceProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhSpaceOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      direction: { type: String, value: LH_SPACE_DEFAULTS.direction },
      size: { type: null, value: LH_SPACE_DEFAULTS.size },
      wrap: { type: Boolean, value: LH_SPACE_DEFAULTS.wrap },
      alignment: { type: String, value: LH_SPACE_DEFAULTS.alignment },
    },

    data: {
      classes: [] as string[],
      spaceStyle: '',
    },

    observers: {
      'direction, size, wrap, alignment': function (this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSpaceProps
        this.setData({
          classes: getSpaceClasses(props),
          spaceStyle: getSpaceStyleText(props),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSpaceProps
        this.setData({
          classes: getSpaceClasses(props),
          spaceStyle: getSpaceStyleText(props),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSpaceOptions())
}
