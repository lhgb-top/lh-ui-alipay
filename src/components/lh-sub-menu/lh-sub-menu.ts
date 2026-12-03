/**
 * lh-sub-menu —— 支付宝小程序原生导航子菜单
 *
 * 【契约】props：index / title / disabled + 活跃态 active / 展开态
 * expanded；事件 toggle { index, opened }。结构对齐 share styles/menu：
 * 标题（__title + __arrow）+ 内联面板（__inline > __inline-content）。
 * 类名走 share core 纯函数（logic 层包装，getSubMenuClassNames 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-sub-menu（2026-11-14），差异：
 * - wxapp 的上下文（mode / collapse / openeds / activeKey）由容器
 *   lh-menu 经 parent relations 广播（applyMenuContext），纵向内联 /
 *   横向折叠飞出两形态；支付宝端容器为 items 数据驱动单组件（无
 *   relations 注册面），本组件只交付**纵向内联形态**：expanded /
 *   active 由使用方直接下发，点标题发 toggle 交使用方回写。
 * - 飞出面板（横向 / 折叠态，root-portal + popper 定位）不交付：该
 *   场景由容器 lh-menu 的数据驱动 popper 面板承担（buildMenuBarRows
 *   链路），本组件缺省纵向内联形态。
 * - 嵌套 sub-menu（sub-menu 内再套 sub-menu）不接入（wxapp 同款暂缓）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getSubMenuAriaFields, getSubMenuClasses, LH_SUB_MENU_DEFAULTS } from './logic'
import type { LhSubMenuProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSubMenuInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhSubMenuOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      index: { type: String, value: LH_SUB_MENU_DEFAULTS.index },
      title: { type: String, value: LH_SUB_MENU_DEFAULTS.title },
      disabled: { type: Boolean, value: LH_SUB_MENU_DEFAULTS.disabled },
      active: { type: Boolean, value: LH_SUB_MENU_DEFAULTS.active },
      expanded: { type: Boolean, value: LH_SUB_MENU_DEFAULTS.expanded },
    },

    data: {
      classes: [] as string[],
      // kebab 无（全单词键）；镜像 expanded 便于模板显隐绑定
      expanded: false,
      // 无障碍（getSubMenuAriaFields 真源）
      ariaRole: 'menuitem',
      ariaExpanded: false,
      ariaDisabled: false,
    },

    observers: {
      'index, title, disabled, active, expanded': function (this: LhSubMenuInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSubMenuInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhSubMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSubMenuProps
        const aria = getSubMenuAriaFields(props)
        this.setData({
          classes: getSubMenuClasses(props),
          expanded: props.expanded,
          ariaRole: aria.role,
          ariaExpanded: aria.expanded,
          ariaDisabled: aria.disabled,
        })
      },
      onTitleTap(this: LhSubMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSubMenuProps
        if (props.disabled || !props.index) return
        // 展开态由使用方回写（受控语义，同容器 open-keys 受控口径）
        this.triggerEvent('toggle', { index: props.index, opened: !props.expanded })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSubMenuOptions())
}
