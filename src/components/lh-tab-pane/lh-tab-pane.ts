/**
 * lh-tab-pane —— 支付宝小程序原生标签页面板
 *
 * 【契约】props：name / label / disabled + 活跃态 active；纯内容面板
 * （常驻渲染，hidden 属性显隐），默认插槽承载面板内容。
 *
 * 【平台差异登记】移植自 wxapp lh-tab-pane（2026-11-14），差异：
 * - wxapp 的 name / label / disabled 经 parent relations 注册到 lh-tabs
 *   容器（collectTabRecords），活跃态由容器 applyTabActive 下发；支付宝端
 *   容器 lh-tabs 为 items 数据驱动单组件（无 relations 注册面），本组件
 *   改为**独立声明式组件**：active 由使用方直接下发（与容器组合使用时
 *   按容器 activeName 判断），label 不再向容器上报（容器头部文案走
 *   items prop）。
 * - 常驻渲染 + hidden 显隐形态与 wxapp 一致（保留面板内部状态）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { LH_TAB_PANE_DEFAULTS, getTabPaneAriaFields } from './logic'

export function createLhTabPaneOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      name: { type: String, value: LH_TAB_PANE_DEFAULTS.name },
      label: { type: String, value: LH_TAB_PANE_DEFAULTS.label },
      disabled: { type: Boolean, value: LH_TAB_PANE_DEFAULTS.disabled },
      active: { type: Boolean, value: LH_TAB_PANE_DEFAULTS.active },
    },

    data: {
      // kebab 无（全单词键）；镜像 active 便于模板显隐绑定
      active: false,
      // 无障碍（getTabPaneAriaFields 真源）
      ariaRole: 'tabpanel',
    },

    observers: {
      active: function (this: AlipayComponentInstance) {
        this.setData({ active: Boolean(this.properties.active) })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        this.setData({
          active: Boolean(this.properties.active),
          ariaRole: getTabPaneAriaFields().role,
        })
      },
    },

    methods: {},
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabPaneOptions())
}
