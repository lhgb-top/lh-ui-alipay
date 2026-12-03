/**
 * lh-header 逻辑层单测（纯容器，样式复用 lh-layout 净化产物）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_HEADER_DEFAULTS,
  getHeaderClasses,
} from '../../src/components/lh-header/logic'
import type { LhHeaderProps } from '../../src/components/lh-header/logic'

const base: LhHeaderProps = { ...LH_HEADER_DEFAULTS }

describe('lh-header logic', () => {
  it('默认值形态：纯容器无行为字段', () => {
    expect(LH_HEADER_DEFAULTS).toEqual({})
  })

  it('类名固定为 lh-layout-header（与 share BEM 对齐）', () => {
    expect(getHeaderClasses(base)).toEqual(['lh-layout-header'])
  })

  it('extraClass 合并入口：页面级覆写场景', () => {
    expect(getHeaderClasses({ extraClass: 'my-header' })).toEqual([
      'lh-layout-header',
      'my-header',
    ])
    // 空串不产出空类名
    expect(getHeaderClasses({ extraClass: '' })).toEqual(['lh-layout-header'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getHeaderClasses({ extraClass: 'my-header' }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
