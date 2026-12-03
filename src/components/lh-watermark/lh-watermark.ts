/**
 * lh-watermark —— 支付宝小程序原生 Watermark 组件（新组件族批次 2 首件）
 *
 * CSS 网格平铺形态（同 uniapp / wxapp 口径，平台差异登记）：容器尺寸经
 * createSelectorQuery 组件作用域度量，ready 与 props 变化时重算平铺单元。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  buildWatermarkCells,
  createLhWatermarkViewState,
  type LhWatermarkViewState,
} from './logic'
import type { LhWatermarkProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhWatermarkInstance extends AlipayComponentInstance {
  readProps(): LhWatermarkProps
  refresh(): void
  measureAndRefresh(): void
}

export function createLhWatermarkOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      content: { type: String, value: '' },
      image: { type: String, value: '' },
      opacity: { type: null, value: 0.15 },
      rotate: { type: null, value: -22 },
      'gap-x': { type: null, value: 100 },
      'gap-y': { type: null, value: null },
      'font-size': { type: null, value: null },
      'font-color': { type: String, value: '' },
      'z-index': { type: null, value: null },
      fullscreen: { type: Boolean, value: false },
      disabled: { type: Boolean, value: false },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      ariaLabel: '',
      renderLayer: false,
      text: '',
      cells: [] as unknown[],
      layerStyle: '',
    },

    lifetimes: {
      attached(this: LhWatermarkInstance) {
        this.refresh()
      },
      ready(this: LhWatermarkInstance) {
        // 节点就绪后再量容器尺寸（createSelectorQuery 的生命周期红线）
        this.measureAndRefresh()
      },
    },

    observers: {
      'content, image, opacity, rotate, gap-x, gap-y, font-size, font-color, z-index, fullscreen, disabled, aria-label':
        function (this: LhWatermarkInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhWatermarkInstance): LhWatermarkProps {
        return normalizePropsKeys(this.properties) as unknown as LhWatermarkProps
      },

      refresh(this: LhWatermarkInstance): void {
        const props = this.readProps()
        const view: LhWatermarkViewState = createLhWatermarkViewState(props)
        this.setData(view)
        if (props.image || props.content) this.measureAndRefresh()
      },

      /** 度量容器尺寸 → 重算平铺单元（ready / props 变化时） */
      measureAndRefresh(this: LhWatermarkInstance): void {
        const query = this.createSelectorQuery() as unknown as LhMySelectorQuery
        query.select('.lh-watermark').boundingClientRect()
        const execKey = 'exec'
        const runQuery = query[execKey] as (cb: (result: unknown[]) => void) => void
        runQuery.call(query, (results) => {
          const r = (results?.[0] as { width?: number; height?: number } | null) ?? null
          if (!r || (r.width ?? 0) <= 0) return
          const view: LhWatermarkViewState = createLhWatermarkViewState(
            this.readProps(),
            buildWatermarkCells(this.readProps(), r.width ?? 0, r.height ?? 0),
          )
          this.setData(view)
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhWatermarkOptions())
}
