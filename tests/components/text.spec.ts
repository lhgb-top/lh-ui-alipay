/**
 * lh-text 逻辑层单测（share core text 契约的端侧包装）
 */
import { describe, expect, it, vi } from 'vitest'
import {
  getCopyText,
  getEllipsisStyleString,
  getTextClasses,
  getTextContentStyle,
  LH_TEXT_DEFAULTS,
} from '../../src/components/lh-text/logic'
import type { LhTextProps } from '../../src/components/lh-text/logic'

const base: LhTextProps = { ...LH_TEXT_DEFAULTS }

describe('lh-text logic', () => {
  it('默认值与 LH_TEXT_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_TEXT_DEFAULTS.level).toBe('p')
    expect(LH_TEXT_DEFAULTS.type).toBe('default')
    expect(LH_TEXT_DEFAULTS.ellipsis).toBe(false)
    expect(LH_TEXT_DEFAULTS.copyable).toBe(false)
    expect(LH_TEXT_DEFAULTS.copyLabel).toBe('复制')
    expect(LH_TEXT_DEFAULTS.copyText).toBe('')
  })

  it('容器类名：基类 + 排版级别 + 语义色 + 布尔修饰（share getTextClassNames 真源）', () => {
    expect(getTextClasses(base)[0]).toBe('lh-text')
    expect(getTextClasses({ ...base, level: 'h1' })).toContain('lh-text--h1')
    expect(getTextClasses({ ...base, type: 'danger' })).toContain('lh-text--danger')
    expect(getTextClasses({ ...base, strong: true })).toContain('lh-text--strong')
    expect(getTextClasses({ ...base, mark: true })).toContain('lh-text--mark')
    expect(getTextClasses({ ...base, code: true })).toContain('lh-text--code')
    expect(getTextClasses({ ...base, disabled: true })).toContain('lh-text--disabled')
  })

  it('单行省略落 --ellipsis 类；多行省略走 -webkit-line-clamp 内联样式', () => {
    expect(getTextClasses({ ...base, ellipsis: true })).toContain('lh-text--ellipsis')
    const style = getEllipsisStyleString({ ...base, ellipsis: 2 })
    expect(style).toContain('-webkit-line-clamp: 2;')
    expect(getEllipsisStyleString(base)).toBe('')
  })

  it('underline 修饰落到内容 text 节点内联样式（view 无文本装饰渲染能力）', () => {
    expect(getTextContentStyle({ ...base, underline: true })).toContain(
      'text-decoration-line: underline;',
    )
    expect(getTextContentStyle(base)).toBe('')
  })

  it('复制内容归一：copy-text 未传时告警回退空串（MP 无插槽文本探测）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      expect(getCopyText({ ...base, copyable: true, copyText: '' })).toBe('')
      expect(warn).toHaveBeenCalled()
      expect(getCopyText({ ...base, copyable: false, copyText: '' })).toBe('')
      expect(getCopyText({ ...base, copyable: true, copyText: '水墨丹青' })).toBe('水墨丹青')
    } finally {
      warn.mockRestore()
    }
  })
})
