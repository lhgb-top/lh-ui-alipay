/**
 * lh-image-preview —— 支付宝小程序原生 ImagePreview 图片预览组件
 * （新组件族批次 2）
 *
 * 【降级形态：原生 API 薄壳】本端 ImagePreview 不自绘遮罩 / 图片层 / 手势区
 * （web 三端的 portal + 手势自绘形态依赖 DOM，小程序不可用），缩放与滑动
 * 免费获得自 `my.previewImage` 原生能力。组件本体只承载 default slot
 * （触发器包裹位）+ open / close 两个方法，API 面与六端契约对齐。
 *
 * 【平台差异登记】
 * - 支付宝 `my.previewImage` 的 `current` 参数是 **urls 下标（number）**
 *   而非微信的 URL 字符串（本仓五.5 已登记，lh-image 同款口径）；下标经
 *   share `resolveImagePreviewIndex` 归一（loop 回绕 / 非循环钳制）后传入。
 * - `my.previewImage` 的 success / fail 回调（全局声明在 src/types/global.d.ts）
 *   success → setData model-value = idx 并 triggerEvent change；fail →
 *   静默告警兜底（不抛事件、不改受控态）；回调触发时机以支付宝开发者
 *   工具实测为准（R3）。
 * - `setData({ 'model-value': idx })` 更新 properties 声明的受控键
 *   （小程序运行时支持以声明键写回，支持度以开发者工具实测为准 R3）。
 * - **close() 无原生关闭 API**：支付宝未提供关闭原生预览的编程接口，
 *   close() 仅置 model-value = -1（LH_IMAGE_PREVIEW_CLOSED）并抛 close
 *   事件，登记为端差异（web 端 close 会真正关闭自绘层）。
 * - show-index / show-close / close-on-press-overlay / swipe-duration /
 *   min-zoom / max-zoom 为占位属性（对齐 API 面，原生预览不消费，
 *   见 types.ts 头注释）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  buildOpenParams,
  createLhImagePreviewViewState,
  LH_IMAGE_PREVIEW_CLOSED,
  type LhImagePreviewViewState,
} from './logic'
import type { LhImagePreviewProps } from './logic'
import { LH_IMAGE_PREVIEW_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhImagePreviewInstance extends AlipayComponentInstance {
  readProps(): LhImagePreviewProps
  updateViewState(): void
  applyOpen(index: number): void
  open(index?: number): void
  close(): void
}

/** my API 子集（与 src/types/global.d.ts 的全局声明同形态） */
interface LhMyPreviewApi {
  previewImage(options: {
    urls: string[]
    current?: number
    success?: () => void
    fail?: (error: unknown) => void
  }): void
}

export function createLhImagePreviewOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      images: { type: Array, value: [] },
      // type: null 为支付宝 properties 的「任意类型」声明（kebab 声明，observers
      // 监听键同形）；model-value 默认 -1（LH_IMAGE_PREVIEW_CLOSED 关闭态哨兵）
      'model-value': { type: null, value: LH_IMAGE_PREVIEW_CLOSED },
      loop: { type: Boolean, value: LH_IMAGE_PREVIEW_DEFAULTS.loop },
      'show-index': { type: Boolean, value: LH_IMAGE_PREVIEW_DEFAULTS.showIndex },
      'swipe-duration': { type: null, value: LH_IMAGE_PREVIEW_DEFAULTS.swipeDuration },
      'close-on-press-overlay': {
        type: Boolean,
        value: LH_IMAGE_PREVIEW_DEFAULTS.closeOnPressOverlay,
      },
      'show-close': { type: Boolean, value: LH_IMAGE_PREVIEW_DEFAULTS.showClose },
      // 占位属性（对齐 API 面，原生预览不消费，见 types 头注释）
      'min-zoom': { type: null, value: LH_IMAGE_PREVIEW_DEFAULTS.minZoom },
      'max-zoom': { type: null, value: LH_IMAGE_PREVIEW_DEFAULTS.maxZoom },
    },

    data: {
      open: false,
      indexText: '',
      ariaLabel: '图片预览',
    } as LhImagePreviewViewState,

    observers: {
      'model-value, images': function (this: LhImagePreviewInstance) {
        this.updateViewState()
      },
    },

    lifetimes: {
      attached(this: LhImagePreviewInstance) {
        this.updateViewState()
      },
    },

    methods: {
      readProps(this: LhImagePreviewInstance): LhImagePreviewProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          images: (props.images as string[]) ?? [],
          modelValue:
            (props.modelValue as number) === undefined
              ? LH_IMAGE_PREVIEW_CLOSED
              : (props.modelValue as number),
          loop: (props.loop as boolean) ?? LH_IMAGE_PREVIEW_DEFAULTS.loop,
          showIndex: (props.showIndex as boolean) ?? LH_IMAGE_PREVIEW_DEFAULTS.showIndex,
          swipeDuration:
            (props.swipeDuration as number) ?? LH_IMAGE_PREVIEW_DEFAULTS.swipeDuration,
          closeOnPressOverlay:
            (props.closeOnPressOverlay as boolean) ??
            LH_IMAGE_PREVIEW_DEFAULTS.closeOnPressOverlay,
          showClose: (props.showClose as boolean) ?? LH_IMAGE_PREVIEW_DEFAULTS.showClose,
          minZoom: (props.minZoom as number) ?? LH_IMAGE_PREVIEW_DEFAULTS.minZoom,
          maxZoom: (props.maxZoom as number) ?? LH_IMAGE_PREVIEW_DEFAULTS.maxZoom,
        }
      },

      updateViewState(this: LhImagePreviewInstance): void {
        const props = this.readProps()
        const view: LhImagePreviewViewState = createLhImagePreviewViewState(props)
        this.setData(view)
      },

      /** open 成功路径：受控态回写 + change 事件（success 回调内调用） */
      applyOpen(this: LhImagePreviewInstance, index: number): void {
        // 以 properties 声明键写回受控态（支持度见头注释 R3 登记）
        this.setData({ 'model-value': index })
        this.triggerEvent('change', { index })
      },

      /**
       * 唤起原生预览：下标归一（默认 0，loop 回绕 / 非循环钳制）后调
       * my.previewImage；空图片列表静默守卫，fail 告警兜底。
       */
      open(this: LhImagePreviewInstance, index?: number): void {
        const props = this.readProps()
        const params = buildOpenParams(props, index)
        if (!params) {
          // 空数组守卫：不唤起原生预览，受控态与事件均不变
          console.warn('[lh-ui] lh-image-preview images 为空，未唤起原生预览')
          return
        }
        const api = typeof my !== 'undefined' ? (my as LhMyPreviewApi) : undefined
        if (!api || typeof api.previewImage !== 'function') {
          // 无原生 API 环境（如非小程序运行时）：降级同步走受控态机
          this.applyOpen(params.current)
          return
        }
        api.previewImage({
          urls: params.urls,
          current: params.current,
          success: () => this.applyOpen(params.current),
          fail: (error: unknown) => {
            console.warn('[lh-ui] lh-image-preview 原生预览唤起失败：', error)
          },
        })
      },

      /** 关闭：无原生关闭 API，置关闭态哨兵并抛 close 事件（端差异登记） */
      close(this: LhImagePreviewInstance): void {
        this.setData({ 'model-value': LH_IMAGE_PREVIEW_CLOSED })
        this.triggerEvent('close', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhImagePreviewOptions())
}
