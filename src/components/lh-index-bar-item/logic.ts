/**
 * lh-index-bar-item 组件逻辑胶水（禁用修饰类名派生）
 */
export type { LhIndexBarItemProps } from './types'

/** 条目类名（禁用加修饰） */
export function buildItemClasses(disabled: boolean): string[] {
  return ['lh-index-bar__item', ...(disabled ? ['lh-index-bar__item--disabled'] : [])]
}
