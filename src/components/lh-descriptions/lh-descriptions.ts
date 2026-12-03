/**
 * lh-descriptions —— 支付宝小程序原生 Descriptions 描述列表
 *
 * 【契约】props 与各端对齐：title / column / border / items（label / value /
 * span 三元组）；纯渲染组件，无事件、无内部状态。
 * 行结构聚合走 share core 纯函数 buildDescriptionRows（logic 层包装）。
 *
 * 【平台差异登记】
 * - column 为固定 prop（默认 3）：小程序无媒体 / 容器查询，plus 的响应式列数
 *   降级端上不可用，由使用方按屏宽自行传入；direction / size 契约字段端上不保留。
 * - 标题区仅在 title prop 传入时渲染（无法探测具名插槽占位，同 lh-empty 先例）。
 * - 行布局为内联 flex + 百分比 basis（同 uniapp 端计算），语义 dl/dt/dd 换成
 *   view + share BEM 类。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_DESCRIPTIONS_DEFAULTS,
  buildDescriptionsViewState,
} from './logic'
import type { LhDescriptionsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhDescriptionsInstance extends AlipayComponentInstance {
  buildViewState(props: LhDescriptionsProps): Record<string, unknown>
}

export function createLhDescriptionsOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_DESCRIPTIONS_DEFAULTS.title },
      column: { type: Number, value: LH_DESCRIPTIONS_DEFAULTS.column },
      border: { type: Boolean, value: LH_DESCRIPTIONS_DEFAULTS.border },
      items: { type: Array, value: LH_DESCRIPTIONS_DEFAULTS.items },
    },

    data: {
      classes: [] as string[],
      title: '' as string,
      hasTitle: false as boolean,
      rows: [] as Array<{
        key: string
        cells: Array<{
          key: string
          label: string
          value: string
          labelStyle: string
          contentStyle: string
        }>
        rowStyle: string
        hasFiller: boolean
        fillerStyle: string
      }>,
    },

    observers: {
      'title, column, border, items': function (this: LhDescriptionsInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDescriptionsProps))
      },
    },

    lifetimes: {
      attached(this: LhDescriptionsInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDescriptionsProps))
      },
    },

    methods: {
      buildViewState(this: LhDescriptionsInstance, props: LhDescriptionsProps) {
        return buildDescriptionsViewState(props)
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDescriptionsOptions())
}
