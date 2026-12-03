/**
 * lh-link —— 支付宝小程序原生文字链接
 *
 * 【契约】props 与各端对齐（端内可行子集）：type / underline / disabled；
 * 事件 click。语义色 + 下划线形态走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】移植自 wxapp lh-link（2026-11-14），差异：
 * - view 无文本装饰渲染能力：underline 形态经 logic 层内联 style 落到
 *   `<text>` 内容节点（wxapp 为 COMPONENT_WXSS_PATCHES 类规则，本仓按
 *   AGENTS「AXML 类名纪律」用内联 style 等价实现，不引补丁机制）。
 * - hover 下划线形态端上不生效（无悬停语义）：默认 hover 形态渲染为
 *   无下划线，always / none 形态由内联 style 落到 text 节点。
 * - href / target 不接入：MP 无 a 标签导航语义，点击统一走 click 事件
 *   交业务层（同 wxapp / uniapp MP 口径）。
 * - aria 属性不接入（MP 无障碍属性通道）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getLinkClasses, getLinkTextContentStyle, LH_LINK_DEFAULTS } from './logic'
import type { LhLinkProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhLinkInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhLinkOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_LINK_DEFAULTS.type },
      underline: { type: String, value: LH_LINK_DEFAULTS.underline },
      disabled: { type: Boolean, value: LH_LINK_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      contentStyle: '',
    },

    observers: {
      'type, underline, disabled': function (this: LhLinkInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhLinkInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhLinkInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhLinkProps
        this.setData({
          classes: getLinkClasses(props),
          contentStyle: getLinkTextContentStyle(props),
        })
      },
      onClick(this: LhLinkInstance) {
        if (this.properties.disabled) return
        this.triggerEvent('click', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhLinkOptions())
}
