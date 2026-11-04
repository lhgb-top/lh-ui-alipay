/**
 * lh-empty 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Empty props 对齐：description / image。
 * share 的 getEmptyClassNames 是类名计算真源。
 *
 * 【端内差异】默认插画：share 样式源的 __ink-* 类是 svg 专属属性（fill/stroke），
 * 小程序不支持 <svg>——默认插画降级为 iconfont 大图标（lh-iconfont--image），
 * 自定义插画走 image prop（<image class="lh-img">）或默认插槽。
 */
import { getEmptyClassNames } from '@lh-ui/share/lib/core/empty/logic'

/** empty 组件的属性 */
export interface LhEmptyProps {
  /** 空状态描述文案 */
  description: string
  /** 自定义图片 URL（替代默认图标插画） */
  image: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_EMPTY_DEFAULTS: LhEmptyProps = {
  description: '',
  image: '',
}

/** 计算 class 列表（自定义图片分支挂 --custom-image） */
export function getEmptyClasses(props: LhEmptyProps): string[] {
  return getEmptyClassNames({ hasImage: Boolean(props.image) })
}
