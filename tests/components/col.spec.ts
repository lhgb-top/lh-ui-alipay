/**
 * lh-col 逻辑层单测（share core grid 契约的端侧包装）
 *
 * grid-column 定位经 styleToString 序列化为 kebab-case
 * （grid-column: 5 / span 8; 形态）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_COL_DEFAULTS,
  getColClasses,
  getColStyleText,
} from '../../src/components/lh-col/logic'
import type { LhColProps } from '../../src/components/lh-col/logic'

const base: LhColProps = { ...LH_COL_DEFAULTS }

describe('lh-col logic', () => {
  it('默认值与 LH_COL_DEFAULTS 一致（默认整行 24 列）', () => {
    expect(LH_COL_DEFAULTS.span).toBe(24)
    expect(LH_COL_DEFAULTS.offset).toBe(0)
    expect(LH_COL_DEFAULTS.push).toBe(0)
    expect(LH_COL_DEFAULTS.pull).toBe(0)
  })

  it('默认形态：基类 + lh-col--24，纯 span 走 auto-placement', () => {
    expect(getColClasses(base)).toEqual(['lh-col', 'lh-col--24'])
    expect(getColStyleText(base)).toBe('grid-column: span 24;')
  })

  it('col 类名挂 span / offset 修饰（share getGridColClassNames 真源）', () => {
    const classes = getColClasses({ ...base, span: 8, offset: 4 })
    expect(classes).toContain('lh-col--8')
    expect(classes).toContain('lh-col--offset-4')
    // offset 0 不产出类
    expect(getColClasses({ ...base, span: 8, offset: 0 })).not.toContain('lh-col--offset-0')
    // span 0 不产出 span 类（不占列仅定位）
    expect(getColClasses({ ...base, span: 0 })).toEqual(['lh-col'])
  })

  it('span 钳制到 24 栅格（share clampSpan 真源）', () => {
    expect(getColClasses({ ...base, span: 30 })).toContain('lh-col--24')
    expect(getColClasses({ ...base, span: -2 })).toContain('lh-col--0')
    expect(getColClasses({ ...base, offset: 30 })).toContain('lh-col--offset-24')
  })

  it('grid-column 定位：offset + span（kebab-case 序列化形态）', () => {
    expect(getColStyleText({ ...base, span: 8, offset: 4 })).toContain('grid-column: 5 / span 8;')
    expect(getColStyleText({ ...base, span: 12 })).toContain('grid-column: span 12;')
  })

  it('push / pull 平移起止列号', () => {
    // offset 0 / push 2 / pull 0 / span 8 → start = 3
    expect(getColStyleText({ ...base, span: 8, push: 2 })).toContain('grid-column: 3 / span 8;')
    // pull 2 把起止拉回最左
    expect(getColStyleText({ ...base, span: 8, pull: 2 })).toContain('grid-column: 1 / span 8;')
    // span 0 + offset：占位到行尾（grid-column: <start> / 25）
    expect(getColStyleText({ ...base, span: 0, offset: 4 })).toContain('grid-column: 5 / 25;')
  })

  it('起止列号钳制不越出 24 列', () => {
    // span 20 + offset 10：start = min(11, 25-20=5) → 5
    expect(getColStyleText({ ...base, span: 20, offset: 10 })).toContain(
      'grid-column: 5 / span 20;',
    )
  })

  it('样式文本可直接喂 setData（合法 CSS 声明、无 camelCase 残留）', () => {
    const text = getColStyleText({ ...base, span: 8, offset: 4 })
    expect(text).toBe('grid-column: 5 / span 8;')
    expect(text).not.toMatch(/[a-z][A-Z]/)
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getColClasses({ ...base, span: 8, offset: 4 }).forEach((c) =>
      expect(typeof c).toBe('string'),
    )
  })
})
