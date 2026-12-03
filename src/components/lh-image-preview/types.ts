/**
 * lh-image-preview 组件类型（消费 share core/image-preview 契约）
 *
 * 平台差异（登记）：
 * - **降级为原生 API 薄壳**：本端不渲染遮罩 / 图片层 / 手势区（share styles 的
 *   `__overlay` / `__wrapper` / `__image` / `__index` / `__close` 面向 web 自绘端），
 *   缩放与滑动免费获得自 `my.previewImage` 原生能力；组件本体只承载 default
 *   slot（触发器）+ open / close 方法。
 * - **show-index / show-close / close-on-press-overlay / swipe-duration /
 *   min-zoom / max-zoom 为占位属性**：为对齐六端 API 面而声明，原生预览
 *   不消费（原生层无对应配置位），登记不生效。默认值仍与 share
 *   LH_IMAGE_PREVIEW_DEFAULTS 逐键一致（防跨端漂移口径不破）。
 */

/** 图片项（字符串 url 形态；对象形态保留扩展位） */
export type LhImagePreviewImage = string

/** ImagePreview Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhImagePreviewProps {
  /** 图片地址列表 */
  images?: LhImagePreviewImage[]
  /** 当前下标（受控；-1 或不传 = 关闭，哨兵 LH_IMAGE_PREVIEW_CLOSED） */
  modelValue?: number
  /** 循环翻页（默认 true；占位——原生预览不消费） */
  loop?: boolean
  /** 展示下标指示（默认 true；占位——原生预览无内置指示位） */
  showIndex?: boolean
  /** 滑动动画时长 ms（默认 300；占位——原生预览不消费） */
  swipeDuration?: number
  /** 点击遮罩关闭（默认 true；占位——原生预览不消费） */
  closeOnPressOverlay?: boolean
  /** 展示关闭按钮（默认 true；占位——原生预览不消费） */
  showClose?: boolean
  /** 双指缩放下限（默认 1；占位——原生预览自管缩放） */
  minZoom?: number
  /** 双指缩放上限（默认 3；占位——原生预览自管缩放） */
  maxZoom?: number
}

/**
 * 默认值（properties 与单测的对齐基准；与 share 的
 * LH_IMAGE_PREVIEW_DEFAULTS 逐键同值，spec 反向断言）
 */
export const LH_IMAGE_PREVIEW_DEFAULTS: Required<
  Pick<
    LhImagePreviewProps,
    'loop' | 'showIndex' | 'swipeDuration' | 'closeOnPressOverlay' | 'showClose' | 'minZoom' | 'maxZoom'
  >
> = {
  loop: true,
  showIndex: true,
  swipeDuration: 300,
  closeOnPressOverlay: true,
  showClose: true,
  minZoom: 1,
  maxZoom: 3,
}
