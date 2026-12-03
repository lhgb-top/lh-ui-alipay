/**
 * lh-spinner —— 支付宝小程序原生 Spinner 加载指示
 *
 * 【契约】props 与各端对齐：size / color；纯展示组件，无事件、无内部状态。
 * 类名与尺寸映射走 share core 纯函数与常量（logic 层包装）。
 *
 * 【平台差异登记 · 视觉降级】
 * - share styles 的图形是 svg 描边环，支付宝 AXML 无 svg 模板标签，端上改为
 *   view + border 圆环（三边 currentColor + 左边透明 ≈ 四分之三弧），旋转动画
 *   复用 share 的 lh-spinner__circle 类（animation: lh-spinner-rotate），描边
 *   虚移动画端上不可用；细节与实测确认点见 logic.ts 头注释。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_SPINNER_DEFAULTS,
  buildSpinnerViewState,
} from './logic'
import type { LhSpinnerProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSpinnerInstance extends AlipayComponentInstance {
  buildViewState(props: LhSpinnerProps): Record<string, unknown>
}

export function createLhSpinnerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      size: { type: String, value: LH_SPINNER_DEFAULTS.size },
      color: { type: String, value: LH_SPINNER_DEFAULTS.color },
    },

    data: {
      classes: [] as string[],
      spinnerStyle: '' as string,
      ringStyle: '' as string,
    },

    observers: {
      'size, color': function (this: LhSpinnerInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSpinnerProps))
      },
    },

    lifetimes: {
      attached(this: LhSpinnerInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSpinnerProps))
      },
    },

    methods: {
      buildViewState(this: LhSpinnerInstance, props: LhSpinnerProps) {
        return buildSpinnerViewState(props)
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSpinnerOptions())
}
