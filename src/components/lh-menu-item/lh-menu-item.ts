/**
 * lh-menu-item —— 支付宝小程序原生导航菜单项
 *
 * 【契约】props：index / disabled + 活跃态 active；事件 click { index }。
 * 类名走 share core 纯函数（logic 层包装，getMenuItemClassNames 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-menu-item（2026-11-14），差异：
 * - wxapp 的活跃态由容器 lh-menu 经 parent relations 广播上下文
 *   （applyMenuContext，active = index === context.activeKey）；支付宝端
 *   容器为 items 数据驱动单组件（无 relations 注册面），本组件改为
 *   **独立声明式组件**：active 由使用方直接下发（index === 容器 active）。
 * - 点击不再经 relations 上抛 { index, indexPath } 给容器：直接发
 *   click { index }，由使用方回写容器 active；indexPath 祖先链
 *   （沿父 relations 收集 sub-menu 的 index）端上无法收集，不交付。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getMenuItemAriaFields, getMenuItemClasses, LH_MENU_ITEM_DEFAULTS } from './logic'
import type { LhMenuItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhMenuItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhMenuItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      index: { type: String, value: LH_MENU_ITEM_DEFAULTS.index },
      disabled: { type: Boolean, value: LH_MENU_ITEM_DEFAULTS.disabled },
      active: { type: Boolean, value: LH_MENU_ITEM_DEFAULTS.active },
    },

    data: {
      classes: [] as string[],
      // 无障碍（getMenuItemAriaFields 真源）
      ariaRole: 'menuitem',
      ariaDisabled: false,
    },

    observers: {
      'index, disabled, active': function (this: LhMenuItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhMenuItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhMenuItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuItemProps
        const aria = getMenuItemAriaFields(props)
        this.setData({
          classes: getMenuItemClasses(props),
          ariaRole: aria.role,
          ariaDisabled: aria.disabled,
        })
      },
      onItemClick(this: LhMenuItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuItemProps
        if (props.disabled || !props.index) return
        this.triggerEvent('click', { index: props.index })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMenuItemOptions())
}
