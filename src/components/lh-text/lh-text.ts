/**
 * lh-text —— 支付宝小程序原生文本组件
 *
 * 【契约】props 与各端对齐（端内可行子集）：level / type / strong / italic /
 * underline / mark / code / ellipsis / copyable / copy-label / copy-text /
 * disabled；事件 copy。排版级别 / 语义色 / 布尔修饰 / 省略全部走 share core
 * 纯函数（logic 层包装）。
 *
 * 【平台差异登记】移植自 wxapp lh-text（2026-11-14），差异：
 * - 复制走 `my.setClipboard`（wxapp 为 wx.setClipboardData），vitest / node
 *   环境无 my 全局，消费侧以 typeof 守卫降级（告警 + 仅发事件）。
 * - view 无文本装饰渲染能力：underline 修饰经 logic 层内联 style 落到
 *   `<text>` 内容节点（wxapp 为 COMPONENT_WXSS_PATCHES 类规则，本仓按
 *   AGENTS「AXML 类名纪律」用内联 style 等价实现，不引补丁机制）。
 * - 单行省略由 share --ellipsis 类（view 容器）+ getEllipsisStyle 内联样式
 *   承载；多行省略（-webkit-line-clamp）内联样式同 wxapp 落在根 view。
 * - copy-text 未传时回退空串并告警：MP 无插槽文本探测能力（同 wxapp 登记）。
 * - expand / 折叠交互与 aria 属性不接入（同 wxapp 降级登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getCopyText,
  getEllipsisStyleString,
  getTextClasses,
  getTextContentStyle,
  LH_TEXT_DEFAULTS,
} from './logic'
import type { LhTextProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加复制反馈计时器） */
interface LhTextInstance extends AlipayComponentInstance {
  copyTimer: ReturnType<typeof setTimeout> | undefined
  buildViewState(): void
}

/**
 * 支付宝全局 my API 子集（setClipboard）。模块作用域内窄化声明遮蔽全局；
 * vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { setClipboard(options: { data: string; success?: () => void }): void } | undefined

export function createLhTextOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      level: { type: String, value: LH_TEXT_DEFAULTS.level },
      type: { type: String, value: LH_TEXT_DEFAULTS.type },
      strong: { type: Boolean, value: LH_TEXT_DEFAULTS.strong },
      italic: { type: Boolean, value: LH_TEXT_DEFAULTS.italic },
      underline: { type: Boolean, value: LH_TEXT_DEFAULTS.underline },
      mark: { type: Boolean, value: LH_TEXT_DEFAULTS.mark },
      code: { type: Boolean, value: LH_TEXT_DEFAULTS.code },
      ellipsis: { type: null, value: LH_TEXT_DEFAULTS.ellipsis },
      copyable: { type: Boolean, value: LH_TEXT_DEFAULTS.copyable },
      'copy-label': { type: String, value: LH_TEXT_DEFAULTS.copyLabel },
      'copy-text': { type: String, value: LH_TEXT_DEFAULTS.copyText },
      disabled: { type: Boolean, value: LH_TEXT_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      ellipsisStyle: '',
      contentStyle: '',
      // kebab 属性 axml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      copyLabel: '',
      showCopy: false,
      copied: false,
    },

    observers: {
      'level, type, strong, italic, underline, mark, code, ellipsis, copyable, disabled':
        function (this: LhTextInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhTextInstance) {
        this.copyTimer = undefined
        this.buildViewState()
      },
      detached(this: LhTextInstance) {
        if (this.copyTimer) {
          clearTimeout(this.copyTimer)
          this.copyTimer = undefined
        }
      },
    },

    methods: {
      buildViewState(this: LhTextInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTextProps
        this.setData({
          classes: getTextClasses(props),
          ellipsisStyle: getEllipsisStyleString(props),
          contentStyle: getTextContentStyle(props),
          copyLabel: props.copyLabel,
          showCopy: props.copyable && !props.disabled,
        })
      },
      onCopy(this: LhTextInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTextProps
        const text = getCopyText(props)
        const api = typeof my !== 'undefined' ? my : undefined
        if (!api) {
          // 非小程序运行时（vitest / node）：无剪贴板 API，仅发事件保持链路可测
          this.triggerEvent('copy', { text })
          return
        }
        api.setClipboard({
          data: text,
          success: () => {
            this.triggerEvent('copy', { text })
            // 复制成功反馈：文案短暂切为已复制（1.5s 回正，同 wxapp / uniapp 口径）
            this.setData({ copied: true })
            if (this.copyTimer) clearTimeout(this.copyTimer)
            this.copyTimer = setTimeout(() => {
              this.setData({ copied: false })
              this.copyTimer = undefined
            }, 1500)
          },
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTextOptions())
}
