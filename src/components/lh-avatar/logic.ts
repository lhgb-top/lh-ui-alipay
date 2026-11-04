/**
 * lh-avatar 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Avatar props 对齐：src / alt / icon / text /
 * shape / size / fit；事件 error。
 * share 的 getAvatarClassNames / getAvatarText / isImageSource 是真源。
 *
 * 【端内差异】图片走 <image mode>（见 FIT_TO_MODE 映射，scale-down 无等价取
 * aspectFit，偏离已登记）；size 空串走全局配置兜底（与 button 同款）。
 */
import { getAvatarClassNames, getAvatarText, isImageSource } from '@lh-ui/share/lib/core/avatar/logic'
import type { LhAvatarShape } from '@lh-ui/share/lib/core/avatar/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { getLhConfig } from '../../config-provider/config'

/** CSS object-fit → 小程序 <image> mode 映射（uniapp 同款，scale-down 偏离登记） */
export const AVATAR_FIT_TO_MODE: Record<string, string> = {
  fill: 'scaleToFill',
  contain: 'aspectFit',
  cover: 'aspectFill',
  none: 'center',
  'scale-down': 'aspectFit',
}

/** avatar 组件的属性 */
export interface LhAvatarProps {
  /** 图片地址；为空时依次回退到图标、文字 */
  src: string
  /** 图片加载失败的替代文本，同时作为无障碍名称 */
  alt: string
  /** 图标名（src 为空或加载失败时展示） */
  icon: string
  /** 文字头像内容（src 与 icon 都缺省时取首字展示） */
  text: string
  /** 头像形状 */
  shape: LhAvatarShape
  /** 头像大小（空串走全局配置兜底） */
  size: string
  /** 图片裁剪模式（映射 <image> mode） */
  fit: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_AVATAR_DEFAULTS: LhAvatarProps = {
  src: '',
  alt: '',
  icon: '',
  text: '',
  shape: 'circle',
  size: '',
  fit: 'cover',
}

/** 计算 class 列表（size 优先级：props > 全局配置 > medium） */
export function getAvatarClasses(props: LhAvatarProps): string[] {
  return getAvatarClassNames({
    size: (props.size || getLhConfig().size || 'medium') as LhComponentSize,
    shape: props.shape,
  })
}

/** 文字头像展示字（share getAvatarText 真源，按码点取首字） */
export function getAvatarDisplayText(props: LhAvatarProps): string {
  return getAvatarText(props.text ?? '')
}

/** 图片地址是否可用（走文字 / 图标兜底前先判源） */
export function hasAvatarImage(props: LhAvatarProps): boolean {
  return isImageSource(props.src || undefined)
}

/** fit → <image> mode */
export function getAvatarMode(props: LhAvatarProps): string {
  return AVATAR_FIT_TO_MODE[props.fit] ?? 'aspectFill'
}
