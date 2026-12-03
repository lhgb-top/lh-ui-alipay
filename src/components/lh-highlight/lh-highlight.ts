/**
 * lh-highlight —— 支付宝小程序原生 Highlight 组件（新组件族批次 2）
 *
 * 无平台特化、无事件：axml 无法调函数，分段（segments）在 logic 层
 * createLhHighlightViewState 预算后 a:for 渲染；命中段为带
 * lh-highlight__mark 类名的 text 节点，普通段为纯 text 节点。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { createLhHighlightViewState, type LhHighlightViewState } from './logic'
import type { LhHighlightProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhHighlightInstance extends AlipayComponentInstance {
  readProps(): LhHighlightProps
  refresh(): void
}

export function createLhHighlightOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      content: { type: String, value: '' },
      keywords: { type: Array, value: [] },
      'case-sensitive': { type: Boolean, value: false },
      'highlight-class': { type: String, value: '' },
      'highlight-style': { type: String, value: '' },
      'max-length': { type: null, value: null },
      'highlight-label': { type: String, value: '' },
    },

    data: {
      segments: [] as LhHighlightViewState['segments'],
      classes: [] as string[],
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhHighlightInstance) {
        this.refresh()
      },
    },

    observers: {
      'content, keywords, case-sensitive, highlight-class, highlight-style, max-length, highlight-label':
        function (this: LhHighlightInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhHighlightInstance): LhHighlightProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          content: (props.content as string) || '',
          keywords: (props.keywords as string | string[]) ?? [],
          caseSensitive: (props.caseSensitive as boolean) ?? false,
          highlightClass: (props.highlightClass as string) || undefined,
          highlightStyle: (props.highlightStyle as string) || undefined,
          maxLength:
            props.maxLength === null || props.maxLength === undefined
              ? undefined
              : (props.maxLength as number),
          highlightLabel: (props.highlightLabel as string) || undefined,
        }
      },

      refresh(this: LhHighlightInstance): void {
        const props = this.readProps()
        const view: LhHighlightViewState = createLhHighlightViewState(props)
        this.setData(view)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhHighlightOptions())
}
