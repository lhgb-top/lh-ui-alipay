/**
 * lh-image-preview 组件逻辑胶水（引 share core/image-preview 纯函数）
 *
 * 下标换算 / 开放判定 / 下标文案 / 无障碍标签真源在 share core/image-preview
 * （core 单测唯一一份在 share 仓）；本层只做两件事：
 * 1. 视图状态映射（open 标志 / 下标文案 / aria 标签预算给 axml 绑定）；
 * 2. 构建原生预览 API（previewImage）的调用参数（纯函数，组件方法层
 *    消费，success / fail 回调在组件层接管——logic 层不触碰平台全局）。
 */
import {
  LH_IMAGE_PREVIEW_CLOSED,
  getImagePreviewAria,
  getImagePreviewIndexText,
  isPreviewOpen,
  resolveImagePreviewIndex,
  resolveImagePreviewProps,
} from '@lh-ui/share/lib/core/image-preview/logic'
import type { LhImagePreviewProps } from './types'

export type { LhImagePreviewProps } from './types'
export { LH_IMAGE_PREVIEW_CLOSED } from '@lh-ui/share/lib/core/image-preview/logic'

/** 原生预览 API 调用参数（支付宝 current 为 urls 下标，平台差异登记见组件头注释） */export interface LhImagePreviewOpenParams {
  /** 图片地址列表（share resolveImagePreviewProps 已归一去空） */
  urls: string[]
  /** 起始下标（已归一：loop 回绕 / 非循环钳制） */
  current: number
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhImagePreviewViewState {
  [key: string]: unknown
  /** 预览是否打开（model-value >= 0 且图片列表非空） */
  open: boolean
  /** 下标文案（「1 / 5」；关闭态或空列表为空串） */
  indexText: string
  /** 无障碍标签（「图片预览 第 i / N 张」兜底） */
  ariaLabel: string
}

/**
 * 构建根视图状态：开放标志 / 下标文案 / 无障碍标签。
 *
 * 薄壳形态下 axml 不渲染遮罩与图片层，indexText / ariaLabel 仅作
 * 根节点语义承载（供使用方 / 无障碍读屏消费）。
 */
export function createLhImagePreviewViewState(props: LhImagePreviewProps): LhImagePreviewViewState {
  const resolved = resolveImagePreviewProps(props)
  const open = isPreviewOpen(resolved.current, resolved.images.length)
  return {
    open,
    indexText: getImagePreviewIndexText(resolved.current, resolved.images.length),
    // 关闭态走 share 兜底分支（total=0 → 「图片预览」）：share 的 aria
    // 兜底会对 total>0 合成「第 N 张」语义，关闭态不该带下标语义
    ariaLabel: open
      ? getImagePreviewAria(undefined, resolved.current, resolved.images.length)
      : getImagePreviewAria(undefined, LH_IMAGE_PREVIEW_CLOSED, 0),
  }
}

/**
 * 构建原生预览 API（previewImage）调用参数：
 * - index 未传默认 0（open() 的默认形参同值，此处兜底防御）；
 * - 下标经 share resolveImagePreviewIndex 归一（loop 按总数取模回绕，
 *   非循环钳制到边界）；
 * - 空图片列表（或归一得 -1，理论上仅空列表可达）返回 null，
 *   组件方法层据此做空数组守卫，不唤起原生预览。
 */
export function buildOpenParams(
  props: LhImagePreviewProps,
  index?: number,
): LhImagePreviewOpenParams | null {
  const resolved = resolveImagePreviewProps(props)
  if (resolved.images.length === 0) return null
  const current = resolveImagePreviewIndex(
    index ?? 0,
    resolved.images.length,
    resolved.loop,
  )
  if (current === LH_IMAGE_PREVIEW_CLOSED) return null
  return { urls: resolved.images, current }
}
