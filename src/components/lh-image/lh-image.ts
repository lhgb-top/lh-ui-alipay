/**
 * lh-image —— 图片
 *
 * 内置 <image mode>（fit 映射见 logic.ts）+ lazy-load；加载失败显示 alt 占位，
 * preview 时点击走 my.previewImage 原生预览（自绘 Viewer 不交付，见 logic.ts）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getImageClasses, getImageMode, getPreviewUrls, LH_IMAGE_DEFAULTS } from './logic'
import type { LhImageProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhImageInstance extends AlipayComponentInstance {
  syncViewState(): void
}

export function createLhImageOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      src: { type: String, value: LH_IMAGE_DEFAULTS.src },
      alt: { type: String, value: LH_IMAGE_DEFAULTS.alt },
      fit: { type: String, value: LH_IMAGE_DEFAULTS.fit },
      preview: { type: Boolean, value: LH_IMAGE_DEFAULTS.preview },
      'preview-src-list': { type: Array, value: LH_IMAGE_DEFAULTS.previewSrcList },
      lazy: { type: Boolean, value: LH_IMAGE_DEFAULTS.lazy },
    },

    data: {
      classes: [] as string[],
      mode: 'aspectFill',
      loadError: false,
    },

    observers: {
      'src, alt, fit, preview, lazy': function (this: LhImageInstance) {
        // src 变化重置失败态并重算（loadError 只在事件回调里置 true）
        this.setData({ loadError: false })
        this.syncViewState()
      },
    },

    lifetimes: {
      attached(this: LhImageInstance) {
        this.syncViewState()
      },
    },

    methods: {
      syncViewState(this: LhImageInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhImageProps
        this.setData({
          classes: getImageClasses(props),
          mode: getImageMode(props),
        })
      },
      onImgError(this: AlipayComponentInstance) {
        this.setData({ loadError: true })
        this.triggerEvent('error', {})
      },
      onImgClick(this: AlipayComponentInstance) {
        this.triggerEvent('click', {})
        const props = normalizePropsKeys(this.properties) as unknown as LhImageProps
        if (!props.preview) return
        // 【平台差异登记】支付宝 my.previewImage 的 current 是**下标**而非微信的 URL 字符串
        const urls = getPreviewUrls(props)
        my.previewImage({ urls, current: Math.max(0, urls.indexOf(props.src)) })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhImageOptions())
}
