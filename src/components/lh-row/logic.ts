/**
 * lh-row 组件逻辑胶水（引 share core grid 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Row props 对齐：justify / align / wrap。
 * share 的 getGridRowClassNames 是类名计算真源（justify 与 align 各自映射
 * 独立类名，未知值不产出脏类）。
 *
 * 【暂缓】gutter 列间距：uniapp 端经 provide/inject 下发，小程序无该机制，
 * 待跨组件通信方案确定后补（负外边距 + col 内边距的联动需要 col 感知 gutter）。
 */
import { getGridRowClassNames } from '@lh-ui/share/lib/core/grid/logic'

/** row 组件的属性 */
export interface LhRowProps {
  /** 主轴上排列 */
  justify: string
  /** 交叉轴上对齐（center 是 middle 的兼容别名，core 真源处理） */
  align: string
  /** 是否换行 */
  wrap: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_ROW_DEFAULTS: LhRowProps = {
  justify: 'start',
  align: 'top',
  wrap: true,
}

/** 计算 class 列表 */
export function getRowClasses(props: LhRowProps): string[] {
  return getGridRowClassNames({
    justify: props.justify,
    align: props.align,
    wrap: props.wrap,
  })
}
