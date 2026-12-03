/**
 * lh-input-tag 逻辑层单测（share core input-tag 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  commitInputTag,
  endsWithTrigger,
  getInputTagClasses,
  LH_INPUT_TAG_DEFAULTS,
  normalizeTrigger,
  removeTag,
  stripTrailingTrigger,
} from '../../src/components/lh-input-tag/logic'
import type { LhInputTagProps } from '../../src/components/lh-input-tag/logic'

const base: LhInputTagProps = { ...LH_INPUT_TAG_DEFAULTS }

describe('lh-input-tag logic', () => {
  it('默认值与 LH_INPUT_TAG_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_INPUT_TAG_DEFAULTS.modelValue).toEqual([])
    expect(LH_INPUT_TAG_DEFAULTS.trigger).toBe('enter')
    expect(LH_INPUT_TAG_DEFAULTS.max).toBe(0)
    expect(LH_INPUT_TAG_DEFAULTS.allowDuplicate).toBe(false)
    expect(LH_INPUT_TAG_DEFAULTS.readonly).toBe(false)
    expect(LH_INPUT_TAG_DEFAULTS.disabled).toBe(false)
  })

  it('容器类名（share getInputTagClassNames 真源）', () => {
    expect(getInputTagClasses(base)[0]).toBe('lh-input-tag')
    expect(getInputTagClasses({ ...base, disabled: true })).toContain('lh-input-tag--disabled')
    expect(getInputTagClasses({ ...base, readonly: true })).toContain('lh-input-tag--readonly')
  })

  it('触发键归一：非白名单值回退 enter（share isValidInputTagTrigger 真源）', () => {
    expect(normalizeTrigger('enter')).toBe('enter')
    expect(normalizeTrigger('comma')).toBe('comma')
    expect(normalizeTrigger('space')).toBe('space')
    expect(normalizeTrigger('tab')).toBe('enter')
  })

  it('尾字符触发判定（MP 无按键事件的端内口径）', () => {
    expect(endsWithTrigger('ab,', normalizeTrigger('comma'))).toBe(true)
    expect(endsWithTrigger('ab', normalizeTrigger('comma'))).toBe(false)
    expect(endsWithTrigger('a ', normalizeTrigger('space'))).toBe(true)
    expect(endsWithTrigger('a', normalizeTrigger('enter'))).toBe(false)
    expect(stripTrailingTrigger('ab,')).toBe('ab')
  })

  it('提交 / 删除（share insertInputTag / removeInputTag 真源）', () => {
    const first = commitInputTag([], ' 国风 ', base)
    expect(first.inserted).toBe(true)
    expect(first.tags).toEqual(['国风'])
    const dup = commitInputTag(['国风'], '国风', base)
    expect(dup.inserted).toBe(false)
    const dupAllowed = commitInputTag(['国风'], '国风', { ...base, allowDuplicate: true })
    expect(dupAllowed.inserted).toBe(true)
    const maxed = commitInputTag(['a', 'b'], 'c', { ...base, max: 2 })
    expect(maxed.inserted).toBe(false)
    // readonly / disabled 的守卫在 ts 层 commitDraft（share insertInputTag 不校验）
    expect(commitInputTag([], 'a', { ...base, readonly: true }).inserted).toBe(true)
    expect(removeTag(['a', 'b', 'c'], 1)).toEqual(['a', 'c'])
    expect(removeTag(['a'], 5)).toEqual(['a'])
  })
})
