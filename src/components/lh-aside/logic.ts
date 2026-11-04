/**
 * lh-aside 组件逻辑胶水（纯容器，样式复用 lh-layout 净化产物）
 */
import { getAsideWidthStyle, LH_LAYOUT_SECTION_CLASSES } from '../lh-layout/logic'
import type { LhLayoutAsideProps } from '../lh-layout/types'

export type { LhLayoutAsideProps }

/** aside 组件的属性 */
export type LhAsideProps = LhLayoutAsideProps

/** 默认值与 plus 的 withDefaults 一致（width 注解为非可选具体类型，供 ?? 链收敛 undefined） */
export const LH_ASIDE_DEFAULTS: { width: number | string } = {
  width: 300,
}

/** 计算 class 列表 */
export function getAsideClasses(props: LhAsideProps): string[] {
  return [LH_LAYOUT_SECTION_CLASSES.aside, props.extraClass].filter(Boolean) as string[]
}

/** 宽度内联样式 */
export function getAsideStyleText(props: LhAsideProps): string {
  return getAsideWidthStyle(props.width ?? LH_ASIDE_DEFAULTS.width)
}
