/**
 * lh-calendar 逻辑层单测（share core calendar 契约的端侧包装）
 *
 * 重点断言：日历网格全部是可序列化 plain 结构（generateCalendarDays 输出
 * 的 date 字段被 plain 化，setData 不支持 Date 实例，B5 经验教训 3）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_CALENDAR_DEFAULTS,
  LH_CALENDAR_MULTIPLE_SEPARATOR,
  LH_CALENDAR_RANGE_SEPARATOR,
  buildDayGrid,
  buildWeekdays,
  createPanelState,
  getCalendarClasses,
  getPanelTitle,
  getPanelsStyleText,
  getTriggerValueText,
  resolveTodayText,
  selectCell,
  shiftPanel,
} from '../../src/components/lh-calendar/logic'
import type {
  LhCalendarPanelState,
  LhCalendarPlainCell,
  LhCalendarProps,
} from '../../src/components/lh-calendar/types'

const base: LhCalendarProps = { ...LH_CALENDAR_DEFAULTS }

const panel = (overrides: Partial<LhCalendarPanelState> = {}): LhCalendarPanelState => ({
  year: 2026,
  month: 10, // 11 月
  pickingStart: null,
  ...overrides,
})

const cell = (day: number, overrides: Partial<LhCalendarPlainCell> = {}): LhCalendarPlainCell =>
  ({
    key: `2026-10-${day}`,
    year: 2026,
    month: 10,
    day,
    isCurrentMonth: true,
    isToday: false,
    isDisabled: false,
    classes: '',
    ariaCurrent: '',
    ariaDisabled: false,
    ...overrides,
  }) as LhCalendarPlainCell

/** 递归断言 value 树中不含 Date 实例（setData 可序列化约束） */
function expectNoDate(value: unknown, path = 'root'): void {
  if (value instanceof Date) {
    throw new Error(`发现 Date 实例：${path}（setData 不支持）`)
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => expectNoDate(v, `${path}[${i}]`))
  } else if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      expectNoDate((value as Record<string, unknown>)[key], `${path}.${key}`)
    }
  }
}

describe('lh-calendar logic 默认值与类名', () => {
  it('默认值与 LH_CALENDAR_DEFAULTS 一致', () => {
    expect(LH_CALENDAR_DEFAULTS.selection).toBe('single')
    expect(LH_CALENDAR_DEFAULTS.firstDayOfWeek).toBe(0)
    expect(LH_CALENDAR_DEFAULTS.inputMode).toBe(false)
    expect(LH_CALENDAR_DEFAULTS.visible).toBe(true)
    expect(LH_CALENDAR_DEFAULTS.minDate).toBe('')
    expect(LH_CALENDAR_DEFAULTS.maxDate).toBe('')
  })

  it('根类名含 lh-calendar，input 模式追加 --input（share BEM）', () => {
    expect(getCalendarClasses(base)).toContain('lh-calendar')
    expect(getCalendarClasses({ ...base, inputMode: true })).toContain('lh-calendar--input')
    expect(getCalendarClasses(base)).not.toContain('lh-calendar--input')
  })

  it('今天按钮文案走语言包兜底', () => {
    expect(resolveTodayText()).toBe('今天')
  })

  it('input 模式面板样式含 z-index', () => {
    expect(getPanelsStyleText({ ...base, zIndex: 900 })).toContain('z-index: 900')
  })
})

describe('lh-calendar logic 面板数据 plain 化', () => {
  it('日网格输出无 Date 实例（generateCalendarDays 的 date 字段被丢弃）', () => {
    const cells = buildDayGrid({ ...base, value: '2026-11-05' }, panel())
    expect(cells.length).toBeGreaterThanOrEqual(28)
    expect(cells.length).toBeLessThanOrEqual(42)
    expectNoDate(cells)
    const first = cells[0] as LhCalendarPlainCell
    expect(typeof first.day).toBe('number')
    expect(typeof first.year).toBe('number')
    expect(typeof first.month).toBe('number')
    expect(typeof first.classes).toBe('string')
  })

  it('单元格类名使用 share BEM（__cell + --selected/--outside/--today）', () => {
    const cells = buildDayGrid({ ...base, value: '2026-11-05' }, panel())
    const selected = cells.find((c) => c.day === 5 && c.month === 10)
    expect(selected?.classes).toContain('lh-calendar__cell')
    expect(selected?.classes).toContain('lh-calendar__cell--selected')
    const outside = cells.find((c) => !c.isCurrentMonth)
    expect(outside?.classes).toContain('lh-calendar__cell--outside')
  })

  it('min/max 范围外禁用（share isCalendarDateDisabled 真源，反序区间归一）', () => {
    const cells = buildDayGrid(
      { ...base, minDate: '2026-11-20', maxDate: '2026-11-01' },
      panel(),
    )
    // 归一后区间 [11-01, 11-20]：端点内可选、区间外禁用
    const inside = cells.find((c) => c.isCurrentMonth && c.day === 10)
    expect(inside?.isDisabled).toBe(false)
    const far = cells.find((c) => c.isCurrentMonth && c.day === 25)
    expect(far?.isDisabled).toBe(true)
    // 无约束恒可选（share isCalendarDateDisabled 无 range 返回 false）
    const free = buildDayGrid(base, panel())
    expect(free.every((c) => !c.isDisabled)).toBe(true)
  })

  it('range 已提交区间填充 --in-range（不含端点，端点以 --selected 呈现）', () => {
    const props = {
      ...base,
      selection: 'range' as const,
      value: `2026-11-01${LH_CALENDAR_RANGE_SEPARATOR}2026-11-05`,
    }
    const cells = buildDayGrid(props, panel())
    const middle = cells.find((c) => c.day === 3 && c.month === 10)
    expect(middle?.classes).toContain('lh-calendar__cell--in-range')
    const start = cells.find((c) => c.day === 1 && c.month === 10)
    expect(start?.classes).toContain('lh-calendar__cell--selected')
    const after = cells.find((c) => c.day === 6 && c.month === 10)
    expect(after?.classes).not.toContain('lh-calendar__cell--in-range')
  })

  it('range 拾取半程高亮起点', () => {
    const props = { ...base, selection: 'range' as const, value: '' }
    const cells = buildDayGrid(
      props,
      panel({ pickingStart: { year: 2026, month: 10, day: 3 } }),
    )
    const start = cells.find((c) => c.day === 3 && c.month === 10)
    expect(start?.classes).toContain('lh-calendar__cell--selected')
  })

  it('multiple 多选：已选日全部带 --selected', () => {
    const props = {
      ...base,
      selection: 'multiple' as const,
      value: `2026-11-03${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-07`,
    }
    const cells = buildDayGrid(props, panel())
    expect(cells.find((c) => c.day === 3)?.classes).toContain('lh-calendar__cell--selected')
    expect(cells.find((c) => c.day === 7)?.classes).toContain('lh-calendar__cell--selected')
    expect(cells.find((c) => c.day === 4)?.classes).not.toContain('lh-calendar__cell--selected')
  })

  it('星期表头按 firstDayOfWeek 轮转（语言包 datepicker.weeks）', () => {
    expect(buildWeekdays(0)[0]).toBe('日')
    expect(buildWeekdays(1)[0]).toBe('一')
    expect(buildWeekdays(1)).toHaveLength(7)
  })

  it('面板标题走语言包 datepicker.panelTitle 插值', () => {
    expect(getPanelTitle(panel())).toBe('2026年11月')
  })
})

describe('lh-calendar logic 值转换与选择', () => {
  it('触发器文本按选择形态序列化', () => {
    expect(getTriggerValueText({ ...base, value: '2026-11-05' })).toBe('2026-11-05')
    const range = {
      ...base,
      selection: 'range' as const,
      value: `2026-11-01${LH_CALENDAR_RANGE_SEPARATOR}2026-11-05`,
    }
    expect(getTriggerValueText(range)).toBe(`2026-11-01${LH_CALENDAR_RANGE_SEPARATOR}2026-11-05`)
    const multi = {
      ...base,
      selection: 'multiple' as const,
      value: `2026-11-03${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-07`,
    }
    expect(getTriggerValueText(multi)).toBe(`2026-11-03${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-07`)
  })

  it('createPanelState 由 value 定位年月', () => {
    const p = createPanelState({ ...base, value: '2026-11-05' })
    expect(p.year).toBe(2026)
    expect(p.month).toBe(10)
    expect(p.pickingStart).toBeNull()
    const rangeP = createPanelState({
      ...base,
      selection: 'range' as const,
      value: `2026-11-01${LH_CALENDAR_RANGE_SEPARATOR}2026-11-05`,
    })
    expect(rangeP.month).toBe(10)
  })

  it('shiftPanel 月份平移跨年归一（share shiftCalendarMonth 真源）', () => {
    expect(shiftPanel(base, panel(), 1).month).toBe(11)
    expect(shiftPanel(base, panel({ month: 11 }), 1)).toEqual({
      year: 2027,
      month: 0,
      pickingStart: null,
    })
    expect(shiftPanel(base, panel({ month: 0 }), -1).year).toBe(2025)
  })

  it('selectCell 单选：返回 yyyy-MM-dd', () => {
    const result = selectCell(base, panel(), cell(5))
    expect(result.kind).toBe('picked')
    if (result.kind === 'picked') expect(result.value).toBe('2026-11-05')
  })

  it('selectCell 禁用日不响应（share isCalendarDateDisabled）', () => {
    const result = selectCell(
      { ...base, minDate: '2026-11-10', maxDate: '2026-11-20' },
      panel(),
      cell(5, { isDisabled: true }),
    )
    expect(result.kind).toBe('none')
  })

  it('selectCell range：第一次 pending，第二次归一区间 picked', () => {
    const props = { ...base, selection: 'range' as const, value: '' }
    const first = selectCell(props, panel(), cell(5))
    expect(first.kind).toBe('pending')
    const second = selectCell(
      props,
      first.kind === 'pending' ? first.panel : panel(),
      cell(1),
    )
    expect(second.kind).toBe('picked')
    if (second.kind === 'picked') {
      expect(second.value).toBe(`2026-11-01${LH_CALENDAR_RANGE_SEPARATOR}2026-11-05`)
      expect(second.panel.pickingStart).toBeNull()
    }
  })

  it('selectCell multiple：命中移除 / 未命中加入并排序（share toggleCalendarDate）', () => {
    const props = {
      ...base,
      selection: 'multiple' as const,
      value: `2026-11-03${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-07`,
    }
    const add = selectCell(props, panel(), cell(5))
    expect(add.kind).toBe('picked')
    if (add.kind === 'picked') {
      expect(add.value).toBe(`2026-11-03${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-05${LH_CALENDAR_MULTIPLE_SEPARATOR}2026-11-07`)
    }
    const remove = selectCell(
      { ...props },
      panel(),
      cell(3),
    )
    if (remove.kind === 'picked') {
      expect(remove.value).toBe('2026-11-07')
    }
  })
})
