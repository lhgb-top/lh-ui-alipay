/**
 * lh-countdown —— 支付宝小程序原生 Countdown 组件（批次 3 打样，随 M8 批次口径）
 *
 * 墙钟差值驱动（后台切换不漂移）；受控直显（model-value 传入不自驱动），
 * 非受控（time + auto-start）走 setInterval ticker。纯逻辑在 share
 * core/countdown；axml 逐段渲染（令牌段 __value / 字面量段 __sep）。
 *
 * 【平台差异登记】与 wxapp lh-countdown 同构，差异：
 * - ticker 用 setTimeout 链（setInterval 在支付宝 worker 支持但统一走
 *   wxapp 同款 setInterval 口径；detached 兜底摘除）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { buildCountdownViewState, computeRemaining, isCountdownToken } from './logic'
import type { LhCountdownProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhCountdownInstance extends AlipayComponentInstance {
  /** ticker 句柄 */
  timer: ReturnType<typeof setInterval> | null
  /** 非受控目标墙钟 / 暂停剩余 */
  endAt: number
  pausedRemaining: number
  remaining: number
  isControlled(): boolean
  buildTokenFlags(props: LhCountdownProps): boolean[]
  startTicker(): void
  stopTicker(): void
  step(): void
  start(): void
  pause(): void
  reset(): void
}

export function createLhCountdownOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: undefined },
      time: { type: null, value: undefined },
      format: { type: String, value: 'HH:mm:ss' },
      'auto-start': { type: Boolean, value: true },
      millisecond: { type: Boolean, value: false },
      disabled: { type: Boolean, value: false },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      segments: [] as string[],
      tokenFlags: [] as boolean[],
      values: {} as Record<string, string>,
      ariaLabel: '',
    },

    observers: {
      'model-value, format, disabled': function (this: LhCountdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        if (props.modelValue !== undefined) {
          // 受控直显：外部推进剩余毫秒，组件不自驱动
          this.stopTicker()
          this.remaining = props.modelValue
        }
        this.setData({
          ...buildCountdownViewState(props, this.remaining),
          tokenFlags: this.buildTokenFlags(props),
        })
      },
    },

    lifetimes: {
      attached(this: LhCountdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        this.timer = null
        this.pausedRemaining = 0
        this.remaining = props.modelValue !== undefined ? props.modelValue : (props.time ?? 0)
        this.setData({
          ...buildCountdownViewState(props, this.remaining),
          tokenFlags: this.buildTokenFlags(props),
        })
        if (props.modelValue === undefined && props.autoStart && !props.disabled) this.start()
      },
      detached(this: LhCountdownInstance) {
        this.stopTicker()
      },
    },

    methods: {
      isControlled(this: LhCountdownInstance): boolean {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        return props.modelValue !== undefined
      },

      buildTokenFlags(this: LhCountdownInstance, props: LhCountdownProps): boolean[] {
        const segments = buildCountdownViewState(props, this.remaining)
          .segments as string[]
        return segments.map((seg) => isCountdownToken(seg))
      },

      startTicker(this: LhCountdownInstance): void {
        if (this.timer !== null || this.isControlled()) return
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        if (props.disabled) return
        const interval = props.millisecond ? 16 : 250
        this.timer = setInterval(() => this.step(), interval)
        this.step()
      },

      stopTicker(this: LhCountdownInstance): void {
        if (this.timer !== null) {
          clearInterval(this.timer)
          this.timer = null
        }
      },

      step(this: LhCountdownInstance): void {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        this.remaining = computeRemaining(this.endAt, Date.now())
        this.setData(buildCountdownViewState(props, this.remaining))
        // 回写事件统一走 change（update:model-value 连字符+冒号事件名无法在 AXML 驼峰绑定）
        this.triggerEvent('change', { value: this.remaining })
        if (this.remaining <= 0) {
          this.stopTicker()
          this.triggerEvent('finish')
        }
      },

      /** 开始 / 恢复（非受控模式；pausedRemaining 为 0 时按 time 重新起算） */
      start(this: LhCountdownInstance): void {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        if (props.disabled) return
        const base = this.pausedRemaining > 0 ? this.pausedRemaining : (props.time ?? 0)
        this.endAt = Date.now() + base
        this.pausedRemaining = 0
        this.startTicker()
      },

      /** 暂停（记住剩余，供恢复） */
      pause(this: LhCountdownInstance): void {
        this.pausedRemaining = Math.max(0, this.endAt - Date.now())
        this.stopTicker()
      },

      /** 重置：回到 time 总时长，autoStart 时立即重启 */
      reset(this: LhCountdownInstance): void {
        const props = normalizePropsKeys(this.properties) as unknown as LhCountdownProps
        this.stopTicker()
        this.pausedRemaining = 0
        this.remaining = props.time ?? 0
        this.setData(buildCountdownViewState(props, this.remaining))
        this.triggerEvent('change', { value: this.remaining })
        if (props.autoStart) this.start()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCountdownOptions())
}
