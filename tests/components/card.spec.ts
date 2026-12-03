/**
 * lh-card 逻辑层单测（share core card 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_CARD_DEFAULTS,
  getCardClasses,
} from '../../src/components/lh-card/logic'
import type { LhCardProps } from '../../src/components/lh-card/logic'

const base: LhCardProps = { ...LH_CARD_DEFAULTS }

describe('lh-card logic', () => {
  it('默认值与 LH_CARD_DEFAULTS 一致', () => {
    expect(LH_CARD_DEFAULTS.title).toBe('')
    expect(LH_CARD_DEFAULTS.shadow).toBe('always')
    expect(LH_CARD_DEFAULTS.clickable).toBe(false)
    expect(LH_CARD_DEFAULTS.loading).toBe(false)
  })

  it('默认形态：基类 + always 阴影', () => {
    expect(getCardClasses(base)).toEqual(['lh-card', 'lh-card--shadow-always'])
  })

  it('hover 档在小程序渲染为 always（无 hover 语义，端内映射）', () => {
    expect(getCardClasses({ ...base, shadow: 'hover' })).toContain('lh-card--shadow-always')
    expect(getCardClasses({ ...base, shadow: 'hover' })).not.toContain('lh-card--shadow-hover')
  })

  it('never 档关闭阴影', () => {
    expect(getCardClasses({ ...base, shadow: 'never' })).toContain('lh-card--shadow-never')
  })

  it('clickable / loading 修饰类', () => {
    const classes = getCardClasses({ ...base, clickable: true, loading: true })
    expect(classes).toContain('lh-card--clickable')
    expect(classes).toContain('lh-card--loading')
    expect(getCardClasses(base)).not.toContain('lh-card--clickable')
    expect(getCardClasses(base)).not.toContain('lh-card--loading')
  })

  it('组合形态成套产出', () => {
    expect(getCardClasses({ title: '', shadow: 'hover', clickable: true, loading: true })).toEqual(
      ['lh-card', 'lh-card--shadow-always', 'lh-card--clickable', 'lh-card--loading'],
    )
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getCardClasses({ ...base, clickable: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
