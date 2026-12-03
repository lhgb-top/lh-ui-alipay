/**
 * lh-slider —— 支付宝小程序原生 Slider 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * value 受控：拖动过程触发 input 事件，松手触发 change 事件；使用方需回写
 * value 才能完全受控（与 lh-input 同款）。
 *
 * 【平台差异登记】见 logic.ts 头注释（touch 拖动 / 无键盘 / 无纵向）。
 * 拖动实现：onTouchStart 经 createSelectorQuery 缓存轨道 boundingClientRect，
 * 后续 move 用缓存算百分比（异步测量只发生一次），松手后失效。
 *
 * 【aria】根节点落 role="slider" + aria-valuenow/min/max + aria-valuetext
 * （share getSliderThumbAria 真源，logic 层展平，见 logic.ts 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_SLIDER_DEFAULTS,
  applyRangeValue,
  buildSliderMarksView,
  getCurrentValue,
  getSliderAriaAttrs,
  getSliderBarStyleText,
  getSliderClasses,
  getSliderDisplayText,
  getSliderThumbStyleTexts,
  getSliderValueFromPercent,
} from './logic'
import type { LhSliderProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 支付宝触摸事件形态（touches / changedTouches 带 clientX） */
interface AlipayTouchEvent {
  touches?: Array<{ clientX: number }>
  changedTouches?: Array<{ clientX: number }>
}

/** 组件实例（追加本组件自定义方法与拖动内部状态） */
interface LhSliderInstance extends AlipayComponentInstance {
  buildViewState(props: LhSliderProps): Record<string, unknown>
  queryTrackRect(): Promise<{ left: number; width: number } | null>
  updateValueFromClientX(clientX: number): void
  /** onTouchStart 测量并缓存的轨道矩形（move 复用，松手失效） */
  trackRect: { left: number; width: number } | null
  /** 正在拖动的滑块（range 才有 'end'） */
  dragThumb: 'start' | 'end' | null
}

function firstTouch(e: AlipayTouchEvent): { clientX: number } | undefined {
  return e.touches?.[0] ?? e.changedTouches?.[0]
}

export function createLhSliderOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_SLIDER_DEFAULTS.value },
      min: { type: Number, value: LH_SLIDER_DEFAULTS.min },
      max: { type: Number, value: LH_SLIDER_DEFAULTS.max },
      step: { type: Number, value: LH_SLIDER_DEFAULTS.step },
      disabled: { type: Boolean, value: LH_SLIDER_DEFAULTS.disabled },
      range: { type: Boolean, value: LH_SLIDER_DEFAULTS.range },
      'show-input': { type: Boolean, value: LH_SLIDER_DEFAULTS.showInput },
      size: { type: String, value: '' },
      marks: { type: null, value: LH_SLIDER_DEFAULTS.marks },
    },

    data: {
      wrapperClasses: [] as string[],
      barStyle: '',
      thumbStyles: [] as string[],
      marksView: [] as Array<{ key: string; label: string; style: string }>,
      displayText: '',
      ariaRole: 'slider',
      ariaValueNow: 0,
      ariaValueMin: 0,
      ariaValueMax: 100,
      ariaDisabled: false,
      ariaValueText: '',
    },

    observers: {
      'value, min, max, step, disabled, range, show-input, size, marks':
        function (this: LhSliderInstance) {
          this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSliderProps))
        },
    },

    lifetimes: {
      attached(this: LhSliderInstance) {
        this.trackRect = null
        this.dragThumb = null
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSliderProps))
      },
      detached(this: LhSliderInstance) {
        this.trackRect = null
        this.dragThumb = null
      },
    },

    methods: {
      buildViewState(this: LhSliderInstance, props: LhSliderProps) {
        const aria = getSliderAriaAttrs(props)
        return {
          wrapperClasses: getSliderClasses(props),
          barStyle: getSliderBarStyleText(props),
          thumbStyles: getSliderThumbStyleTexts(props),
          marksView: buildSliderMarksView(props),
          displayText: getSliderDisplayText(props),
          ariaRole: aria.role,
          ariaValueNow: aria.valueNow,
          ariaValueMin: aria.valueMin,
          ariaValueMax: aria.valueMax,
          ariaDisabled: aria.disabled,
          ariaValueText: aria.valueText,
        }
      },
      /** 异步测量轨道矩形（createSelectorQuery 在组件实例上选择自身内部节点） */
      queryTrackRect(this: LhSliderInstance): Promise<{ left: number; width: number } | null> {
        return new Promise((resolve) => {
          try {
            const query = this.createSelectorQuery() as {
              select: (selector: string) => {
                boundingClientRect: () => {
                  exec: (callback: (result: unknown[]) => void) => void
                }
              }
            }
            query
              .select('.lh-slider__track')
              .boundingClientRect()
              .exec((result) => {
                const rect = result?.[0] as { left: number; width: number } | undefined
                resolve(rect && rect.width > 0 ? { left: rect.left, width: rect.width } : null)
              })
          } catch {
            resolve(null)
          }
        })
      },
      /** 按触摸点 x 坐标更新值（拖动中共用：start / move） */
      updateValueFromClientX(this: LhSliderInstance, clientX: number) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        const rect = this.trackRect
        if (!rect || !rect.width) return
        const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
        const raw = getSliderValueFromPercent(props, pct)
        let value: number | [number, number]
        if (props.range) {
          if (!this.dragThumb) {
            const current = getCurrentValue(props) as [number, number]
            this.dragThumb =
              Math.abs(raw - current[0]) <= Math.abs(raw - current[1]) ? 'start' : 'end'
          }
          value = applyRangeValue(props, raw, this.dragThumb)
        } else {
          value = raw
        }
        this.setData({ value, ...this.buildViewState({ ...props, value }) })
        this.triggerEvent('input', { value })
      },
      onTrackTouchStart(this: LhSliderInstance, e: AlipayTouchEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        if (props.disabled) return
        const touch = firstTouch(e)
        if (!touch) return
        // 同步先按落点更新一次（测量未完成时按兵不动，避免拖动初始跳变）
        void this.queryTrackRect().then((rect) => {
          if (!rect || props.disabled) return
          this.trackRect = rect
          this.dragThumb = null
          this.updateValueFromClientX(touch.clientX)
        })
      },
      onTrackTouchMove(this: LhSliderInstance, e: AlipayTouchEvent) {
        if (!this.trackRect) return
        const touch = firstTouch(e)
        if (!touch) return
        this.updateValueFromClientX(touch.clientX)
      },
      onTrackTouchEnd(this: LhSliderInstance) {
        if (!this.trackRect) return
        const props = normalizePropsKeys(this.properties) as unknown as LhSliderProps
        const value = getCurrentValue(props)
        this.trackRect = null
        this.dragThumb = null
        this.triggerEvent('change', { value })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSliderOptions())
}
