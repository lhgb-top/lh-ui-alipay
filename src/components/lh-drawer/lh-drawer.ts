/**
 * lh-drawer —— 支付宝小程序原生 Drawer 组件
 *
 * 【契约】props 与各端对齐：visible / title / direction / size / maskClosable /
 * showClose / lockScroll（端上由遮罩拦截兜底）/ closeOnEsc（端上无 ESC，忽略）；
 * 事件 close（reason: maskClick / close）。
 * 显隐受控：visible prop 由外层持有，内部只发事件。
 *
 * 【平台差异登记】
 * - 定位为纯 CSS 预设（fixed + direction 枚举映射到预设类），无 DOM 测量；
 *   精确 rect 定位留待 SelectorQuery 增强。
 * - 圈焦（focus-trap）不接入：share 的 shouldDrawerTrapFocus 只取布尔返回值
 *   做登记，无键盘焦点语义。
 * - 滚动穿透：遮罩与面板 catchTouchMove 拦截（同 lh-dialog）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_DRAWER_DEFAULTS,
  canDrawerCloseBy,
  getDrawerClasses,
  getDrawerPanelStyleText,
} from './logic'
import type { LhDrawerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhDrawerInstance extends AlipayComponentInstance {
  buildViewState(props: LhDrawerProps): Record<string, unknown>
}

export function createLhDrawerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_DRAWER_DEFAULTS.visible },
      title: { type: String, value: LH_DRAWER_DEFAULTS.title },
      direction: { type: String, value: LH_DRAWER_DEFAULTS.direction },
      size: { type: null, value: LH_DRAWER_DEFAULTS.size },
      'mask-closable': { type: Boolean, value: LH_DRAWER_DEFAULTS.maskClosable },
      'show-close': { type: Boolean, value: LH_DRAWER_DEFAULTS.showClose },
      'lock-scroll': { type: Boolean, value: LH_DRAWER_DEFAULTS.lockScroll },
      'close-on-esc': { type: Boolean, value: LH_DRAWER_DEFAULTS.closeOnEsc },
      'z-index': { type: null, value: LH_DRAWER_DEFAULTS.zIndex },
    },

    data: {
      classes: [] as string[],
      panelStyle: '',
    },

    observers: {
      'visible, title, direction, size, mask-closable, show-close, lock-scroll, close-on-esc, z-index':
        function (this: LhDrawerInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDrawerProps))
        },
    },

    lifetimes: {
      attached(this: LhDrawerInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDrawerProps))
      },
    },

    methods: {
      buildViewState(props: LhDrawerProps) {
        return {
          classes: getDrawerClasses(props),
          panelStyle: getDrawerPanelStyleText(props),
        }
      },
      onMaskClick(this: LhDrawerInstance) {
        if (canDrawerCloseBy(normalizePropsKeys(this.properties) as unknown as LhDrawerProps, 'maskClick')) {
          this.triggerEvent('close', { reason: 'maskClick' })
        }
      },
      onClose(this: LhDrawerInstance) {
        this.triggerEvent('close', { reason: 'close' })
      },
      // 遮罩与面板 catchtouchmove 拦截滚动穿透（同 lh-dialog）
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDrawerOptions())
}
