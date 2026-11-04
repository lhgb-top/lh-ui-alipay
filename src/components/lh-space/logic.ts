/**
 * lh-space 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Space props 对齐：direction / size / wrap /
 * alignment。share 的 getSpaceClassNames / resolveSpaceGaps 是类名与间距真源。
 * gap 统一走内联样式（预设档位输出 spacing token 的 var()，数字输出 px），
 * 与 share 样式源的档位兜底类叠加一致。
 */
import {
  getSpaceClassNames,
  resolveSpaceAlignment,
  resolveSpaceGaps,
} from '@lh-ui/share/lib/core/space/logic'
import type { LhSpaceAlignment, LhSpaceSizeInput } from '@lh-ui/share/lib/core/space/types'

/** space 组件的属性 */
export interface LhSpaceProps {
  /** 排列方向 */
  direction: 'horizontal' | 'vertical'
  /** 间距：预设档位 / 像素数字 / [水平, 垂直] */
  size: LhSpaceSizeInput
  /** 是否允许换行（仅水平方向） */
  wrap: boolean
  /** 对齐方式 */
  alignment: LhSpaceAlignment
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_SPACE_DEFAULTS: LhSpaceProps = {
  direction: 'horizontal',
  size: 'medium',
  wrap: true,
  alignment: 'start',
}

/** 计算 class 列表 */
export function getSpaceClasses(props: LhSpaceProps): string[] {
  return getSpaceClassNames({
    direction: props.direction,
    wrap: props.wrap,
    size: String(props.size),
  })
}

/** 计算容器内联样式（gap 两轴 + align-items） */
export function getSpaceStyleText(props: LhSpaceProps): string {
  const gaps = resolveSpaceGaps(props.size)
  const align = resolveSpaceAlignment(props.alignment)
  const decls = [`column-gap: ${gaps.columnGap}`, `row-gap: ${gaps.rowGap}`]
  if (align && align !== 'start') decls.push(`align-items: ${align}`)
  return decls.map((d) => `${d};`).join(' ')
}
