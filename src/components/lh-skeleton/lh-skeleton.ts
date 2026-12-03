/**
 * lh-skeleton —— 支付宝小程序原生 Skeleton 组件
 *
 * 结构对齐 share styles/skeleton：loading 时渲染头像占位（avatar）+
 * 文本行内容区（__content，行宽内联），否则渲染默认插槽真实内容。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getSkeletonAvatarClasses,
  getSkeletonClasses,
  getSkeletonRowClasses,
  getSkeletonWidths,
  LH_SKELETON_DEFAULTS,
} from './logic'
import type { LhSkeletonProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSkeletonInstance extends AlipayComponentInstance {
  buildViewState(props: LhSkeletonProps): Record<string, unknown>
}

export function createLhSkeletonOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      loading: { type: Boolean, value: LH_SKELETON_DEFAULTS.loading },
      rows: { type: Number, value: LH_SKELETON_DEFAULTS.rows },
      avatar: { type: Boolean, value: LH_SKELETON_DEFAULTS.avatar },
      animated: { type: Boolean, value: LH_SKELETON_DEFAULTS.animated },
    },

    data: {
      classes: [] as string[],
      rowClasses: [] as string[],
      avatarClasses: [] as string[],
      widths: [] as string[],
    },

    observers: {
      'loading, rows, avatar, animated': function (this: LhSkeletonInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSkeletonProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhSkeletonInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSkeletonProps),
        )
      },
    },

    methods: {
      buildViewState(props: LhSkeletonProps) {
        return {
          classes: getSkeletonClasses(props),
          rowClasses: getSkeletonRowClasses(props),
          avatarClasses: getSkeletonAvatarClasses(props),
          widths: getSkeletonWidths(props.rows),
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSkeletonOptions())
}
