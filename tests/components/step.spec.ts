/**
 * lh-step 逻辑层单测（share core steps 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getStepDisplayText,
  getStepItemClasses,
  LH_STEP_DEFAULTS,
} from '../../src/components/lh-step/logic'
import type { LhStepProps } from '../../src/components/lh-step/logic'

const base: LhStepProps = { ...LH_STEP_DEFAULTS }

describe('lh-step logic', () => {
  it('默认值与 LH_STEP_DEFAULTS 一致（wxapp DEFAULTS + POSITION_DEFAULTS 合并对齐）', () => {
    expect(LH_STEP_DEFAULTS.title).toBe('')
    expect(LH_STEP_DEFAULTS.description).toBe('')
    expect(LH_STEP_DEFAULTS.icon).toBe('')
    expect(LH_STEP_DEFAULTS.index).toBe(-1)
    expect(LH_STEP_DEFAULTS.status).toBe('wait')
    expect(LH_STEP_DEFAULTS.clickable).toBe(false)
    expect(LH_STEP_DEFAULTS.lineLast).toBe(false)
  })

  it('类名：__item + 状态 + clickable / line-last 修饰（share getStepClassNames 真源）', () => {
    expect(getStepItemClasses({ ...base, status: 'wait' })).toEqual(['lh-steps__item', 'lh-steps__item--wait'])
    expect(getStepItemClasses({ ...base, status: 'process' })).toContain('lh-steps__item--process')
    expect(getStepItemClasses({ ...base, status: 'finish' })).toContain('lh-steps__item--finish')
    expect(getStepItemClasses({ ...base, status: 'error' })).toContain('lh-steps__item--error')
    expect(getStepItemClasses({ ...base, status: 'wait', clickable: true })).toContain(
      'lh-steps__item--clickable',
    )
    expect(getStepItemClasses({ ...base, status: 'wait', lineLast: true })).toContain(
      'lh-steps__item--line-last',
    )
  })

  it('图标回退链：icon > finish ✓ / error ✕ > 序号（index + 1）', () => {
    expect(getStepDisplayText(0, 'wait', '')).toBe('1')
    expect(getStepDisplayText(2, 'wait', '')).toBe('3')
    expect(getStepDisplayText(0, 'finish', '')).toBe('✓')
    expect(getStepDisplayText(0, 'error', '')).toBe('✕')
    expect(getStepDisplayText(0, 'finish', '★')).toBe('★')
    // 索引 -1（独立使用未传）回退 0 序号
    expect(getStepDisplayText(-1, 'wait', '')).toBe('0')
  })
})
