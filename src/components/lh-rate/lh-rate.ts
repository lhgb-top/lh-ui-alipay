/**
 * lh-rate —— 支付宝小程序原生 Rate 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * value 受控：点按星形后 triggerEvent('input') / 'change'，由外层回写。
 *
 * 【平台差异登记】
 * - 半星判定：allowHalf 时点按落点相对星形元素中点（createSelectorQuery 测量
 *   .lh-rate__star 节点矩形）决定整数或半星；测量失败回退整星。
 * - 星形 glyph 为 iconfont 字体节点，三态由 share BEM 颜色类表达（见 logic.ts）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_RATE_DEFAULTS,
  buildRateStarsView,
  getClampedValue,
  getRateAriaAttrs,
  getRateClasses,
  getRateScoreText,
} from './logic'
import type { LhRateProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhRateInstance extends AlipayComponentInstance {
  buildViewState(props: LhRateProps): Record<string, unknown>
  resolveStarValue(index: number, x: number | undefined): number
}

export function createLhRateOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_RATE_DEFAULTS.value },
      max: { type: Number, value: LH_RATE_DEFAULTS.max },
      'allow-half': { type: Boolean, value: LH_RATE_DEFAULTS.allowHalf },
      readonly: { type: Boolean, value: LH_RATE_DEFAULTS.readonly },
      disabled: { type: Boolean, value: LH_RATE_DEFAULTS.disabled },
      'show-text': { type: Boolean, value: LH_RATE_DEFAULTS.showText },
      'score-template': { type: String, value: LH_RATE_DEFAULTS.scoreTemplate },
    },

    data: {
      wrapperClasses: [] as string[],
      stars: [] as Array<{ index: number; key: string; classes: string }>,
      scoreText: '',
      ariaRole: 'slider',
      ariaValueNow: 0,
      ariaValueMin: 0,
      ariaValueMax: LH_RATE_DEFAULTS.max,
      ariaDisabled: false,
      ariaValueText: '',
    },

    observers: {
      'value, max, allow-half, readonly, disabled, show-text, score-template':
        function (this: LhRateInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhRateProps))
        },
    },

    lifetimes: {
      attached(this: LhRateInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhRateProps))
      },
    },

    methods: {
      buildViewState(props: LhRateProps) {
        const aria = getRateAriaAttrs(props)
        return {
          wrapperClasses: getRateClasses(props),
          stars: buildRateStarsView(props),
          scoreText: getRateScoreText(props),
          ariaRole: aria.role,
          ariaValueNow: aria.valueNow,
          ariaValueMin: aria.valueMin,
          ariaValueMax: aria.valueMax,
          ariaDisabled: aria.disabled,
          ariaValueText: aria.valueText,
        }
      },
      /**
       * 半星判定：按落点 x 与星形元素中点的位置关系决定 index 或 index - 0.5；
       * 测量失败（老基础库 / 节点未渲染）时回退整星。
       */
      resolveStarValue(this: LhRateInstance, index: number, x: number | undefined): number {
        const props = normalizePropsKeys(this.properties) as unknown as LhRateProps
        if (!props.allowHalf || x === undefined) return index
        try {
          const query = this.createSelectorQuery() as {
            selectAll: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .selectAll('.lh-rate__star')
            .boundingClientRect()
            .exec((result) => {
              const rects = result?.[0] as Array<{ left: number; width: number }> | undefined
              const rect = rects?.[index - 1]
              if (!rect || !rect.width) return
              // 触发器在 data 里先写整星，测量回调内修正为半星
              if (x < rect.left + rect.width / 2) {
                const half = index - 0.5
                this.setData({ value: half, ...this.buildViewState({ ...props, value: half }) })
                this.triggerEvent('input', { value: half })
              }
            })
        } catch {
          // 测量异常：保持整星
        }
        return index
      },
      onStarTap(this: LhRateInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhRateProps
        if (props.disabled || props.readonly) return
        const index = Number(e.currentTarget?.dataset?.index)
        if (!Number.isInteger(index) || index < 1 || index > props.max) return
        const x = (e.detail as { x?: number } | undefined)?.x
        const value = this.resolveStarValue(index, x)
        const clamped = getClampedValue({ value, max: props.max })
        this.setData({ value: clamped, ...this.buildViewState({ ...props, value: clamped }) })
        this.triggerEvent('input', { value: clamped })
        this.triggerEvent('change', { value: clamped })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhRateOptions())
}
