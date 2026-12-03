/**
 * lh-skeleton 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp / wxapp 的 Skeleton props 对齐：loading / rows /
 * avatar / animated。share 的 getSkeletonClassNames / getSkeletonItemClassNames /
 * getSkeletonRowWidths 是真源。
 *
 * 【端内差异】uniapp 的骨架项是独立 lh-skeleton-item 子组件（组件嵌套），
 * 本端为减少自定义组件嵌套层级（支付宝组件 json 固定无 usingComponents，
 * 也不引入子组件依赖），骨架项直接以 item 修饰类 + 内联宽度渲染在容器模板内。
 * uniapp 的 #item 具名插槽（每行定制）在本端不支持（小程序无法按序号
 * 动态分发插槽），固定渲染文本行序列。
 */
import {
  getSkeletonClassNames,
  getSkeletonItemClassNames,
  getSkeletonRowWidths,
} from '@lh-ui/share/lib/core/skeleton/logic'
import type { LhSkeletonVariant } from '@lh-ui/share/lib/core/skeleton/types'

/** skeleton 组件的属性 */
export interface LhSkeletonProps {
  /** 是否展示骨架（false 时渲染默认插槽真实内容） */
  loading: boolean
  /** 文本行数（末行自动缩短为 60%） */
  rows: number
  /** 是否展示头像占位（圆形） */
  avatar: boolean
  /** 是否开启动画（shimmer） */
  animated: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SKELETON_DEFAULTS: LhSkeletonProps = {
  loading: true,
  rows: 3,
  avatar: false,
  animated: true,
}

/** 容器 class 列表 */
export function getSkeletonClasses(props: LhSkeletonProps): string[] {
  return getSkeletonClassNames({ animated: props.animated, avatar: props.avatar })
}

/** 文本行 class 列表（text 变体 + animated 修饰） */
export function getSkeletonRowClasses(props: LhSkeletonProps): string[] {
  return getSkeletonItemClassNames('text', props.animated)
}

/** 头像 class 列表（circle 变体 + __avatar 元素类） */
export function getSkeletonAvatarClasses(props: LhSkeletonProps): string[] {
  return [...getSkeletonItemClassNames('circle', props.animated), 'lh-skeleton__avatar']
}

/** 文本行宽度序列（末行缩短，share 真源） */
export function getSkeletonWidths(rows: number): string[] {
  return getSkeletonRowWidths(rows)
}

/** 供骨架项变体复用的类型 */
export type { LhSkeletonVariant }
