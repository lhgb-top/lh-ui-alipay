/**
 * lh-collapse-item —— 支付宝小程序原生折叠面板项
 *
 * 【契约】props：title / disabled / name + 展开态 expanded / 序号 index；
 * 事件 toggle { key }。结构对齐 share styles/collapse：头部（标题插槽
 * 回退 title prop + 箭头）+ 内容区（a:if 直接开合，高度过渡由容器
 * lh-collapse 的 grid-template-rows 方案承担）。类名走 share core 纯函数
 * （logic 层包装，getCollapseItemClassNames 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-collapse-item（2026-11-14），差异：
 * - wxapp 的展开态由容器 lh-collapse 经 parent relations 下发
 *   （applyCollapseContext：activeKeys + accordion），点击沿 relations
 *   上抛 key 由容器统一切换；支付宝端容器为 items 数据驱动单组件
 *   （无 relations 注册面），本组件改为**独立声明式组件**：expanded
 *   由使用方直接下发，点头部发 toggle { key } 交使用方回写。
 * - 有效键回退：name 未传时回退 index prop（wxapp 回退 relations 序号，
 *   语义一致，来源不同）。
 * - 高度过渡不接入（a:if 直接开合，箭头旋转类仍落地；同 wxapp 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getCollapseItemAriaFields,
  getCollapseItemClasses,
  getCollapseItemKey,
  LH_COLLAPSE_ITEM_DEFAULTS,
} from './logic'
import type { LhCollapseItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhCollapseItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhCollapseItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_COLLAPSE_ITEM_DEFAULTS.title },
      disabled: { type: Boolean, value: LH_COLLAPSE_ITEM_DEFAULTS.disabled },
      // 混合类型（string | number | undefined）用 type: null（同 lh-dropdown 的 z-index 先例）
      name: { type: null, value: LH_COLLAPSE_ITEM_DEFAULTS.name },
      expanded: { type: Boolean, value: LH_COLLAPSE_ITEM_DEFAULTS.expanded },
      index: { type: Number, value: LH_COLLAPSE_ITEM_DEFAULTS.index },
    },

    data: {
      classes: ['lh-collapse__item'] as string[],
      // kebab 无（全单词键）；镜像 expanded 便于模板显隐绑定
      expanded: false,
      // 无障碍（getCollapseItemAriaFields 端侧轻量纯函数）
      ariaRole: 'button',
      ariaExpanded: false,
      ariaDisabled: false,
    },

    observers: {
      'title, disabled, name, expanded, index': function (this: LhCollapseItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhCollapseItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhCollapseItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseItemProps
        const aria = getCollapseItemAriaFields(props)
        this.setData({
          classes: getCollapseItemClasses(props.expanded, props.disabled),
          expanded: props.expanded,
          ariaRole: aria.role,
          ariaExpanded: aria.expanded,
          ariaDisabled: aria.disabled,
        })
      },
      onToggle(this: LhCollapseItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseItemProps
        if (props.disabled) return
        const key = getCollapseItemKey(props.name, props.index)
        this.triggerEvent('toggle', { key })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCollapseItemOptions())
}
