/**
 * lh-badge 逻辑层单测（share core badge 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_BADGE_DEFAULTS,
  getBadgeClasses,
  getBadgeDisplayValue,
  isBadgeHidden,
  isBadgeZero,
} from '../../src/components/lh-badge/logic'
import type { LhBadgeProps } from '../../src/components/lh-badge/logic'

const base: LhBadgeProps = { ...LH_BADGE_DEFAULTS }

describe('lh-badge logic', () => {
  it('默认值与 LH_BADGE_DEFAULTS 一致', () => {
    expect(LH_BADGE_DEFAULTS.type).toBe('danger')
    expect(LH_BADGE_DEFAULTS.value).toBe('')
    expect(LH_BADGE_DEFAULTS.size).toBe('')
    expect(LH_BADGE_DEFAULTS.max).toBe(99)
    expect(LH_BADGE_DEFAULTS.isDot).toBe(false)
    expect(LH_BADGE_DEFAULTS.hidden).toBe(false)
    expect(LH_BADGE_DEFAULTS.showZero).toBe(false)
    expect(LH_BADGE_DEFAULTS.content).toBe('')
  })

  it('数值 0 判定：仅数字 0 命中（字符串 "0" 不算）', () => {
    expect(isBadgeZero(0)).toBe(true)
    expect(isBadgeZero('0')).toBe(false)
    expect(isBadgeZero(3)).toBe(false)
    expect(isBadgeZero('')).toBe(false)
  })

  it('数字超 max 封顶为 max+，等于 max 不封顶', () => {
    expect(getBadgeDisplayValue({ ...base, value: 120, max: 99 })).toBe('99+')
    expect(getBadgeDisplayValue({ ...base, value: 99, max: 99 })).toBe('99')
    expect(getBadgeDisplayValue({ ...base, value: 5, max: 99 })).toBe('5')
    expect(getBadgeDisplayValue({ ...base, value: 0, max: 99 })).toBe('0')
  })

  it('max 非正数不封顶（max > 0 才走封顶分支）', () => {
    expect(getBadgeDisplayValue({ ...base, value: 5, max: 0 })).toBe('5')
    expect(getBadgeDisplayValue({ ...base, value: 5, max: -1 })).toBe('5')
  })

  it('value 为字符串原样展示', () => {
    expect(getBadgeDisplayValue({ ...base, value: 'new' })).toBe('new')
  })

  it('content 优先于 value', () => {
    expect(getBadgeDisplayValue({ ...base, value: 5, max: 99, content: '新' })).toBe('新')
    // content 为空串回退 value
    expect(getBadgeDisplayValue({ ...base, value: 5, max: 99, content: '' })).toBe('5')
  })

  it('隐藏判定：显式 hidden；数值 0 默认隐藏，showZero 放行；圆点不受 0 门控', () => {
    expect(isBadgeHidden({ ...base, value: 0 })).toBe(true)
    expect(isBadgeHidden({ ...base, value: 0, showZero: true })).toBe(false)
    expect(isBadgeHidden({ ...base, value: 0, isDot: true })).toBe(false)
    expect(isBadgeHidden({ ...base, value: 3 })).toBe(false)
    expect(isBadgeHidden({ ...base, value: 'x' })).toBe(false)
    expect(isBadgeHidden({ ...base, hidden: true, value: 3 })).toBe(true)
  })

  it('class 挂 type / 隐藏 / dot / zero 修饰（share getBadgeClassNames 真源）', () => {
    const classes = getBadgeClasses({ ...base, value: 0, type: 'warning', isDot: true })
    expect(classes[0]).toBe('lh-badge')
    expect(classes).toContain('lh-badge--warning')
    expect(classes).toContain('lh-badge--dot')
    // 圆点形态绕过 0 门控：数值 0 仍挂 --zero
    expect(classes).toContain('lh-badge--zero')
    // 默认 value '' 不是数值 0，不挂 --zero
    expect(getBadgeClasses(base)).not.toContain('lh-badge--zero')
    // 隐藏挂 --hidden（模板按此收起角标）
    expect(getBadgeClasses({ ...base, hidden: true })).toContain('lh-badge--hidden')
    expect(getBadgeClasses({ ...base, value: 3 })).not.toContain('lh-badge--hidden')
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getBadgeClasses({ ...base, type: 'success', value: 3 }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
