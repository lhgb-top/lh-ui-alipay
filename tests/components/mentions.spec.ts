/**
 * lh-mentions 逻辑层单测（share core mentions 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  applyMention,
  buildMaskStyle,
  buildPopperStyle,
  extractMentions,
  filterMentionsOptions,
  getInitialPopperStyle,
  getMentionOptionAriaFields,
  getMentionOptionClasses,
  getMentionsClasses,
  getMentionsPanelRole,
  getMentionsTriggerAriaFields,
  getTrailingMentionContext,
  LH_MENTIONS_DEFAULTS,
} from '../../src/components/lh-mentions/logic'
import type { LhMentionsProps } from '../../src/components/lh-mentions/logic'
import type { LhMentionOption } from '@lh-ui/share/lib/core/mentions/types'

const options: LhMentionOption[] = [
  { label: '张三', value: 'zhangsan' },
  { label: '李四', value: 'lisi' },
  { label: '王五', value: 'wangwu', disabled: true },
]

const base: LhMentionsProps = { ...LH_MENTIONS_DEFAULTS, options }

describe('lh-mentions logic', () => {
  it('默认值与 LH_MENTIONS_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_MENTIONS_DEFAULTS.modelValue).toBe('')
    expect(LH_MENTIONS_DEFAULTS.prefix).toBe('@')
    expect(LH_MENTIONS_DEFAULTS.multiline).toBe(false)
    expect(LH_MENTIONS_DEFAULTS.disabled).toBe(false)
  })

  it('提及上下文以文本末尾为光标（MP 不可读取真实光标的端内口径）', () => {
    const context = getTrailingMentionContext('你好 @', base.prefix)
    expect(context.active).toBe(true)
    expect(context.searchText).toBe('')
    const context2 = getTrailingMentionContext('你好 @张', base.prefix)
    expect(context2.active).toBe(true)
    expect(context2.searchText).toBe('张')
    expect(getTrailingMentionContext('你好', base.prefix).active).toBe(false)
  })

  it('建议过滤（share filterMentionOptions 真源）', () => {
    expect(filterMentionsOptions(options, '张')).toHaveLength(1)
    expect(filterMentionsOptions(options, '')).toHaveLength(3)
  })

  it('选中写回 `prefix + label + 空格`（share insertMention 真源）', () => {
    const context = getTrailingMentionContext('你好 @', base.prefix)
    const next = applyMention('你好 @', context, options[0], base.prefix)
    expect(next).toBe('你好 @张三 ')
    expect(extractMentions('你好 @张三 与 @李四', base.prefix)).toEqual(['张三', '李四'])
  })

  it('容器与选项类名 / 弹层与遮罩内联样式', () => {
    expect(getMentionsClasses(base, false)).toEqual(['lh-mentions'])
    expect(getMentionsClasses(base, true)).toContain('lh-mentions--visible')
    expect(getMentionsClasses({ ...base, disabled: true }, false)).toContain(
      'lh-mentions--disabled',
    )
    expect(getMentionOptionClasses(options[0], false)).toEqual(['lh-mentions__option'])
    expect(getMentionOptionClasses(options[0], true)).toContain('lh-mentions__option--selected')
    expect(getMentionOptionClasses(options[2], false)).toContain('lh-mentions__option--disabled')
    expect(getInitialPopperStyle()).toContain('visibility: hidden;')
    expect(buildPopperStyle(10, 20, 2001, 300)).toContain('width: 300px;')
    expect(buildMaskStyle(2000)).toContain('width: 100%;')
  })

  it('aria 来自 share getMentionsTriggerAria / ListboxAria / OptionAria（展开 / 禁用联动）', () => {
    // 触发器：role=combobox + 展开态 / haspopup / controls
    const collapsed = getMentionsTriggerAriaFields(false)
    expect(collapsed.role).toBe('combobox')
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('listbox')
    expect(collapsed.controls).toBe('lh-mentions-panel')
    expect(getMentionsTriggerAriaFields(true).expanded).toBe(true)
    // 建议面板：role=listbox（share getMentionsListboxAria 真源）
    expect(getMentionsPanelRole()).toBe('listbox')
    // 候选项：role=option + aria-disabled（禁用项）
    const option = getMentionOptionAriaFields(options[0], false, 0)
    expect(option.role).toBe('option')
    expect(option.selected).toBe(false)
    expect(getMentionOptionAriaFields(options[2], false, 2).disabled).toBe(true)
  })
})
