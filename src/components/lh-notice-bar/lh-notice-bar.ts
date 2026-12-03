/**
 * lh-notice-bar —— 支付宝小程序原生 NoticeBar 公告栏组件
 * （新组件族批次 4）
 *
 * 【契约】props 与六端对齐：text（`\n` 多行逐条轮换）/ mode
 * （roll 跑马灯 / none 静止，默认 roll）/ speed（px/s，默认 60）/
 * delay（首播延迟 ms，默认 1000）/ closeable / left-icon。
 * 事件：close（关闭按钮点击，端内隐藏）/ replay（每轮循环重播时抛出，
 * 多行文案按行轮换的编排信号）。
 *
 * 【形态】横向通告条（share styles 的 lh-notice-bar：溢出隐藏 +
 * `__viewport` 视口 + `__content` 内联位移载体）；滚动几何（溢出判定 /
 * 时长换算 / 复制份数）全部为 share 纯函数，端上以 setData 驱动
 * `transform: translateX` 帧步进（LH_NOTICE_BAR_FRAME_MS ≈ 30fps，
 * 端上性能折衷，logic 头注释登记）。
 *
 * 【平台差异登记】
 * - **setData 驱动滚动**：web 端 CSS animation 的重启 / 轮换在小程序
 *   不可控，端上用 setTimeout + setInterval 编排「右沿进 → 左沿出」
 *   位移（share 契约距离 = 内容宽 + 容器宽）；每轮结束抛 replay，
 *   多行时切下一条并重新测量。
 * - **复制态测量**：滚动文案先经 setData 落 share noticeLoopText 的
 *   复制形态（回调确认渲染后）再测内容宽，位移终点以复制态真实宽
 *   为准（setData 的 callback 通路，支付宝渲染 flush 后触发）；
 *   测量任一环节失败 → 静态展示（降级路径必须保留，同 lh-popover 口径）。
 * - 支付宝无 nextTick 全局 API：测量经 setTimeout(0) 排到渲染 flush
 *   之后（与 lh-qrcode 同款口径）。
 * - 关闭为端内态（无 modelValue 契约）：close 按钮抛事件并隐藏，
 *   props 变化时观测者恢复显示（一次性关闭语义）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_NOTICE_BAR_FRAME_MS,
  createLhNoticeBarViewState,
  currentNoticeLine,
  resolveNoticeBarDisplayText,
  resolveNoticeBarRoll,
  type LhNoticeBarGeometry,
  type LhNoticeBarViewState,
} from './logic'
import { shouldRollNotice } from '@lh-ui/share/lib/core/notice-bar/logic'
import type { LhNoticeBarProps } from './logic'
import { LH_NOTICE_BAR_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** boundingClientRect 产出形态 */
interface RectLike {
  width?: number
}

/** 组件实例（非响应式字段 + 本组件方法） */
interface LhNoticeBarInstance extends AlipayComponentInstance {
  /** 帧步进定时器（滚动中） */
  rollTimer: ReturnType<typeof setInterval> | null
  /** 首播延迟定时器 */
  delayTimer: ReturnType<typeof setTimeout> | null
  /** 测量产出的几何（当前渲染态文案） */
  geometry: LhNoticeBarGeometry | null
  readProps(): LhNoticeBarProps
  updateViewState(): void
  scheduleMeasure(): void
  measure(): void
  applyStatic(): void
  applyGeometry(): void
  beginRoll(): void
  startRoll(): void
  stopRoll(): void
  onRollFrame(to: number, step: number): void
  onRollLoopEnd(): void
  onCloseTap(): void
  replay(): void
}

export function createLhNoticeBarOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      text: { type: String, value: LH_NOTICE_BAR_DEFAULTS.text },
      mode: { type: String, value: LH_NOTICE_BAR_DEFAULTS.mode },
      speed: { type: Number, value: LH_NOTICE_BAR_DEFAULTS.speed },
      delay: { type: Number, value: LH_NOTICE_BAR_DEFAULTS.delay },
      closeable: { type: Boolean, value: LH_NOTICE_BAR_DEFAULTS.closeable },
      'left-icon': { type: String, value: LH_NOTICE_BAR_DEFAULTS.leftIcon },
    },

    data: {
      classes: [] as string[],
      lines: [] as string[],
      lineIndex: 0,
      displayText: '',
      rolling: false,
      rollOffset: 0,
      ariaRole: 'region',
      ariaLabel: '',
      leftIcon: '',
      closeable: false,
      closed: false,
    } as LhNoticeBarViewState,

    observers: {
      'text, mode, speed, delay, closeable, left-icon': function (this: LhNoticeBarInstance) {
        // props 变化：重置端内关闭态与轮换下标，重新测量编排
        // （关闭为端内一次性态，props 变化即恢复显示）
        this.updateViewState()
        this.setData({ lineIndex: 0, closed: false })
        this.stopRoll()
        this.scheduleMeasure()
      },
    },

    lifetimes: {
      attached(this: LhNoticeBarInstance) {
        this.rollTimer = null
        this.delayTimer = null
        this.geometry = null
        this.updateViewState()
        this.scheduleMeasure()
      },
      detached(this: LhNoticeBarInstance) {
        this.stopRoll()
        if (this.delayTimer) {
          clearTimeout(this.delayTimer)
          this.delayTimer = null
        }
      },
    },

    methods: {
      readProps(this: LhNoticeBarInstance): LhNoticeBarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          text: (props.text as string) ?? '',
          mode: (props.mode as LhNoticeBarProps['mode']) ?? LH_NOTICE_BAR_DEFAULTS.mode,
          speed: (props.speed as number) ?? LH_NOTICE_BAR_DEFAULTS.speed,
          delay: (props.delay as number) ?? LH_NOTICE_BAR_DEFAULTS.delay,
          closeable: (props.closeable as boolean) ?? LH_NOTICE_BAR_DEFAULTS.closeable,
          leftIcon: (props.leftIcon as string) ?? '',
        }
      },

      updateViewState(this: LhNoticeBarInstance): void {
        const props = this.readProps()
        // 静态部分与 props 同步；滚动编排字段保留当前态（不重置位移）。
        // displayText 的 '' 视为未编排（空文案 / 首屏），交回 builder 按行解析；
        // 滚动中的复制态非空故保留（被 measure → beginRoll 链路接管）
        const current = this.data as Partial<LhNoticeBarViewState>
        const view = createLhNoticeBarViewState(props, {
          lineIndex: current.lineIndex ?? 0,
          displayText: current.displayText || undefined,
          rolling: current.rolling,
          rollOffset: current.rollOffset,
          closed: current.closed,
        })
        this.setData(view)
      },

      // 测量排到渲染 flush 之后（支付宝无 nextTick，setTimeout 0 等价）
      scheduleMeasure(this: LhNoticeBarInstance) {
        setTimeout(() => this.measure(), 0)
      },

      measure(this: LhNoticeBarInstance) {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        // 无 query → 静态降级（不溢出，不抛错）
        if (!query || typeof query.select !== 'function') {
          this.geometry = null
          this.applyStatic()
          return
        }
        try {
          query
            .select('.lh-notice-bar__viewport')
            .boundingClientRect()
            .select('.lh-notice-bar__content')
            .boundingClientRect()
            .exec((res) => {
            const viewport = res?.[0] as RectLike | undefined
            const content = res?.[1] as RectLike | undefined
            this.geometry = {
              containerWidth: Number(viewport?.width) || 0,
              contentWidth: Number(content?.width) || 0,
            }
            this.applyGeometry()
          })
        } catch (error) {
          console.warn('[lh-ui] lh-notice-bar 测量失败，降级静态展示：', error)
          this.geometry = null
          this.applyStatic()
        }
      },

      /** 不滚动形态：文案原样、位移归零（测量失败的统一降级路径） */
      applyStatic(this: LhNoticeBarInstance) {
        this.stopRoll()
        const line = currentNoticeLine(
          (this.data.lines as string[]) ?? [],
          (this.data.lineIndex as number) ?? 0,
        )
        this.setData({ displayText: line, rolling: false, rollOffset: 0 })
      },

      applyGeometry(this: LhNoticeBarInstance) {
        const props = this.readProps()
        const mode = props.mode ?? LH_NOTICE_BAR_DEFAULTS.mode
        const geometry = this.geometry ?? { containerWidth: 0, contentWidth: 0 }
        const line = currentNoticeLine(
          (this.data.lines as string[]) ?? [],
          (this.data.lineIndex as number) ?? 0,
        )
        if (!line) {
          this.applyStatic()
          return
        }
        // 容器宽未知（0）时 share 按溢出处理（MP 布局前口径）
        if (!shouldRollNotice(mode, geometry.contentWidth, geometry.containerWidth)) {
          this.applyStatic()
          return
        }
        // 滚动态：文案先落 share noticeLoopText 复制形态（setData 回调
        // 确认渲染后重测内容宽，位移终点以复制态真实宽为准）
        const looped = resolveNoticeBarDisplayText(line, mode, geometry)
        if ((this.data.displayText as string) !== looped) {
          this.setData({ displayText: looped, rolling: true }, () => this.measure())
          return
        }
        this.beginRoll()
      },

      beginRoll(this: LhNoticeBarInstance) {
        const props = this.readProps()
        const geometry = this.geometry ?? { containerWidth: 0, contentWidth: 0 }
        this.stopRoll()
        // 位移起点 = 容器宽（内容整体在视口右沿外，share 契约「右沿进」）
        this.setData({ rollOffset: geometry.containerWidth })
        // 首播延迟（delay ms；speed<=0 的兜底由 share noticeRollDurationMs
        // 与步进常量共同守卫）
        this.delayTimer = setTimeout(() => this.startRoll(), props.delay)
      },

      startRoll(this: LhNoticeBarInstance) {
        this.stopRoll()
        const props = this.readProps()
        const geometry = this.geometry ?? { containerWidth: 0, contentWidth: 0 }
        const { to } = resolveNoticeBarRoll(geometry, props.speed)
        // 帧步进：speed px/s × 帧间隔（speed<=0 回退默认速率，与 share
        // noticeRollDurationMs 的兜底口径一致）
        const speed = props.speed && props.speed > 0 ? props.speed : LH_NOTICE_BAR_DEFAULTS.speed
        const step = (speed * LH_NOTICE_BAR_FRAME_MS) / 1000
        this.rollTimer = setInterval(() => this.onRollFrame(to, step), LH_NOTICE_BAR_FRAME_MS)
      },

      onRollFrame(this: LhNoticeBarInstance, to: number, step: number) {
        const offset = (this.data.rollOffset as number) - step
        if (offset <= to) {
          // 一轮「右沿进 → 左沿出」完成：归位 + 抛 replay + 轮换
          this.setData({ rollOffset: to })
          this.onRollLoopEnd()
          return
        }
        this.setData({ rollOffset: offset })
      },

      onRollLoopEnd(this: LhNoticeBarInstance) {
        this.stopRoll()
        this.triggerEvent('replay')
        const lines = (this.data.lines as string[]) ?? []
        if (lines.length > 1) {
          // 多行：切下一条（循环到首条）；文案先落回原文再重测
          const next = (((this.data.lineIndex as number) ?? 0) + 1) % lines.length
          this.setData({ lineIndex: next, displayText: currentNoticeLine(lines, next) })
        }
        this.scheduleMeasure()
      },

      stopRoll(this: LhNoticeBarInstance) {
        if (this.rollTimer) {
          clearInterval(this.rollTimer)
          this.rollTimer = null
        }
      },

      onCloseTap(this: LhNoticeBarInstance) {
        // 端内关闭：抛事件 + 隐藏（text 变化时观测者重置显示）
        this.stopRoll()
        this.triggerEvent('close')
        this.setData({ closed: true })
      },

      /** 手动复播（selectComponent 通路）：重置轮换并重新测量编排 */
      replay(this: LhNoticeBarInstance) {
        this.stopRoll()
        this.setData({ lineIndex: 0, closed: false })
        this.scheduleMeasure()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNoticeBarOptions())
}
