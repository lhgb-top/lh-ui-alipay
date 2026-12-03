/**
 * lh-tab-pane 逻辑层单测（端内可行子集契约）
 */
import { describe, expect, it } from 'vitest'
import { LH_TAB_PANE_DEFAULTS } from '../../src/components/lh-tab-pane/logic'

describe('lh-tab-pane logic', () => {
  it('默认值与 LH_TAB_PANE_DEFAULTS 一致（wxapp DEFAULTS + active 追加对齐）', () => {
    expect(LH_TAB_PANE_DEFAULTS.name).toBe('')
    expect(LH_TAB_PANE_DEFAULTS.label).toBe('')
    expect(LH_TAB_PANE_DEFAULTS.disabled).toBe(false)
    expect(LH_TAB_PANE_DEFAULTS.active).toBe(false)
  })
})
