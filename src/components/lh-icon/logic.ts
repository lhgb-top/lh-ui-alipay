/**
 * lh-icon 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / react / uniapp 的 Icon props 对齐：name / size / color。
 * 小程序不支持 <svg>，图标走 iconfont 字体（build-iconfont.mjs 生成的
 * src/icon/iconfont.acss）：模板渲染 <text class="lh-iconfont lh-iconfont--<name>">。
 * share 的 getIconSize 是尺寸计算真源（数值带单位；纯数字补 px）。
 */
import { getIconSize } from '@lh-ui/share/lib/core/icon/logic'

export interface LhIconProps {
  name: string
  size: string | number | undefined
  color: string | undefined
}

export const LH_ICON_DEFAULTS: LhIconProps = {
  name: '',
  size: undefined,
  color: undefined,
}

/**
 * 计算图标内联样式（宽高 + 颜色）
 * color 用 style 替代 currentColor（ACSS 无 currentColor 继承语义）
 */
export function getIconStyle(props: LhIconProps): Record<string, string> {
  const style: Record<string, string> = {}
  if (props.size !== undefined && props.size !== '') {
    const size = getIconSize(props.size)
    style.fontSize = `${size}px`
  }
  if (props.color) {
    style.color = props.color
  }
  return style
}

/** 图标 class 列表（iconfont 字体类） */
export function getIconClasses(props: LhIconProps): string[] {
  return [`lh-iconfont--${props.name}`]
}
