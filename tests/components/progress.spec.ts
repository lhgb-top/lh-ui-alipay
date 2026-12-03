/**
 * lh-progress 逻辑层单测（share core progress 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_PROGRESS_CANVAS_FALLBACK_COLORS,
  LH_PROGRESS_DEFAULTS,
  getCircleDashArray,
  getClampedPercent,
  getProgressCanvasColors,
  getProgressBarStyle,
  getProgressClasses,
  getProgressText,
  getResolvedStatus,
} from '../../src/components/lh-progress/logic'
import type { LhProgressProps } from '../../src/components/lh-progress/logic'
import { getCircleCircumference } from '@lh-ui/share/lib/core/progress/logic'

const base: LhProgressProps = { ...LH_PROGRESS_DEFAULTS }

describe('lh-progress logic', () => {
  it('默认值与 LH_PROGRESS_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_PROGRESS_DEFAULTS.percentage).toBe(0)
    expect(LH_PROGRESS_DEFAULTS.type).toBe('line')
    expect(LH_PROGRESS_DEFAULTS.status).toBe('normal')
    expect(LH_PROGRESS_DEFAULTS.strokeWidth).toBe(6)
    expect(LH_PROGRESS_DEFAULTS.width).toBe(126)
    expect(LH_PROGRESS_DEFAULTS.showText).toBe(true)
    expect(LH_PROGRESS_DEFAULTS.color).toBe('')
  })

  it('百分比钳制到 [0, 100]（share clampPercent 真源）', () => {
    expect(getClampedPercent({ ...base, percentage: 50 })).toBe(50)
    expect(getClampedPercent({ ...base, percentage: 120 })).toBe(100)
    expect(getClampedPercent({ ...base, percentage: -10 })).toBe(0)
    expect(getClampedPercent({ ...base, percentage: Number.NaN })).toBe(0)
  })

  it('达到 100 自动视为 success（share resolveStatus 真源）', () => {
    expect(getResolvedStatus({ ...base, percentage: 100 })).toBe('success')
    expect(getResolvedStatus({ ...base, percentage: 99 })).toBe('normal')
    // 显式状态优先于自动推导
    expect(getResolvedStatus({ ...base, percentage: 100, status: 'exception' })).toBe('exception')
    expect(getResolvedStatus({ ...base, status: 'warning' })).toBe('warning')
  })

  it('类名按 type 修饰输出（circle 走 share --circle 修饰，2026-11-05 canvas 升级）', () => {
    expect(getProgressClasses({ ...base })[0]).toBe('lh-progress')
    expect(getProgressClasses({ ...base })).toContain('lh-progress--line')
    expect(getProgressClasses({ ...base, type: 'circle' })).toContain('lh-progress--circle')
    expect(getProgressClasses({ ...base, type: 'circle' })).not.toContain('lh-progress--line')
    expect(getProgressClasses({ ...base, percentage: 100 })).toContain('lh-progress--success')
    expect(getProgressClasses({ ...base, status: 'exception' })).toContain('lh-progress--exception')
    expect(getProgressClasses({ ...base, showText: false })).toContain('lh-progress--no-text')
    expect(getProgressClasses({ ...base })).not.toContain('lh-progress--no-text')
  })

  it('文字为取整百分比（share formatPercentText 真源）', () => {
    expect(getProgressText({ ...base, percentage: 42 })).toBe('42%')
    expect(getProgressText({ ...base, percentage: 42.4 })).toBe('42%')
    expect(getProgressText({ ...base, percentage: 42.6 })).toBe('43%')
    expect(getProgressText({ ...base, percentage: 150 })).toBe('100%')
  })

  it('已填充段内联样式：宽度百分比 + 状态色（share getProgressColor 真源）', () => {
    expect(getProgressBarStyle({ ...base, percentage: 30 })).toContain('width: 30%;')
    expect(getProgressBarStyle({ ...base, percentage: 30 })).toContain(
      'background-color: var(--lh-primary-color);',
    )
    expect(getProgressBarStyle({ ...base, percentage: 100 })).toContain(
      'background-color: var(--lh-success-color);',
    )
    expect(getProgressBarStyle({ ...base, status: 'exception' })).toContain(
      'background-color: var(--lh-danger-color);',
    )
    // 自定义色覆盖状态色
    expect(getProgressBarStyle({ ...base, color: '#f00' })).toContain('background-color: #f00;')
  })

  it('buildViewState 输出可直接喂 setData（字符串形态、无函数 / 无 Date）', () => {
    const style = getProgressBarStyle({ ...base, percentage: 66 })
    expect(typeof style).toBe('string')
    expect(getProgressText({ ...base })).toBe('0%')
    expect(getProgressClasses({ ...base }).every((c) => typeof c === 'string')).toBe(true)
  })

  it('circle 画布参数（getCircleDashArray）：圆心 / 半径 / 起止角 / 弧长', () => {
    const dash = getCircleDashArray(25, 126, 6)
    expect(dash.cx).toBe(63)
    expect(dash.cy).toBe(63)
    // 半径保证描边不出画布：(126 - 6) / 2
    expect(dash.radius).toBe(60)
    // 起始角 -π/2（12 点钟方向，对齐 plus 的 rotate(-90deg) 约定）
    expect(dash.startAngle).toBeCloseTo(-Math.PI / 2)
    // 25% → 顺时针扫四分之一圈
    expect(dash.endAngle).toBeCloseTo(-Math.PI / 2 + Math.PI / 2)
    // 弧长走 share getCircleCircumference 真源
    expect(dash.circumference).toBeCloseTo(getCircleCircumference(126, 6))
    expect(dash.progressLength).toBeCloseTo(dash.circumference / 4)
  })

  it('circle 画布参数：0% 起止重合、100% 闭环、越界与 NaN 钳制', () => {
    const zero = getCircleDashArray(0, 126, 6)
    expect(zero.endAngle).toBeCloseTo(zero.startAngle)
    expect(zero.progressLength).toBe(0)
    const full = getCircleDashArray(100, 126, 6)
    expect(full.endAngle).toBeCloseTo(zero.startAngle + Math.PI * 2)
    expect(full.progressLength).toBeCloseTo(full.circumference)
    // 越界由 share clampPercent 钳制
    expect(getCircleDashArray(150, 126, 6).progressLength).toBeCloseTo(
      getCircleDashArray(100, 126, 6).progressLength,
    )
    expect(getCircleDashArray(-10, 126, 6).progressLength).toBe(0)
    expect(getCircleDashArray(Number.NaN, 126, 6).progressLength).toBe(0)
  })

  it('circle 画布参数：strokeWidth 缺省取 LH_PROGRESS_DEFAULTS.strokeWidth', () => {
    expect(getCircleDashArray(50, 126).radius).toBe((126 - LH_PROGRESS_DEFAULTS.strokeWidth) / 2)
    expect(getCircleDashArray(50, 126).circumference).toBeCloseTo(
      getCircleCircumference(126, LH_PROGRESS_DEFAULTS.strokeWidth),
    )
  })

  it('canvas 取色（getProgressCanvasColors）：显式色优先，状态兜底走亮色令牌常量', () => {
    expect(LH_PROGRESS_CANVAS_FALLBACK_COLORS.normal).toBe('#2B4C7C')
    expect(LH_PROGRESS_CANVAS_FALLBACK_COLORS.success).toBe('#5B8C5A')
    expect(LH_PROGRESS_CANVAS_FALLBACK_COLORS.warning).toBe('#C4A35A')
    expect(LH_PROGRESS_CANVAS_FALLBACK_COLORS.exception).toBe('#B23A3A')
    expect(LH_PROGRESS_CANVAS_FALLBACK_COLORS.track).toBe('#EDE8E0')
    // 显式色优先（canvas strokeStyle 不解析 var(--lh-*)，见 logic.ts 登记）
    expect(getProgressCanvasColors({ ...base, color: '#f00' }).value).toBe('#f00')
    expect(getProgressCanvasColors(base).value).toBe('#2B4C7C')
    expect(getProgressCanvasColors({ ...base, percentage: 100 }).value).toBe('#5B8C5A')
    expect(getProgressCanvasColors({ ...base, status: 'exception' }).value).toBe('#B23A3A')
    expect(getProgressCanvasColors({ ...base, status: 'warning' }).value).toBe('#C4A35A')
    expect(getProgressCanvasColors(base).track).toBe('#EDE8E0')
  })
})
