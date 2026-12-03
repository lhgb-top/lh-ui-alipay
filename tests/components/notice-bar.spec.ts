/**
 * lh-notice-bar 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 滚动几何（多行拆分、是否溢出、滚动时长、无缝循环复制份数）真源在
 * share core/notice-bar（core 单测唯一一份在 share 仓）；这里测 alipay
 * 端的视图状态映射 + setData 驱动滚动的编排（测量 → 复制态重测 →
 * 首播延迟 → 帧步进 → 一轮结束抛 replay 并多行轮换），用假定时器与
 * createSelectorQuery mock（对齐 lh-qrcode / lh-popover spec 口径）。
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  LH_NOTICE_BAR_FRAME_MS,
  createLhNoticeBarViewState,
  currentNoticeLine,
  resolveNoticeBarDisplayText,
  resolveNoticeBarRoll,
} from '../../src/components/lh-notice-bar/logic'
import { createLhNoticeBarOptions } from '../../src/components/lh-notice-bar/lh-notice-bar'
import {
  LH_NOTICE_BAR_DEFAULTS,
  type LhNoticeBarProps,
} from '../../src/components/lh-notice-bar/types'
import {
  LH_NOTICE_BAR_DEFAULTS as SHARE_DEFAULTS,
  noticeLoopText,
  noticeRollDurationMs,
  shouldRollNotice,
} from '@lh-ui/share/lib/core/notice-bar/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhNoticeBarProps = { ...LH_NOTICE_BAR_DEFAULTS }

/** 内容宽查表（按当前展示文案：原文 400 / 复制态 810） */
const CONTENT_WIDTHS: Record<string, number> = {
  一条很长的公告文案: 400,
  '一条很长的公告文案\u00A0\u00A0一条很长的公告文案': 810,
  第二条公告: 500,
  '第二条公告\u00A0\u00A0第二条公告': 1010,
}

const LINE = '一条很长的公告文案'

interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  onCloseTap(): void
}

/** createSelectorQuery mock：链式 select/boundingClientRect/exec，按当前
 * 展示文案返回双 rect 宽度（对齐 lh-popover spec 的链式口径） */
function createFakeQuery(inst: FakeInstance) {
  const chain = {
    select: () => chain,
    boundingClientRect: () => chain,
    exec(cb: (res: unknown[]) => void) {
      const displayText = (inst.data.displayText as string) ?? ''
      cb([{ width: 200 }, { width: CONTENT_WIDTHS[displayText] ?? 300 }])
    },
  }
  return chain
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
  withQuery = true,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>, callback?: () => void) {
      Object.assign(inst.data, d)
      callback?.()
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    createSelectorQuery() {
      return withQuery ? createFakeQuery(inst) : null
    },
  } as unknown as FakeInstance
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

function patchProps(
  inst: FakeInstance,
  options: AlipayComponentOptions,
  patch: Record<string, unknown>,
) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

describe('lh-notice-bar logic（视图状态映射）', () => {
  it('LH_NOTICE_BAR_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_NOTICE_BAR_DEFAULTS.mode).toBe(SHARE_DEFAULTS.mode)
    expect(LH_NOTICE_BAR_DEFAULTS.speed).toBe(SHARE_DEFAULTS.speed)
    expect(LH_NOTICE_BAR_DEFAULTS.delay).toBe(SHARE_DEFAULTS.delay)
    expect(LH_NOTICE_BAR_DEFAULTS.closeable).toBe(SHARE_DEFAULTS.closeable)
    expect(LH_NOTICE_BAR_DEFAULTS.mode).toBe('roll')
    expect(LH_NOTICE_BAR_DEFAULTS.speed).toBe(60)
    expect(LH_NOTICE_BAR_DEFAULTS.delay).toBe(1000)
    expect(LH_NOTICE_BAR_DEFAULTS.closeable).toBe(false)
  })

  it('视图状态：根类名（--rollable / --closeable）+ 条目拆分 + aria', () => {
    const view = createLhNoticeBarViewState({ ...base, text: `${LINE}\n第二条公告` })
    expect(view.lines).toEqual([LINE, '第二条公告'])
    expect(view.classes).toContain('lh-notice-bar--rollable')
    expect(view.ariaRole).toBe('region')
    expect(view.ariaLabel).toBe(LINE)
    const closeable = createLhNoticeBarViewState({ ...base, closeable: true })
    expect(closeable.classes).toContain('lh-notice-bar--closeable')
    const none = createLhNoticeBarViewState({ ...base, mode: 'none' })
    expect(none.classes).not.toContain('lh-notice-bar--rollable')
  })

  it('当前条解析：下标轮换 + 空条目回零（currentNoticeLine）', () => {
    const lines = ['A', 'B', 'C']
    expect(currentNoticeLine(lines, 0)).toBe('A')
    expect(currentNoticeLine(lines, 2)).toBe('C')
    // 越界回绕
    expect(currentNoticeLine(lines, 3)).toBe('A')
    expect(currentNoticeLine(lines, -1)).toBe('C')
    expect(currentNoticeLine([], 0)).toBe('')
  })

  it('位移参数（share 契约：右沿进 → 左沿出，距离 = 内容 + 容器）', () => {
    const roll = resolveNoticeBarRoll({ containerWidth: 200, contentWidth: 810 }, 60)
    expect(roll.from).toBe(200)
    expect(roll.to).toBe(-810)
    // 时长换算 =（810 + 200）/ 60 × 1000（share noticeRollDurationMs 真源）
    expect(roll.durationMs).toBe(noticeRollDurationMs(810, 200, 60))
    // speed<=0 回退默认速率（函数内守卫，防 0 除）
    expect(resolveNoticeBarRoll({ containerWidth: 200, contentWidth: 810 }, 0).durationMs).toBe(
      noticeRollDurationMs(810, 200, 60),
    )
  })

  it('滚动判定与复制份数（share shouldRollNotice / noticeLoopText 真源）', () => {
    // mode != roll 不滚
    expect(shouldRollNotice('none', 810, 200)).toBe(false)
    // 内容未溢出不滚
    expect(shouldRollNotice('roll', 100, 200)).toBe(false)
    // 溢出滚动
    expect(shouldRollNotice('roll', 810, 200)).toBe(true)
    // 容器宽未知（0）按溢出处理
    expect(shouldRollNotice('roll', 100, 0)).toBe(true)
    // 复制：溢出时双份，未溢出原样
    expect(noticeLoopText('abc', 810, 200)).toBe('abc\u00A0\u00A0abc')
    expect(noticeLoopText('abc', 100, 200)).toBe('abc')
  })

  it('端侧复制形态换算：shouldRoll 为真时落 share noticeLoopText 复制文本', () => {
    expect(resolveNoticeBarDisplayText(LINE, 'roll', { containerWidth: 200, contentWidth: 810 })).toBe(
      `${LINE}\u00A0\u00A0${LINE}`,
    )
    expect(resolveNoticeBarDisplayText(LINE, 'roll', { containerWidth: 200, contentWidth: 100 })).toBe(
      LINE,
    )
  })
})

describe('lh-notice-bar Component 调度模拟', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhNoticeBarOptions().properties as Record<string, { value?: unknown }>
    expect(props.text?.value).toBe('')
    expect(props.mode?.value).toBe('roll')
    expect(props.speed?.value).toBe(60)
    expect(props.delay?.value).toBe(1000)
    expect(props['closeable']?.value).toBe(false)
    expect(props['left-icon']?.value).toBe('')
  })

  it('attached 产出首屏视图数据（条目拆分 + aria + 静止态位移）', () => {
    const inst = mount(createLhNoticeBarOptions(), { text: LINE })
    expect(inst.data.lines).toEqual([LINE])
    expect(inst.data.displayText).toBe(LINE)
    expect(inst.data.rolling).toBe(false)
    expect(inst.data.rollOffset).toBe(0)
    expect(inst.data.ariaLabel).toBe(LINE)
  })

  it('滚动编排：测量 → 复制态重测 → 首播延迟 → 帧步进位移', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LINE, delay: 0, speed: 60 })
    // 测量（setTimeout 0）→ 复制态 setData（回调重测）→ 起点位容器宽
    vi.advanceTimersByTime(0)
    expect(inst.data.displayText).toBe(`${LINE}\u00A0\u00A0${LINE}`)
    expect(inst.data.rolling).toBe(true)
    expect(inst.data.rollOffset).toBe(200)
    // 首播延迟（delay=0 的 timer 需再 tick 一次）后帧步进：
    // offset -= speed × 帧间隔 / 1000
    vi.advanceTimersByTime(1)
    vi.advanceTimersByTime(LH_NOTICE_BAR_FRAME_MS)
    const step = (60 * LH_NOTICE_BAR_FRAME_MS) / 1000
    expect(inst.data.rollOffset).toBeCloseTo(200 - step)
  })

  it('一轮结束抛 replay + 复位（高速一步跑完一轮）', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LINE, delay: 0, speed: 100000 })
    vi.advanceTimersByTime(0)
    // 首播延迟（delay=0 的 timer 需再 tick 一次）
    vi.advanceTimersByTime(1)
    // 一帧步进 3200px > 距离（200 + 810）→ 直接到底
    vi.advanceTimersByTime(LH_NOTICE_BAR_FRAME_MS)
    expect(inst.data.rollOffset).toBe(-810)
    expect(inst.events).toEqual([{ name: 'replay' }])
    // 复位重排（scheduleMeasure → setTimeout 0，需再 tick 一次）
    vi.advanceTimersByTime(1)
    expect(inst.data.rollOffset).toBe(200)
  })

  it('多行轮换：一轮结束切下一条并按新文案重测几何', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: `${LINE}\n第二条公告`, delay: 0, speed: 100000 })
    expect(inst.data.lineIndex).toBe(0)
    vi.advanceTimersByTime(0)
    vi.advanceTimersByTime(1)
    vi.advanceTimersByTime(LH_NOTICE_BAR_FRAME_MS)
    // 一轮结束：replay + lineIndex 推进 + 新文案
    expect(inst.data.lineIndex).toBe(1)
    expect(inst.data.displayText).toBe('第二条公告')
    // 重排后复制态与新几何（第二条 1010 宽）
    vi.advanceTimersByTime(1)
    expect(inst.data.displayText).toBe(`第二条公告\u00A0\u00A0第二条公告`)
    expect(inst.data.rollOffset).toBe(200)
    // 再一轮回到首条
    vi.advanceTimersByTime(1)
    vi.advanceTimersByTime(LH_NOTICE_BAR_FRAME_MS)
    expect(inst.data.lineIndex).toBe(0)
    expect(inst.events.filter((e) => e.name === 'replay')).toHaveLength(2)
  })

  it('mode=none：测量后静态展示（不滚动、位移归零、原文）', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LINE, mode: 'none' })
    vi.advanceTimersByTime(0)
    expect(inst.data.rolling).toBe(false)
    expect(inst.data.rollOffset).toBe(0)
    expect(inst.data.displayText).toBe(LINE)
    expect(inst.events).toEqual([])
  })

  it('内容未溢出：测量后静态展示（不进入复制态）', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: '短文案' })
    // 覆写 query：容器 500 宽于内容 100 → 不溢出
    // 覆写 query：容器 500 宽于内容 100 → 不溢出
    const wide: ReturnType<typeof createFakeQuery> = {
      select: () => wide,
      boundingClientRect: () => wide,
      exec: (cb: (res: unknown[]) => void) => cb([{ width: 500 }, { width: 100 }]),
    } as ReturnType<typeof createFakeQuery>
    ;(inst as FakeInstance & { createSelectorQuery: () => unknown }).createSelectorQuery = () => wide
    vi.advanceTimersByTime(0)
    expect(inst.data.rolling).toBe(false)
    expect(inst.data.rollOffset).toBe(0)
    expect(inst.data.displayText).toBe('短文案')
    expect(inst.events).toEqual([])
  })

  it('closeable：onCloseTap 抛 close + 端内隐藏', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LINE, closeable: true })
    inst.onCloseTap()
    expect(inst.events).toEqual([{ name: 'close' }])
    expect(inst.data.closed).toBe(true)
  })

  it('text 变化重置端内关闭态与轮换下标（observer 联动）', () => {
    const options = createLhNoticeBarOptions()
    const inst = mount(options, { text: LINE, closeable: true })
    inst.onCloseTap()
    expect(inst.data.closed).toBe(true)
    patchProps(inst, options, { text: '新公告' })
    expect(inst.data.closed).toBe(false)
    expect(inst.data.lineIndex).toBe(0)
  })

  it('无 query 环境（createSelectorQuery 缺失）静态降级，视图层不崩', () => {
    const inst = mount(createLhNoticeBarOptions(), { text: LINE }, false)
    vi.advanceTimersByTime(0)
    expect(inst.data.displayText).toBe(LINE)
    expect(inst.data.rolling).toBe(false)
  })

  it('空文案：静态空态（不滚动、展示空）', () => {
    const inst = mount(createLhNoticeBarOptions(), { text: '' })
    vi.advanceTimersByTime(0)
    expect(inst.data.lines).toEqual([])
    expect(inst.data.displayText).toBe('')
    expect(inst.data.rolling).toBe(false)
    expect(inst.data.ariaLabel).toBe('lh-notice-bar')
  })
})
