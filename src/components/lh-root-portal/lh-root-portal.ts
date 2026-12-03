/**
 * lh-root-portal —— 支付宝小程序原弹层承载（fixed 层级脱离页面滚动上下文）
 *
 * 【契约】props：z-index（不传由 overlay 模块自 2000 递增分配）；纯承载
 * 组件（无事件）。用法：弹层组件模板内
 * `<lh-root-portal><view style="pointer-events: auto;">…</view></lh-root-portal>`。
 *
 * 【平台差异登记】移植自 wxapp lh-root-portal（2026-11-14），差异：
 * - 支付宝小程序**无原生 root-portal 标签**（wxapp 基础库 ≥ 2.25.2 走原生
 *   `<root-portal>` 脱离页面树）：本端恒为**页内 fixed view 兜底形态**，
 *   不脱离页面节点树，层级靠 z-index 模块分配；被父级 overflow 截断的
 *   场景端上无解，使用方需保证祖先链无 overflow 裁剪（登记降级）。
 * - wxapp 的容器样式由 COMPONENT_WXSS_PATCHES 注入 .lh-root-portal 类；
 *   本仓按 AGENTS「AXML 类名纪律」（share 无 root-portal 样式源，结构性
 *   元素用内联 style、不自造 class）改为 logic 层产出的内联 style 全量
 *   承载，无 acss 产物（build-styles 对无 share 源组件自然跳过）。
 * - 容器固定 `pointer-events: none` 让点击穿透到页面；各弹层在自身节点
 *   恢复 `pointer-events: auto`（与 wxapp / uniapp 口径一致）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getPortalStyle, LH_ROOT_PORTAL_DEFAULTS } from './logic'
import { nextLhZIndex } from '../../utils/overlay'

export function createLhRootPortalOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      /** 层级（0 / 未传由 overlay 模块递增分配） */
      'z-index': { type: Number, value: LH_ROOT_PORTAL_DEFAULTS.zIndex },
    },

    data: {
      portalStyle: '',
      actualZIndex: 0,
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const declared = Number(this.properties['z-index'])
        const zIndex = declared > 0 ? declared : nextLhZIndex()
        this.setData({
          portalStyle: getPortalStyle(zIndex),
          actualZIndex: zIndex,
        })
      },
    },

    methods: {},
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRootPortalOptions())
}
