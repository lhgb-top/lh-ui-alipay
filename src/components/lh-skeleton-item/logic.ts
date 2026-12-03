/**
 * lh-skeleton-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 SkeletonItem props 对齐：variant / animated。
 * share 的 getSkeletonItemClassNames 是真源。样式复用 share styles/skeleton
 * （本组件 acss 由 build-styles.mjs 按 skeleton 别名生成，与 lh-skeleton 同源）。
 */
import { getSkeletonItemClassNames } from '@lh-ui/share/lib/core/skeleton/logic'
import type { LhSkeletonVariant } from '@lh-ui/share/lib/core/skeleton/types'

/** skeleton-item 组件的属性 */
export interface LhSkeletonItemProps {
  /** 占位块形状（text / rect / circle） */
  variant: LhSkeletonVariant
  /** 是否开启动画（shimmer） */
  animated: boolean
}

/** 默认值与 plus / wxapp 的默认值一致 */
export const LH_SKELETON_ITEM_DEFAULTS: LhSkeletonItemProps = {
  variant: 'text',
  animated: true,
}

/** 计算 class 列表（share getSkeletonItemClassNames 真源） */
export function getSkeletonItemClasses(props: LhSkeletonItemProps): string[] {
  return getSkeletonItemClassNames(props.variant, props.animated)
}
