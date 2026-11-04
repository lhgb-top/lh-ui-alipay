/**
 * lh-image 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Image props 对齐：src / alt / fit / preview /
 * preview-src-list / lazy；事件 error / click。
 * share 的 getImageClassNames / normalizePreviewList 是真源。
 *
 * 【端内差异】
 * - 裁切走 <image mode>（FIT_TO_MODE 映射；none / scale-down 无完全等价，
 *   取 center / aspectFit，与 uniapp 的偏离登记一致）
 * - 预览走 my.previewImage 原生 API（plus 的自绘 Viewer 依赖 teleport + document，
 *   小程序不可用，不交付）
 * - 懒加载是 <image> 自带的 lazy-load 属性
 */
import { getImageClassNames, normalizePreviewList } from '@lh-ui/share/lib/core/image/logic'
import type { LhImageFit } from '@lh-ui/share/lib/core/image/types'

/** CSS object-fit → 小程序 <image> mode 映射（uniapp 同款偏离登记） */
export const IMAGE_FIT_TO_MODE: Record<LhImageFit, string> = {
  fill: 'scaleToFill',
  contain: 'aspectFit',
  cover: 'aspectFill',
  none: 'center',
  'scale-down': 'aspectFit',
}

/** image 组件的属性 */
export interface LhImageProps {
  /** 图片地址 */
  src: string
  /** 替代文本（a11y + 加载失败占位文案） */
  alt: string
  /** 裁切模式（映射 <image> mode） */
  fit: LhImageFit
  /** 是否可点击预览 */
  preview: boolean
  /** 预览图列表（未传时退化为 [src]） */
  previewSrcList: string[]
  /** 懒加载（<image> 原生 lazy-load） */
  lazy: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_IMAGE_DEFAULTS: LhImageProps = {
  src: '',
  alt: '',
  fit: 'cover',
  preview: false,
  previewSrcList: [],
  lazy: false,
}

/** 计算 class 列表 */
export function getImageClasses(props: LhImageProps): string[] {
  return getImageClassNames({ fit: props.fit, error: false, loaded: false, preview: props.preview })
}

/** fit → <image> mode */
export function getImageMode(props: LhImageProps): string {
  return IMAGE_FIT_TO_MODE[props.fit] ?? 'aspectFill'
}

/** 预览地址列表（share normalizePreviewList 真源：未传退化为 [src]） */
export function getPreviewUrls(props: LhImageProps): string[] {
  return normalizePreviewList(props.src, props.previewSrcList?.length ? props.previewSrcList : undefined)
}
