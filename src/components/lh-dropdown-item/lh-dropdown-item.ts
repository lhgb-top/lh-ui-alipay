/**
 * lh-dropdown-item —— 支付宝小程序原下拉菜单项
 *
 * 【契约】props：command / disabled / divided；事件 click { command }。
 * 类名（--disabled / --divided）走 share core 纯函数（logic 层包装，
 * getDropdownItemClass 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-dropdown-item（2026-11-14），差异：
 * wxapp 的点击经 parent relations 上抛 command 给 lh-dropdown 容器
 * （hideOnClick 时由容器自动关闭）；支付宝端容器为 items 数据驱动
 * 单组件（无 relations 注册面），本组件为**独立声明式组件**：点击只发
 * click { command }，由使用方自行联动容器（或直接用容器的 items prop
 * 数据驱动形态，本组件服务自由拼装场景）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getDropdownItemAriaFields, getDropdownItemClasses, LH_DROPDOWN_ITEM_DEFAULTS } from './logic'
import type { LhDropdownItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhDropdownItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhDropdownItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // 混合类型（string | number | undefined）用 type: null（同 lh-dropdown 的 z-index 先例）
      command: { type: null, value: LH_DROPDOWN_ITEM_DEFAULTS.command },
      disabled: { type: Boolean, value: LH_DROPDOWN_ITEM_DEFAULTS.disabled },
      divided: { type: Boolean, value: LH_DROPDOWN_ITEM_DEFAULTS.divided },
    },

    data: {
      classes: [] as string[],
      // 无障碍（getDropdownItemAriaFields 真源）
      ariaRole: 'menuitem',
      ariaDisabled: false,
    },

    observers: {
      'command, disabled, divided': function (this: LhDropdownItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhDropdownItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhDropdownItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownItemProps
        const aria = getDropdownItemAriaFields(props)
        this.setData({
          classes: getDropdownItemClasses(props),
          ariaRole: aria.role,
          ariaDisabled: aria.disabled,
        })
      },
      onItemClick(this: LhDropdownItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownItemProps
        if (props.disabled) return
        this.triggerEvent('click', { command: props.command })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDropdownItemOptions())
}
