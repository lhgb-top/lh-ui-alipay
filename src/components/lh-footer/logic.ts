/**
 * lh-footer 组件逻辑胶水（纯容器，样式复用 lh-layout 净化产物）
 */
import { LH_LAYOUT_SECTION_CLASSES } from '../lh-layout/logic'
import type { LhLayoutSectionProps } from '../lh-layout/types'

export type { LhLayoutSectionProps }

/** footer 组件的属性 */
export type LhFooterProps = LhLayoutSectionProps

/** 默认值（纯容器无行为字段） */
export const LH_FOOTER_DEFAULTS: LhFooterProps = {}

/** 计算 class 列表 */
export function getFooterClasses(props: LhFooterProps): string[] {
  return [LH_LAYOUT_SECTION_CLASSES.footer, props.extraClass].filter(Boolean) as string[]
}
