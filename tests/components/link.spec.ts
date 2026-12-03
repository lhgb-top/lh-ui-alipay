/**
 * lh-link 逻辑层单测（share core link 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getLinkClasses,
  getLinkTextContentStyle,
  LH_LINK_DEFAULTS,
} from '../../src/components/lh-link/logic'
import type { LhLinkProps } from '../../src/components/lh-link/logic'

const base: LhLinkProps = { ...LH_LINK_DEFAULTS }

describe('lh-link logic', () => {
  it('默认值与 LH_LINK_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_LINK_DEFAULTS.type).toBe('default')
    expect(LH_LINK_DEFAULTS.underline).toBe('hover')
    expect(LH_LINK_DEFAULTS.disabled).toBe(false)
  })

  it('容器类名：基类 + 语义色 + 禁用（share getLinkClassNames 真源）', () => {
    expect(getLinkClasses(base)[0]).toBe('lh-link')
    expect(getLinkClasses({ ...base, type: 'primary' })).toContain('lh-link--primary')
    expect(getLinkClasses({ ...base, type: 'danger' })).toContain('lh-link--danger')
    expect(getLinkClasses({ ...base, disabled: true })).toContain('lh-link--disabled')
    expect(getLinkClasses({ ...base, underline: 'always' })).toContain('lh-link--underline-always')
    expect(getLinkClasses({ ...base, underline: 'none' })).toContain('lh-link--underline-none')
  })

  it('下划线形态落到内容 text 节点内联样式：always 有、hover 端上无、none 显式无', () => {
    expect(getLinkTextContentStyle({ ...base, underline: 'always' })).toContain(
      'text-decoration-line: underline;',
    )
    expect(getLinkTextContentStyle({ ...base, underline: 'none' })).toContain(
      'text-decoration-line: none;',
    )
    // hover 形态端上无悬停语义：不产出内联样式
    expect(getLinkTextContentStyle(base)).toBe('')
  })
})
