/**
 * lh-main 组件逻辑胶水（纯容器，样式复用 lh-layout 净化产物）
 */
import { LH_LAYOUT_SECTION_CLASSES } from '../lh-layout/logic'
import type { LhLayoutSectionProps } from '../lh-layout/types'

export type { LhLayoutSectionProps }

/** main 组件的属性 */
export type LhMainProps = LhLayoutSectionProps

/** 默认值（纯容器无行为字段） */
export const LH_MAIN_DEFAULTS: LhMainProps = {}

/** 计算 class 列表 */
export function getMainClasses(props: LhMainProps): string[] {
  return [LH_LAYOUT_SECTION_CLASSES.main, props.extraClass].filter(Boolean) as string[]
}
