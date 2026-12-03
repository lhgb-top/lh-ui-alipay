/**
 * lh-descriptions 逻辑层单测（share core descriptions 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DESCRIPTIONS_DEFAULTS,
  buildDescriptionsRows,
  buildDescriptionsViewState,
  getDescriptionsClasses,
} from '../../src/components/lh-descriptions/logic'
import type { LhDescriptionsProps } from '../../src/components/lh-descriptions/logic'
import type { LhDescriptionsItem } from '../../src/components/lh-descriptions/types'

const items: LhDescriptionsItem[] = [
  { label: '姓名', value: '李雷' },
  { label: '年龄', value: 28 },
  { label: '城市', value: '上海', span: 2 },
]

const base: LhDescriptionsProps = { ...LH_DESCRIPTIONS_DEFAULTS, items }

describe('lh-descriptions logic', () => {
  it('默认值与 LH_DESCRIPTIONS_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_DESCRIPTIONS_DEFAULTS.title).toBe('')
    expect(LH_DESCRIPTIONS_DEFAULTS.column).toBe(3)
    expect(LH_DESCRIPTIONS_DEFAULTS.border).toBe(false)
    expect(LH_DESCRIPTIONS_DEFAULTS.items).toEqual([])
  })

  it('根类名挂 --border 修饰（share getDescriptionsClassNames 真源）', () => {
    expect(getDescriptionsClasses(base)[0]).toBe('lh-descriptions')
    expect(getDescriptionsClasses(base)).not.toContain('lh-descriptions--border')
    expect(getDescriptionsClasses({ ...base, border: true })).toContain('lh-descriptions--border')
  })

  it('按 span 归一化换行：column=3 时 1+1+2 满行，末行补位（share buildDescriptionRows 真源）', () => {
    const rows = buildDescriptionsRows(base)
    // 3 列：姓名(1) + 年龄(1) + 城市(span 2 钳制到剩余 1) → 一行满
    expect(rows).toHaveLength(1)
    expect(rows[0].cells).toHaveLength(3)
    expect(rows[0].cells[2].label).toBe('城市')
    expect(rows[0].hasFiller).toBe(false)
  })

  it('非法 span 归一为 1（<=0 / 非数字）', () => {
    const bad: LhDescriptionsProps = {
      ...base,
      items: [{ label: 'A', value: '1', span: 0 }, { label: 'B', value: '2', span: -3 }, { label: 'C', value: '3', span: Number.NaN }],
    }
    const rows = buildDescriptionsRows(bad)
    expect(rows[0].cells).toHaveLength(3)
    rows[0].cells.forEach((cell) => expect(cell.contentStyle).toContain('flex: 0 0'))
  })

  it('超过整行 span 钳制到 column；末行不足时补位 filler', () => {
    const props: LhDescriptionsProps = {
      ...base,
      column: 2,
      items: [{ label: 'A', value: '1', span: 5 }, { label: 'B', value: '2' }],
    }
    const rows = buildDescriptionsRows(props)
    // 第一条 span 5 钳制到 2（整行）；B 占第二行 1 列，剩 1 列补位
    expect(rows).toHaveLength(2)
    expect(rows[0].cells).toHaveLength(1)
    expect(rows[1].cells).toHaveLength(1)
    expect(rows[1].hasFiller).toBe(true)
    expect(rows[1].fillerStyle).toContain('flex: 0 0')
  })

  it('column 非法值（<=0 / NaN）兜底为 1（端侧守卫，同 share 内部 safeColumn）', () => {
    // column=0 → 兜底 1 列：3 个条目各占一行，每行恰好 1 个单元格
    const rows = buildDescriptionsRows({ ...base, column: 0 })
    expect(rows).toHaveLength(3)
    rows.forEach((row) => expect(row.cells).toHaveLength(1))
    expect(buildDescriptionsRows({ ...base, column: Number.NaN }).length).toBeGreaterThan(0)
  })

  it('百分比 basis：label 与 content 各占单元格一半（column=3 → 16.67% / 内容按 span）', () => {
    const rows = buildDescriptionsRows(base)
    expect(rows[0].cells[0].labelStyle).toContain('flex: 0 0 16.666666666666668%')
    // span=1 的内容格：1*100/3 - 100/6 = 16.67%
    expect(rows[0].cells[0].contentStyle).toContain('flex: 0 0 16.666666666666668%')
    // 行内联样式带 display: flex（share __row 无 display，同 uniapp）
    expect(rows[0].rowStyle).toContain('display: flex')
  })

  it('value 归一：number 转字符串，undefined / null 渲染空串', () => {
    const props: LhDescriptionsProps = {
      ...base,
      items: [{ label: '计数', value: 42 }, { label: '空值', value: undefined as unknown as string }, { label: '空串', value: '' }],
    }
    const cells = buildDescriptionsRows(props)[0].cells
    expect(cells[0].value).toBe('42')
    expect(cells[1].value).toBe('')
    expect(cells[2].value).toBe('')
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 数组形态、无函数 / 无 Date）', () => {
    const state = buildDescriptionsViewState({ ...base, title: '用户信息' })
    expect(state.classes[0]).toBe('lh-descriptions')
    expect(state.hasTitle).toBe(true)
    expect(state.title).toBe('用户信息')
    // 未传 title：不渲染标题区
    expect(buildDescriptionsViewState(base).hasTitle).toBe(false)
    expect(buildDescriptionsViewState(base).title).toBe('')
    state.rows.forEach((row) => {
      expect(typeof row.rowStyle).toBe('string')
      expect(Array.isArray(row.cells)).toBe(true)
      row.cells.forEach((cell) => {
        expect(typeof cell.label).toBe('string')
        expect(typeof cell.value).toBe('string')
        expect(typeof cell.labelStyle).toBe('string')
        expect(typeof cell.contentStyle).toBe('string')
      })
    })
  })

  it('空 items 时无行（rows 为空数组，不报错）', () => {
    expect(buildDescriptionsRows(LH_DESCRIPTIONS_DEFAULTS)).toEqual([])
    expect(buildDescriptionsViewState(LH_DESCRIPTIONS_DEFAULTS).rows).toEqual([])
  })
})
