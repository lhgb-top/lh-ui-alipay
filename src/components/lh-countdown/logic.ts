/**
 * lh-countdown 组件逻辑胶水（引 share core/countdown 纯函数）
 *
 * 墙钟差值驱动（后台切换不漂移）；受控直显（modelValue 传入不自驱动），
 * 非受控（time + autoStart）走 setInterval ticker。segments 供 axml 逐段渲染
 * （令牌段 __value / 字面量段 __sep），values 是各令牌的本位展示值。
 */
import {
  computeRemaining,
  formatCountdown,
  getCountdownAria,
  getCountdownClassNames,
  parseCountdownFormat,
} from '@lh-ui/share/lib/core/countdown/logic'
import type { LhCountdownProps } from './types'

export type { LhCountdownProps } from './types'

const TOKENS = new Set(['DD', 'HH', 'mm', 'ss', 'S'])

/** 是否为格式化令牌段（axml 逐段渲染的分支判定） */
export function isCountdownToken(seg: string): boolean {
  return TOKENS.has(seg)
}

/** 逐段渲染视图状态（类名 / 片段数组 / 各令牌本位值 / 可达名称 / 段标记） */
export function buildCountdownViewState(
  props: LhCountdownProps,
  remaining: number,
): Record<string, unknown> {
  const clamped = Number.isFinite(remaining) && remaining > 0 ? Math.floor(remaining) : 0
  const hasDays = (props.format ?? '').includes('DD')
  const pad = (n: number, width = 2) => String(n).padStart(width, '0')
  const formatted = formatCountdown(remaining, props.format ?? 'HH:mm:ss')
  const aria = getCountdownAria({ label: props.ariaLabel || undefined, formatted })
  const segments = parseCountdownFormat(props.format ?? 'HH:mm:ss')
  return {
    classes: getCountdownClassNames({ disabled: props.disabled }),
    segments,
    tokenFlags: segments.map((seg) => isCountdownToken(seg)),
    values: {
      DD: pad(Math.floor(clamped / 86_400_000)),
      HH: pad(hasDays ? Math.floor(clamped / 3_600_000) % 24 : Math.floor(clamped / 3_600_000)),
      mm: pad(Math.floor(clamped / 60_000) % 60),
      ss: pad(Math.floor(clamped / 1_000) % 60),
      S: pad(clamped % 1000, 3),
    },
    ariaLabel: aria['aria-label'],
  }
}

/** 墙钟差值换算（真源 share core） */
export { computeRemaining, formatCountdown }
