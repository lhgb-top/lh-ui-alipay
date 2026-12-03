/**
 * lh-breadcrumb-item —— 支付宝小程序原生面包屑导航项
 *
 * 【契约】props：label / to + 位置参数 separator / index / is-last /
 * is-hidden / ellipsis-before；事件 click / expand。结构对齐
 * share styles/breadcrumb：省略号按钮（折叠时渲染于隐藏项前）+ 链接
 * （to 且非末项）或文本（末项）+ 分隔符。类名走 share core 纯函数
 * （logic 层包装，getBreadcrumbItemClassNames 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-breadcrumb-item（2026-11-14），差异：
 * - wxapp 的位置参数（index / isLast / isHidden / ellipsisBefore /
 *   separator）由容器 lh-breadcrumb 经 parent relations 下发
 *   （applyBreadcrumbPosition）；支付宝端容器为 items 数据驱动单组件
 *   （无 relations 注册面），本组件改为**独立声明式 props**。
 * - 链接跳转：wxapp 直接 wx.navigateTo；本端发 click { to, index } 交
 *   使用方（与容器 lh-breadcrumb 的 item-click 事件驱动口径一致，不耦合
 *   导航 API），to 非空时组件内补发 my.navigateTo（typeof 守卫）。
 * - 省略号点按不再反向调用容器 expand：发 expand 事件交使用方
 *   （容器组合场景由使用方回写容器展开态）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getBreadcrumbItemAriaFields,
  getBreadcrumbItemClasses,
  isBreadcrumbLink,
  LH_BREADCRUMB_ITEM_DEFAULTS,
} from './logic'
import type { LhBreadcrumbItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhBreadcrumbItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

/**
 * 支付宝全局 my API 子集（navigateTo）。模块作用域内窄化声明遮蔽全局；
 * vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { navigateTo(options: { url: string }): void } | undefined

export function createLhBreadcrumbItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      label: { type: String, value: LH_BREADCRUMB_ITEM_DEFAULTS.label },
      to: { type: String, value: LH_BREADCRUMB_ITEM_DEFAULTS.to },
      separator: { type: String, value: LH_BREADCRUMB_ITEM_DEFAULTS.separator },
      index: { type: Number, value: LH_BREADCRUMB_ITEM_DEFAULTS.index },
      'is-last': { type: Boolean, value: LH_BREADCRUMB_ITEM_DEFAULTS.isLast },
      'is-hidden': { type: Boolean, value: LH_BREADCRUMB_ITEM_DEFAULTS.isHidden },
      'ellipsis-before': { type: Boolean, value: LH_BREADCRUMB_ITEM_DEFAULTS.ellipsisBefore },
    },

    data: {
      classes: [] as string[],
      isLink: false,
      // kebab 属性 axml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      isLast: true,
      isHidden: false,
      ellipsisBefore: false,
      // 无障碍（getBreadcrumbItemAriaFields 真源）
      ariaCurrent: '',
    },

    observers: {
      'label, to, separator, index, is-last, is-hidden, ellipsis-before': function (
        this: LhBreadcrumbItemInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhBreadcrumbItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhBreadcrumbItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps
        this.setData({
          classes: getBreadcrumbItemClasses(props),
          isLink: isBreadcrumbLink(props),
          isLast: props.isLast,
          isHidden: props.isHidden,
          ellipsisBefore: props.ellipsisBefore,
          ariaCurrent: getBreadcrumbItemAriaFields(props).current,
        })
      },
      /** 点击链接：发 click 交使用方；to 非空时组件内补发导航（同 wxapp 直接跳转口径） */
      onLinkTap(this: LhBreadcrumbItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhBreadcrumbItemProps
        this.triggerEvent('click', { to: props.to, index: props.index })
        if (props.to && typeof my !== 'undefined' && typeof my.navigateTo === 'function') {
          my.navigateTo({ url: props.to })
        }
      },
      /** 点击省略号按钮：发 expand 交使用方（容器展开态由使用方回写） */
      onEllipsisTap(this: LhBreadcrumbItemInstance) {
        this.triggerEvent('expand', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBreadcrumbItemOptions())
}
