/**
 * lh-col 组件逻辑胶水（引 share core grid 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Col props 对齐：span / offset / push / pull。
 * share 的 getGridColClassNames / getColStyle 是类名与 grid-column 定位真源。
 *
 * 【端内差异】响应式断点（xs~xl）不开放：小程序无 matchMedia，uniapp 端 MP
 * 固定降级 xs——本端直接不暴露断点 props，栅格按固定 24 列使用（见 docs 平台差异）。
 */
import { getColStyle, getGridColClassNames } from '@lh-ui/share/lib/core/grid/logic'
import { styleToString } from '../../utils/props'

/** col 组件的属性 */
export interface LhColProps {
  /** 占据列数（24 栅格制，0 = 不占列仅定位） */
  span: number
  /** 左侧偏移列数 */
  offset: number
  /** 向右平移列数 */
  push: number
  /** 向左平移列数 */
  pull: number
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_COL_DEFAULTS: LhColProps = {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0,
}

/** 计算 class 列表 */
export function getColClasses(props: LhColProps): string[] {
  return getGridColClassNames({ span: props.span, offset: props.offset, push: props.push, pull: props.pull })
}

/** 计算 grid-column 定位的内联样式 */
export function getColStyleText(props: LhColProps): string {
  return styleToString(getColStyle({ span: props.span, offset: props.offset, push: props.push, pull: props.pull }))
}
