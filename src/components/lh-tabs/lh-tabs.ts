/**
 * lh-tabs —— 支付宝小程序原生 Tabs 组件
 *
 * 【契约】props 与各端对齐：modelValue / type / closable / addable /
 * tabPosition；事件 input / tab-change / tab-remove / tab-add。
 * 激活页解析与页签关闭联动全部走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 页签数据走 items prop（数据驱动数组），替代 plus / uniapp 的 tab-pane 插槽
 *   子组件（原生小程序 relations 联动复杂，同 lh-dropdown 的端上简化先例）；
 *   面板内容由默认插槽承载，使用方按 activeName 条件渲染。
 * - 键盘导航不实现（小程序无键盘事件，uniapp 也仅 H5 启用）。
 * - 关闭/新增按钮为静态文案节点（✕ / +），无-hover 语义。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_TABS_DEFAULTS,
  buildTabsNav,
  getActiveTabName,
  getTabNameAfterRemove,
  getTabsClasses,
  getTabsNavRole,
} from './logic'
import type { LhTabsItem, LhTabsNavItem, LhTabsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTabsInstance extends AlipayComponentInstance {
  buildViewState(props: LhTabsProps): Record<string, unknown>
}

export function createLhTabsOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_TABS_DEFAULTS.modelValue },
      items: { type: Array, value: LH_TABS_DEFAULTS.items },
      type: { type: String, value: LH_TABS_DEFAULTS.type },
      closable: { type: Boolean, value: LH_TABS_DEFAULTS.closable },
      addable: { type: Boolean, value: LH_TABS_DEFAULTS.addable },
      'tab-position': { type: String, value: LH_TABS_DEFAULTS.tabPosition },
    },

    data: {
      classes: [] as string[],
      activeName: null as string | null,
      navItems: [] as LhTabsNavItem[],
      // 无障碍（getTabsNavRole 真源）
      navRole: 'tablist',
    },

    observers: {
      'model-value, items, type, closable, addable, tab-position': function (this: LhTabsInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTabsProps))
      },
    },

    lifetimes: {
      attached(this: LhTabsInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTabsProps))
      },
    },

    methods: {
      buildViewState(props: LhTabsProps) {
        return {
          classes: getTabsClasses(props),
          activeName: getActiveTabName(props),
          navItems: buildTabsNav(props),
          navRole: getTabsNavRole(),
        }
      },
      onTabTap(this: LhTabsInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        const index = Number(e.currentTarget?.dataset?.index)
        const item: LhTabsItem | undefined = props.items[index]
        if (!item || item.disabled) return
        if (item.name === getActiveTabName(props)) return
        this.triggerEvent('input', { value: item.name })
        this.triggerEvent('tab-change', { name: item.name })
      },
      // 关闭按钮 catchTap：拦截冒泡到页签头的激活点击
      onTabCloseTap(this: LhTabsInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTabsProps
        if (!props.closable) return
        const index = Number(e.currentTarget?.dataset?.index)
        const item: LhTabsItem | undefined = props.items[index]
        if (!item || item.disabled) return
        this.triggerEvent('tab-remove', { name: item.name })
        // 被关闭的是激活页签时联动切换到相邻可用页签（share getNameAfterRemove 真源）
        if (item.name === getActiveTabName(props)) {
          const next = getTabNameAfterRemove(props, item.name)
          if (next) {
            this.triggerEvent('input', { value: next })
            this.triggerEvent('tab-change', { name: next })
          }
        }
      },
      onAddTap(this: LhTabsInstance) {
        this.triggerEvent('tab-add', {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabsOptions())
}
