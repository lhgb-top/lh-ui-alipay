/**
 * lh-tag 逻辑层单测（share core tag 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import { LH_TAG_DEFAULTS, getTagClasses } from '../../src/components/lh-tag/logic'
import type { LhTagProps } from '../../src/components/lh-tag/logic'

const base: LhTagProps = { ...LH_TAG_DEFAULTS }

describe('lh-tag logic', () => {
  it('默认值与 LH_TAG_DEFAULTS 一致', () => {
    expect(LH_TAG_DEFAULTS.type).toBe('default')
    expect(LH_TAG_DEFAULTS.size).toBeUndefined()
    expect(LH_TAG_DEFAULTS.closable).toBe(false)
    expect(LH_TAG_DEFAULTS.disabled).toBe(false)
    expect(LH_TAG_DEFAULTS.round).toBe(false)
    expect(LH_TAG_DEFAULTS.hit).toBe(false)
  })

  it('默认形态：基类 + type/default + 尺寸兜底 medium（share getTagClassNames 真源）', () => {
    expect(getTagClasses(base)).toEqual(['lh-tag', 'lh-tag--default', 'lh-tag--medium'])
  })

  it('type 语义修饰（白名单 success / warning / danger / info）', () => {
    expect(getTagClasses({ ...base, type: 'success' })).toContain('lh-tag--success')
    expect(getTagClasses({ ...base, type: 'warning' })).toContain('lh-tag--warning')
    expect(getTagClasses({ ...base, type: 'danger' })).toContain('lh-tag--danger')
    expect(getTagClasses({ ...base, type: 'info' })).toContain('lh-tag--info')
  })

  it('尺寸修饰：props > 全局配置兜底 > medium', () => {
    expect(getTagClasses({ ...base, size: 'small' })).toContain('lh-tag--small')
    expect(getTagClasses({ ...base, size: 'large' })).toContain('lh-tag--large')
    // 空串兜底 medium
    expect(getTagClasses({ ...base, size: '' })).toContain('lh-tag--medium')
  })

  it('closable / disabled / round / hit 修饰类边界', () => {
    const all = getTagClasses({
      ...base,
      closable: true,
      disabled: true,
      round: true,
      hit: true,
    })
    expect(all).toContain('lh-tag--closable')
    expect(all).toContain('lh-tag--disabled')
    expect(all).toContain('lh-tag--round')
    expect(all).toContain('lh-tag--hit')
    const none = getTagClasses({
      ...base,
      closable: false,
      disabled: false,
      round: false,
      hit: false,
    })
    expect(none).not.toContain('lh-tag--closable')
    expect(none).not.toContain('lh-tag--disabled')
    expect(none).not.toContain('lh-tag--round')
    expect(none).not.toContain('lh-tag--hit')
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getTagClasses({ ...base, size: 'small', closable: true }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
    expect(getTagClasses(base)[0]).toBe('lh-tag')
  })
})
