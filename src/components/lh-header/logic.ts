/**
 * lh-header 组件逻辑胶水（纯容器，样式复用 lh-layout 净化产物）
 */
import { LH_LAYOUT_SECTION_CLASSES } from '../lh-layout/logic'
import type { LhLayoutSectionProps } from '../lh-layout/types'

export type { LhLayoutSectionProps }

/** header 组件的属性（与 plus / uniapp 的 Section props 对齐） */
export type LhHeaderProps = LhLayoutSectionProps

/** 默认值（纯容器无行为字段，保持 DEFAULTS 形态与其它组件一致） */
export const LH_HEADER_DEFAULTS: LhHeaderProps = {}

/** 计算 class 列表 */
export function getHeaderClasses(props: LhHeaderProps): string[] {
  return [LH_LAYOUT_SECTION_CLASSES.header, props.extraClass].filter(Boolean) as string[]
}
