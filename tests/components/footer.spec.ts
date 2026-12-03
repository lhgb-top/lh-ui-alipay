/**
 * lh-footer 逻辑层单测（纯容器，样式复用 lh-layout 净化产物）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_FOOTER_DEFAULTS,
  getFooterClasses,
} from '../../src/components/lh-footer/logic'
import type { LhFooterProps } from '../../src/components/lh-footer/logic'

const base: LhFooterProps = { ...LH_FOOTER_DEFAULTS }

describe('lh-footer logic', () => {
  it('默认值形态：纯容器无行为字段', () => {
    expect(LH_FOOTER_DEFAULTS).toEqual({})
  })

  it('类名固定为 lh-layout-footer（与 share BEM 对齐）', () => {
    expect(getFooterClasses(base)).toEqual(['lh-layout-footer'])
  })

  it('extraClass 合并入口：页面级覆写场景', () => {
    expect(getFooterClasses({ extraClass: 'my-footer' })).toEqual([
      'lh-layout-footer',
      'my-footer',
    ])
    expect(getFooterClasses({ extraClass: '' })).toEqual(['lh-layout-footer'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getFooterClasses({ extraClass: 'my-footer' }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
