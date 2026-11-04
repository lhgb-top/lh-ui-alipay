/**
 * lh-avatar —— 头像
 *
 * 图片走内置 <image mode>（fit 映射见 logic.ts），加载失败回退图标 → 文字首字；
 * 类名由 share 的 getAvatarClassNames 计算（BEM lh-avatar / lh-avatar--<mod>）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getAvatarClasses,
  getAvatarDisplayText,
  getAvatarMode,
  hasAvatarImage,
  LH_AVATAR_DEFAULTS,
} from './logic'
import type { LhAvatarProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhAvatarInstance extends AlipayComponentInstance {
  buildViewState(props: LhAvatarProps): Record<string, unknown>
}

export function createLhAvatarOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      src: { type: String, value: LH_AVATAR_DEFAULTS.src },
      alt: { type: String, value: LH_AVATAR_DEFAULTS.alt },
      icon: { type: String, value: LH_AVATAR_DEFAULTS.icon },
      text: { type: String, value: LH_AVATAR_DEFAULTS.text },
      shape: { type: String, value: LH_AVATAR_DEFAULTS.shape },
      size: { type: String, value: LH_AVATAR_DEFAULTS.size },
      fit: { type: String, value: LH_AVATAR_DEFAULTS.fit },
    },

    data: {
      classes: [] as string[],
      mode: 'aspectFill',
      showImage: false,
      displayText: '',
    },

    observers: {
      'src, alt, icon, text, shape, size, fit': function (this: LhAvatarInstance) {
        // src 变化重置加载失败态并重算视图（loadError 只在事件回调里置 true）
        this.setData({
          loadError: false,
          ...this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAvatarProps),
        })
      },
    },

    lifetimes: {
      attached(this: LhAvatarInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAvatarProps))
      },
    },

    methods: {
      buildViewState(props: LhAvatarProps) {
        return {
          classes: getAvatarClasses(props),
          mode: getAvatarMode(props),
          showImage: hasAvatarImage(props),
          displayText: getAvatarDisplayText(props),
        }
      },
      onImgError(this: AlipayComponentInstance) {
        this.setData({ loadError: true, showImage: false })
        this.triggerEvent('error', {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAvatarOptions())
}
