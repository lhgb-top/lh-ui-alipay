/**
 * lh-aside 逻辑层单测（纯容器，样式复用 lh-layout 净化产物）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_ASIDE_DEFAULTS,
  getAsideClasses,
  getAsideStyleText,
} from '../../src/components/lh-aside/logic'
import type { LhAsideProps } from '../../src/components/lh-aside/logic'

const base: LhAsideProps = { ...LH_ASIDE_DEFAULTS }

describe('lh-aside logic', () => {
  it('默认宽度 300（number 视为 px）', () => {
    expect(LH_ASIDE_DEFAULTS.width).toBe(300)
  })

  it('类名固定为 lh-layout-aside（与 share BEM 对齐）', () => {
    expect(getAsideClasses(base)).toEqual(['lh-layout-aside'])
  })

  it('extraClass 合并入口：页面级覆写场景', () => {
    expect(getAsideClasses({ extraClass: 'my-aside' })).toEqual(['lh-layout-aside', 'my-aside'])
    expect(getAsideClasses({ extraClass: '' })).toEqual(['lh-layout-aside'])
  })

  it('宽度内联样式：number 补 px、string 原样（kebab-case 形态）', () => {
    expect(getAsideStyleText({ width: 240 })).toBe('width: 240px;')
    expect(getAsideStyleText({ width: '200px' })).toBe('width: 200px;')
    expect(getAsideStyleText({ width: '25%' })).toBe('width: 25%;')
  })

  it('width 未传走 LH_ASIDE_DEFAULTS 兜底（300 → 300px）', () => {
    expect(getAsideStyleText({})).toBe('width: 300px;')
    expect(getAsideStyleText({ width: undefined })).toBe('width: 300px;')
  })

  it('类名与样式输出可直接喂 setData（纯字符串形态）', () => {
    getAsideClasses({ extraClass: 'my-aside' }).forEach((c) => expect(typeof c).toBe('string'))
    expect(typeof getAsideStyleText({ width: 200 })).toBe('string')
  })
})
