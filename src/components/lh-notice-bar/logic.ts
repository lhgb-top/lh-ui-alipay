/**
 * lh-notice-bar 组件逻辑胶水（引 share core/notice-bar 纯函数）
 *
 * 【契约】与各端 NoticeBar props 对齐：text / mode / speed / delay /
 * closeable / leftIcon；事件 close（关闭按钮点击）/ replay（每轮循环
 * 重播时抛出，多行文案按行轮换）。share 的 splitNoticeLines（`\n`
 * 拆条）、shouldRollNotice（溢出判定）、noticeRollDurationMs（时长
 * 换算）、noticeLoopText（无缝循环复制份数）、类名与 aria 函数是
 * 滚动几何真源；端上只做测量（SelectorQuery）+ setData 位移编排。
 *
 * 【平台差异登记】
 * - **setData 驱动滚动**：web 端走 CSS animation（share styles 的
 *   `__content` will-change: transform），小程序 animation 的重启 /
 *   轮换不可控，端上用 setModalTimer 式帧步进（LH_NOTICE_BAR_FRAME_MS
 *   帧间隔，步进 px = speed * 帧间隔 / 1000）驱动 `transform:
 *   translateX(-Npx)` 的 setData 更新；位移区间按 share 契约为
 *   「容器宽（右沿进）→ -(内容宽)（左沿出）」，一轮位移距离 =
 *   内容宽 + 容器宽，时长由 share noticeRollDurationMs 换算。
 * - **多行轮换**：share noticeLoopText 的复制份数针对单条文案；
 *   `\n` 多行时逐条轮换（每轮 replay 事件后切下一条，循环到首条），
 *   切换后重新测量（内容宽变化）。
 * - **测量**：createSelectorQuery 双选 `.lh-notice-bar__viewport` /
 *   `.__content` 的 boundingClientRect；测量失败（无 query / 无 rect /
 *   宽度 0）→ 按不溢出处理（静态展示，降级路径必须保留，同 lh-popover
 *   口径）。容器宽未知（<= 0）时 share shouldRollNotice 按溢出处理，
 *   端上取不到 width 则视为 0 交给 share 判定。
 * - 关闭为端内态（无 modelValue）：close 按钮抛 close 事件并隐藏，
 *   text 变化时恢复显示（观测者重置）。
 */
import {
  getNoticeBarAria,
  getNoticeBarClassNames,
  noticeLoopText,
  noticeRollDurationMs,
  shouldRollNotice,
  splitNoticeLines,
} from '@lh-ui/share/lib/core/notice-bar/logic'
import type { LhNoticeBarMode, LhNoticeBarProps } from './types'
import { LH_NOTICE_BAR_DEFAULTS } from './types'

export type { LhNoticeBarMode, LhNoticeBarProps } from './types'

/** 帧间隔（ms）：setData 驱动滚动的步进频率（≈30fps，端上性能折衷） */
export const LH_NOTICE_BAR_FRAME_MS = 32

/** 测量产出的几何（viewport / content 双 rect 收敛） */
export interface LhNoticeBarGeometry {
  /** 视口（容器）宽度 px */
  containerWidth: number
  /** 内容（当前条文案）宽度 px */
  contentWidth: number
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhNoticeBarViewState {
  [key: string]: unknown
  /** 根类名（lh-notice-bar + --rollable / --closeable 修饰） */
  classes: string[]
  /** 播报条目（share splitNoticeLines 真源） */
  lines: string[]
  /** 当前播报条下标（多行轮换） */
  lineIndex: number
  /** 当前展示文案（滚动时为 share noticeLoopText 的复制形态） */
  displayText: string
  /** 是否处于滚动态 */
  rolling: boolean
  /** 当前位移 px（translateX 基准；静止态 0） */
  rollOffset: number
  /** 无障碍角色（恒 region） */
  ariaRole: string
  /** 根可达名称（share getNoticeBarAria 兜底） */
  ariaLabel: string
  /** 左侧通告图标名（iconfont 语义类拼接由模板完成） */
  leftIcon: string
  /** 是否渲染关闭按钮 */
  closeable: boolean
  /** 端内关闭态（close 事件后隐藏；text 变化时观测者重置） */
  closed: boolean
}

/** 解析当前条（越界回零，空条目回空串） */
export function currentNoticeLine(lines: string[], lineIndex: number): string {
  if (lines.length === 0) return ''
  const idx = ((lineIndex % lines.length) + lines.length) % lines.length
  return lines[idx]
}

/**
 * 一轮滚动的位移参数（share 契约：右沿进 → 左沿出）
 *
 * 起点位移 = 容器宽（内容整体在视口右沿外），终点位移 = -(内容宽)
 * （内容整体移出左沿），位移距离 = 内容宽 + 容器宽，时长由 share
 * noticeRollDurationMs 换算（speed<=0 回退默认速率，函数内守卫）。
 */
export function resolveNoticeBarRoll(
  geometry: LhNoticeBarGeometry,
  speed?: number,
): { from: number; to: number; durationMs: number } {
  const { containerWidth, contentWidth } = geometry
  return {
    from: containerWidth,
    to: -contentWidth,
    durationMs: noticeRollDurationMs(contentWidth, containerWidth, speed),
  }
}

/**
 * 构建根视图状态：根类名 / 条目 / aria / 静止态位移。
 *
 * 滚动几何（rolling / rollOffset / displayText 的复制形态）由组件层
 * 测量后按 share 函数编排，本函数只产出与 props 同步的静态部分
 * （可被观测者安全重复调用，不干涉滚动编排）。
 */
export function createLhNoticeBarViewState(
  props: LhNoticeBarProps,
  overrides: Partial<LhNoticeBarViewState> = {},
): LhNoticeBarViewState {
  const lines = splitNoticeLines(props.text)
  const lineIndex = overrides.lineIndex ?? 0
  const displayText = overrides.displayText ?? currentNoticeLine(lines, lineIndex)
  return {
    classes: getNoticeBarClassNames({ mode: props.mode, closeable: props.closeable }),
    lines,
    lineIndex,
    displayText,
    rolling: overrides.rolling ?? false,
    rollOffset: overrides.rollOffset ?? 0,
    ariaRole: 'region',
    ariaLabel: getNoticeBarAria(displayText || undefined),
    leftIcon: props.leftIcon ?? '',
    closeable: props.closeable ?? LH_NOTICE_BAR_DEFAULTS.closeable,
    closed: overrides.closed ?? false,
  }
}

/**
 * 测量后决定滚动文案与形态（纯函数，编排由组件层驱动）：
 * shouldRollNotice 为真时文案走 share noticeLoopText 的复制形态
 * （溢出才复制；未溢出 / 静止模式原样）。
 */
export function resolveNoticeBarDisplayText(
  line: string,
  mode: LhNoticeBarMode,
  geometry: LhNoticeBarGeometry,
): string {
  if (!shouldRollNotice(mode, geometry.contentWidth, geometry.containerWidth)) return line
  return noticeLoopText(line, geometry.contentWidth, geometry.containerWidth)
}
