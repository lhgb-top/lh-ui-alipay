/**
 * lh-skeleton-item —— 支付宝小程序原生骨架占位块
 *
 * 【契约】props 与各端对齐：variant / animated；纯展示组件（无事件）。
 * 单视图节点（text / rect / circle 变体），供按需拼装骨架场景独立使用；
 * lh-skeleton 容器内部直接以同类名渲染行与头像（见 lh-skeleton 端内差异
 * 登记）。类名走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】移植自 wxapp lh-skeleton-item（2026-11-14），无端差异面；
 * 样式复用 share styles/skeleton（本组件 acss 由 build-styles.mjs 按
 * skeleton 别名生成，与 lh-skeleton 同源，见 build-styles SCSS_NAME_ALIASES）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getSkeletonItemClasses, LH_SKELETON_ITEM_DEFAULTS } from './logic'
import type { LhSkeletonItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSkeletonItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhSkeletonItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      variant: { type: String, value: LH_SKELETON_ITEM_DEFAULTS.variant },
      animated: { type: Boolean, value: LH_SKELETON_ITEM_DEFAULTS.animated },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'variant, animated': function (this: LhSkeletonItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhSkeletonItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhSkeletonItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSkeletonItemProps
        this.setData({ classes: getSkeletonItemClasses(props) })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSkeletonItemOptions())
}
