/**
 * lh-result 逻辑层单测（share core result 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getResultClasses,
  getResultIcon,
  LH_RESULT_DEFAULTS,
} from '../../src/components/lh-result/logic'
import type { LhResultProps } from '../../src/components/lh-result/logic'

const base: LhResultProps = { ...LH_RESULT_DEFAULTS }

describe('lh-result logic', () => {
  it('默认值与 LH_RESULT_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_RESULT_DEFAULTS.status).toBe('info')
    expect(LH_RESULT_DEFAULTS.iconSize).toBe(64)
    expect(LH_RESULT_DEFAULTS.title).toBe('')
    expect(LH_RESULT_DEFAULTS.subTitle).toBe('')
  })

  it('容器类名：基类 + 状态修饰（share getResultClassNames 真源）', () => {
    expect(getResultClasses(base)[0]).toBe('lh-result')
    expect(getResultClasses({ ...base, status: 'success' })).toContain('lh-result--success')
    expect(getResultClasses({ ...base, status: 'error' })).toContain('lh-result--error')
    expect(getResultClasses({ ...base, status: 'warning' })).toContain('lh-result--warning')
  })

  it('图标名：显式 icon 优先，未传回退状态默认图标（share getResultIconName 真源）', () => {
    expect(getResultIcon({ ...base, status: 'success' })).toBe('check')
    expect(getResultIcon({ ...base, status: 'error' })).toBe('error')
    expect(getResultIcon({ ...base, icon: 'star' })).toBe('star')
  })
})
