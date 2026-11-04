/**
 * lh-divider 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Divider props 对齐：direction / dashed /
 * label-position / border-style。share 的 getDividerClassNames 是类名计算真源。
 *
 * 【端内差异】vue3 / uniapp 用默认插槽承载文案；小程序无法探测插槽是否有内容
 * （hasContent 决定 --with-text 类与 label 节点渲染），端内等价 prop 为 `text`，
 * 插槽内容会拼接展示在文案之后。
 */
import { getDividerClassNames } from '@lh-ui/share/lib/core/divider/logic'
import type { LhDividerLabelPosition } from '@lh-ui/share/lib/core/divider/types'

/** divider 组件的属性 */
export interface LhDividerProps {
  /** 分割线方向 */
  direction: 'horizontal' | 'vertical'
  /** 是否虚线 */
  dashed: boolean
  /** 带文案时的对齐位置 */
  labelPosition: LhDividerLabelPosition
  /** 边框样式（dashed / dotted），显式指定时优先于 dashed */
  borderStyle: string
  /** 文案（vue3 / uniapp 端为默认插槽，见文件头端内差异） */
  text: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_DIVIDER_DEFAULTS: LhDividerProps = {
  direction: 'horizontal',
  dashed: false,
  labelPosition: 'center',
  borderStyle: '',
  text: '',
}

/** 计算 class 列表（hasContent 以 text prop 为准） */
export function getDividerClasses(props: LhDividerProps): string[] {
  return getDividerClassNames({
    direction: props.direction,
    dashed: props.dashed,
    hasContent: Boolean(props.text),
    labelPosition: props.labelPosition,
    borderStyle: props.borderStyle || undefined,
  })
}
