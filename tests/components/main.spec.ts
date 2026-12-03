/**
 * lh-main 逻辑层单测（纯容器，样式复用 lh-layout 净化产物）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_MAIN_DEFAULTS,
  getMainClasses,
} from '../../src/components/lh-main/logic'
import type { LhMainProps } from '../../src/components/lh-main/logic'

const base: LhMainProps = { ...LH_MAIN_DEFAULTS }

describe('lh-main logic', () => {
  it('默认值形态：纯容器无行为字段', () => {
    expect(LH_MAIN_DEFAULTS).toEqual({})
  })

  it('类名固定为 lh-layout-main（与 share BEM 对齐）', () => {
    expect(getMainClasses(base)).toEqual(['lh-layout-main'])
  })

  it('extraClass 合并入口：页面级覆写场景', () => {
    expect(getMainClasses({ extraClass: 'my-main' })).toEqual(['lh-layout-main', 'my-main'])
    expect(getMainClasses({ extraClass: '' })).toEqual(['lh-layout-main'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getMainClasses({ extraClass: 'my-main' }).forEach((c) => expect(typeof c).toBe('string'))
  })
})
