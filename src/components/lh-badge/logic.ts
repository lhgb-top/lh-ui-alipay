/**
 * lh-badge 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Badge props 对齐：type / value / size / max /
 * is-dot / hidden / show-zero / content。
 * share 的 getBadgeClassNames 是类名计算真源；修饰类挂在包装器上、
 * 角标本体是 .lh-badge__content（见 share styles/badge 的结构）。
 *
 * 【暂缓】offset 角标偏移：与 gutter 同批登记，待跨端偏移语义核对后补。
 */
import { getBadgeClassNames } from '@lh-ui/share/lib/core/badge/logic'
import type { LhBadgeType } from '@lh-ui/share/lib/core/badge/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

/** badge 组件的属性 */
export interface LhBadgeProps {
  /** 语义色 */
  type: LhBadgeType
  /** 角标值（数字超 max 显示 `${max}+`；字符串原样） */
  value: string | number
  /** 尺寸（small / large；空串为默认） */
  size: string
  /** 数字封顶值 */
  max: number
  /** 圆点形态（不展示数值） */
  isDot: boolean
  /** 隐藏角标 */
  hidden: boolean
  /** 数值为 0 时是否展示 */
  showZero: boolean
  /** 自定义文案（优先于 value） */
  content: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_BADGE_DEFAULTS: LhBadgeProps = {
  type: 'danger',
  value: '',
  size: '',
  max: 99,
  isDot: false,
  hidden: false,
  showZero: false,
  content: '',
}

/** 是否为数值 0（走 showZero 门控） */
export function isBadgeZero(value: string | number): boolean {
  return typeof value === 'number' && value === 0
}

/** 是否隐藏（显式 hidden，或数值 0 且未开 showZero 且非圆点） */
export function isBadgeHidden(props: LhBadgeProps): boolean {
  if (props.hidden) return true
  return isBadgeZero(props.value) && !props.showZero && !props.isDot
}

/** 角标展示文案：content > 封顶数字 > 原值 */
export function getBadgeDisplayValue(props: LhBadgeProps): string {
  if (props.content) return props.content
  if (typeof props.value === 'number') {
    return props.max > 0 && props.value > props.max ? `${props.max}+` : String(props.value)
  }
  return props.value
}

/** 计算 class 列表 */
export function getBadgeClasses(props: LhBadgeProps): string[] {
  return getBadgeClassNames({
    type: props.type,
    size: props.size as LhComponentSize,
    isHidden: isBadgeHidden(props),
    isDot: props.isDot,
    isZero: isBadgeZero(props.value),
  })
}
