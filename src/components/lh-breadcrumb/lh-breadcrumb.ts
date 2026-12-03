/**
 * lh-breadcrumb —— 支付宝小程序原生 Breadcrumb 组件
 *
 * 【契约】props 与各端对齐：items / separator / maxItems；事件 item-click。
 * 折叠规则（首项 + 省略号 + 末尾 maxItems-1 项）与项类名全部走 share core
 * 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 项数据走 items prop（数据驱动数组），替代插槽子组件（无 provide/inject，
 *   同 lh-dropdown 先例）；分隔符与省略号位置在 observer 预计算后 setData。
 * - 链接跳转事件驱动：点击带 to 的非末项发 item-click { index, item, to }，
 *   使用方自行执行 my.navigateTo（不耦合导航 API）。
 * - 省略号点按后展开全部（内部状态 expanded，同 uniapp 的 expand 语义）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_BREADCRUMB_DEFAULTS,
  buildBreadcrumbItems,
  shouldHandleItemClick,
} from './logic'
import type { LhBreadcrumbItem, LhBreadcrumbProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhBreadcrumbInstance extends AlipayComponentInstance {
  buildViewState(props: LhBreadcrumbProps): Record<string, unknown>
}

export function createLhBreadcrumbOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_BREADCRUMB_DEFAULTS.items },
      separator: { type: String, value: LH_BREADCRUMB_DEFAULTS.separator },
      'max-items': { type: Number, value: LH_BREADCRUMB_DEFAULTS.maxItems },
    },

    data: {
      expanded: false,
      crumbItems: [] as Array<{
        key: string
        label: string
        to: string
        isLink: boolean
        isLast: boolean
        hidden: boolean
        showEllipsisBefore: boolean
        classes: string
        separator: string
        ariaCurrent: string
      }>,
    },

    observers: {
      'items, separator, max-items': function (this: LhBreadcrumbInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhBreadcrumbProps))
      },
    },

    lifetimes: {
      attached(this: LhBreadcrumbInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhBreadcrumbProps))
      },
    },

    methods: {
      buildViewState(this: LhBreadcrumbInstance, props: LhBreadcrumbProps) {
        return {
          crumbItems: buildBreadcrumbItems(props, this.data.expanded as boolean),
        }
      },
      onItemClick(this: LhBreadcrumbInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbProps
        const index = Number(e.currentTarget?.dataset?.index)
        const item: LhBreadcrumbItem | undefined = props.items[index]
        if (!item) return
        const view = (this.data.crumbItems as Array<{ isLink: boolean; to: string }>)[index]
        if (!view || !shouldHandleItemClick(view)) return
        this.triggerEvent('item-click', { index, item, to: item.to })
      },
      onExpand(this: LhBreadcrumbInstance) {
        if (this.data.expanded) return
        this.setData({ expanded: true })
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhBreadcrumbProps),
        )
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBreadcrumbOptions())
}
