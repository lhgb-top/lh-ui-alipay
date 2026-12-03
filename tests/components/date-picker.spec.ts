/**
 * lh-date-picker 逻辑层单测（share core date-picker 契约的端侧包装）
 *
 * 重点断言：面板渲染数据（天 / 月 / 年 / 时间列）全部是可序列化 plain
 * 结构——setData 不支持 Date 实例，logic 层必须把 generateCalendarDays
 * 的 date 字段 plain 化（B5 经验教训 3）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DATE_PICKER_DEFAULTS,
  LH_DATE_PICKER_RANGE_SEPARATOR,
  buildDayGrid,
  buildMonthGrid,
  buildTimeColumns,
  buildWeekdays,
  buildYearGrid,
  createPanelState,
  getDatePickerClasses,
  getInputClasses,
  getPanelTitle,
  getPanelStyleText,
  getTriggerValueText,
  resolveCancelText,
  resolveConfirmText,
  resolvePlaceholder,
  selectDay,
  shiftPanelMonth,
  shiftPanelYearPage,
} from '../../src/components/lh-date-picker/logic'
import type {
  LhDatePickerPanelState,
  LhDatePickerPlainDay,
  LhDatePickerProps,
} from '../../src/components/lh-date-picker/logic'

const base: LhDatePickerProps = { ...LH_DATE_PICKER_DEFAULTS }

const panel = (overrides: Partial<LhDatePickerPanelState> = {}): LhDatePickerPanelState => ({
  year: 2026,
  month: 10, // 11 月
  viewMode: 'day',
  pickingStart: null,
  hours: 0,
  minutes: 0,
  seconds: 0,
  ...overrides,
})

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

describe('lh-date-picker logic 默认值与类名', () => {
  it('默认值与 LH_DATE_PICKER_DEFAULTS 一致', () => {
    expect(LH_DATE_PICKER_DEFAULTS.visible).toBe(false)
    expect(LH_DATE_PICKER_DEFAULTS.mode).toBe('date')
    expect(LH_DATE_PICKER_DEFAULTS.disabled).toBe(false)
    expect(LH_DATE_PICKER_DEFAULTS.clearable).toBe(false)
    expect(LH_DATE_PICKER_DEFAULTS.firstDayOfWeek).toBe(0)
    expect(LH_DATE_PICKER_DEFAULTS.minDate).toBe('')
    expect(LH_DATE_PICKER_DEFAULTS.maxDate).toBe('')
  })

  it('placeholder / confirm / cancel 文案走语言包兜底', () => {
    expect(resolvePlaceholder(base)).toBe('请选择日期')
    expect(resolveConfirmText()).toBe('确定')
    expect(resolveCancelText()).toBe('取消')
  })

  it('根类名含 size / disabled / visible 修饰（share getDatePickerClassNames 真源）', () => {
    expect(getDatePickerClasses({ ...base }).join(' ')).toContain('lh-date-picker')
    expect(getDatePickerClasses({ ...base, visible: true })).toContain('lh-date-picker--visible')
    expect(getDatePickerClasses({ ...base, disabled: true })).toContain('lh-date-picker--disabled')
  })

  it('触发器输入框 --disabled 修饰（share BEM）', () => {
    expect(getInputClasses(base)).toEqual(['lh-date-picker__input'])
    expect(getInputClasses({ ...base, disabled: true })).toContain('lh-date-picker__input--disabled')
  })

  it('面板样式含 fixed 居中与 z-index（端上无 popper 测量）', () => {
    const style = getPanelStyleText({ ...base, zIndex: 2000 })
    expect(style).toContain('position: fixed')
    expect(style).toContain('z-index: 2000')
  })
})

describe('lh-date-picker logic 面板数据 plain 化', () => {
  it('日网格输出无 Date 实例（generateCalendarDays 的 date 字段被丢弃）', () => {
    const days = buildDayGrid({ ...base, value: '2026-11-05' }, panel())
    expect(days.length).toBeGreaterThanOrEqual(28)
    expectNoDate(days)
    const first = days[0] as LhDatePickerPlainDay
    expect(typeof first.day).toBe('number')
    expect(typeof first.year).toBe('number')
    expect(typeof first.month).toBe('number')
    expect(typeof first.classes).toBe('string')
  })

  it('日网格类名使用 share BEM（__day + --selected/--today/--other/--disabled）', () => {
    const days = buildDayGrid({ ...base, value: '2026-11-05' }, panel())
    const selected = days.find((d) => d.day === 5 && d.month === 10)
    expect(selected?.classes).toContain('lh-date-picker-panel__day')
    expect(selected?.classes).toContain('lh-date-picker-panel--selected')
    const other = days.find((d) => !d.isCurrentMonth)
    expect(other?.classes).toContain('lh-date-picker-panel--other')
  })

  it('min-date / max-date 区间外禁用（share isDateDisabled 真源）', () => {
    const days = buildDayGrid(
      { ...base, minDate: '2026-11-03', maxDate: '2026-11-10' },
      panel(),
    )
    const before = days.find((d) => d.isCurrentMonth && d.day === 2)
    const inside = days.find((d) => d.isCurrentMonth && d.day === 5)
    const after = days.find((d) => d.isCurrentMonth && d.day === 11)
    expect(before?.classes).toContain('lh-date-picker-panel--disabled')
    expect(before?.isDisabled).toBe(true)
    expect(inside?.isDisabled).toBe(false)
    expect(after?.classes).toContain('lh-date-picker-panel--disabled')
  })

  it('月 / 年网格输出无 Date 实例且带 share BEM', () => {
    const months = buildMonthGrid({ ...base, mode: 'month', value: '2026-11' }, panel({ viewMode: 'month' }))
    expectNoDate(months)
    expect(months.length).toBe(12)
    const selected = months.find((m) => m.month === 10)
    expect(selected?.classes).toContain('lh-date-picker-panel__month-cell')
    expect(selected?.classes).toContain('lh-date-picker-panel--selected')

    const years = buildYearGrid({ ...base, mode: 'year', value: '2026' }, panel({ viewMode: 'year' }))
    expectNoDate(years)
    expect(years.length).toBe(12)
    expect(years.some((y) => y.classes.includes('lh-date-picker-panel--selected'))).toBe(true)
  })

  it('星期表头按 firstDayOfWeek 轮转（语言包 datepicker.weeks）', () => {
    expect(buildWeekdays(0)[0]).toBe('日')
    expect(buildWeekdays(1)[0]).toBe('一')
    expect(buildWeekdays(1)).toHaveLength(7)
    expect(buildWeekdays(6)[0]).toBe('六')
  })

  it('datetime 时间列输出无 Date 实例，选中项带 --active', () => {
    const cols = buildTimeColumns({ ...base, mode: 'datetime' }, panel({ hours: 9, minutes: 30, seconds: 0 }))
    expectNoDate(cols)
    expect(cols.map((c) => c.type)).toEqual(['hour', 'minute', 'second'])
    const hourActive = cols[0].items.find((i) => i.value === 9)
    expect(hourActive?.classes).toContain('lh-date-picker-panel__time-item--active')
    expect(cols[0].items).toHaveLength(24)
  })

  it('面板标题（日视图语言包插值 / 年视图区间）', () => {
    expect(getPanelTitle(base, panel())).toContain('2026')
    const yearTitle = getPanelTitle(base, panel({ viewMode: 'year', year: 2026 }))
    expect(yearTitle).toBe('2016 - 2027')
  })
})

describe('lh-date-picker logic 值转换与选择', () => {
  it('触发器文本：value 经 parse/format 归一；非法值原样回显不吞输入', () => {
    expect(getTriggerValueText({ ...base, value: '2026-11-05' })).toBe('2026-11-05')
    expect(getTriggerValueText({ ...base, value: '不是日期' })).toBe('不是日期')
    expect(getTriggerValueText(base)).toBe('')
  })

  it('range 触发器文本拼接分隔符', () => {
    const props = { ...base, mode: 'range' as const, value: `2026-11-01${LH_DATE_PICKER_RANGE_SEPARATOR}2026-11-05` }
    expect(getTriggerValueText(props)).toBe(`2026-11-01${LH_DATE_PICKER_RANGE_SEPARATOR}2026-11-05`)
  })

  it('createPanelState 由 value 定位年月；mode month/year 初始视图对应', () => {
    const p = createPanelState({ ...base, value: '2026-11-05' })
    expect(p.year).toBe(2026)
    expect(p.month).toBe(10)
    expect(p.viewMode).toBe('day')
    expect(createPanelState({ ...base, mode: 'month' }).viewMode).toBe('month')
    expect(createPanelState({ ...base, mode: 'year' }).viewMode).toBe('year')
    expect(createPanelState({ ...base, mode: 'datetime', value: '2026-11-05 09:30:00' }).hours).toBe(9)
  })

  it('月份 / 年份平移（calendar core shiftCalendarMonth 胶水）', () => {
    const p = shiftPanelMonth(panel(), 1)
    expect(p.month).toBe(11)
    expect(shiftPanelMonth(panel({ month: 0 }), -1).year).toBe(2025)
    expect(shiftPanelYearPage(panel(), 1).year).toBe(2038)
    expect(shiftPanelMonth(panel(), 0).month).toBe(10)
  })

  it('selectDay 单选：返回格式化值并清理 picking 状态', () => {
    const props = { ...base, value: '' }
    const day: LhDatePickerPlainDay = {
      key: '2026-11-5', year: 2026, month: 10, day: 5,
      isCurrentMonth: true, isToday: false, isDisabled: false, classes: '',
      ariaSelected: false, ariaDisabled: false,
    }
    const result = selectDay(props, panel(), day)
    expect(result.kind).toBe('picked')
    if (result.kind === 'picked') {
      expect(result.value).toBe('2026-11-05')
      expect(result.panel.pickingStart).toBeNull()
    }
  })

  it('selectDay 禁用日与非当前月日不响应', () => {
    const disabled: LhDatePickerPlainDay = {
      key: '2026-11-5', year: 2026, month: 10, day: 5,
      isCurrentMonth: true, isToday: false, isDisabled: true, classes: '',
      ariaSelected: false, ariaDisabled: true,
    }
    expect(selectDay(base, panel(), disabled).kind).toBe('none')
    const other: LhDatePickerPlainDay = {
      key: '2026-10-31', year: 2026, month: 9, day: 31,
      isCurrentMonth: false, isToday: false, isDisabled: false, classes: '',
      ariaSelected: false, ariaDisabled: false,
    }
    expect(selectDay(base, panel(), other).kind).toBe('none')
  })

  it('selectDay range：第一次点击 pending，第二次归一区间 picked', () => {
    const props = { ...base, mode: 'range' as const, value: '' }
    const day = (d: number): LhDatePickerPlainDay => ({
      key: `2026-11-${d}`, year: 2026, month: 10, day: d,
      isCurrentMonth: true, isToday: false, isDisabled: false, classes: '',
      ariaSelected: false, ariaDisabled: false,
    })
    const first = selectDay(props, panel(), day(5))
    expect(first.kind).toBe('pending')
    const second = selectDay(
      props,
      first.kind === 'pending' ? first.panel : panel(),
      day(1),
    )
    expect(second.kind).toBe('picked')
    if (second.kind === 'picked') {
      // 反序点击自动归一（share compareDate）
      expect(second.value).toBe(`2026-11-01${LH_DATE_PICKER_RANGE_SEPARATOR}2026-11-05`)
      expect(second.panel.pickingStart).toBeNull()
    }
  })

  it('selectDay datetime：保留面板时间分量', () => {
    const props = { ...base, mode: 'datetime' as const, value: '' }
    const day: LhDatePickerPlainDay = {
      key: '2026-11-5', year: 2026, month: 10, day: 5,
      isCurrentMonth: true, isToday: false, isDisabled: false, classes: '',
      ariaSelected: false, ariaDisabled: false,
    }
    const result = selectDay(props, panel({ hours: 9, minutes: 30, seconds: 15 }), day)
    expect(result.kind).toBe('picked')
    if (result.kind === 'picked') expect(result.value).toBe('2026-11-05 09:30:15')
  })

  it('日网格 range 拾取半程高亮（panel.pickingStart → --start）', () => {
    const props = { ...base, mode: 'range' as const, value: '' }
    const days = buildDayGrid(props, panel({ pickingStart: { year: 2026, month: 10, day: 3 } }))
    const start = days.find((d) => d.day === 3 && d.month === 10)
    expect(start?.classes).toContain('lh-date-picker-panel--start')
  })

  it('日网格 range 已提交区间填充 --in-range', () => {
    const props = {
      ...base,
      mode: 'range' as const,
      value: `2026-11-01${LH_DATE_PICKER_RANGE_SEPARATOR}2026-11-05`,
    }
    const days = buildDayGrid(props, panel())
    const middle = days.find((d) => d.day === 3 && d.month === 10)
    expect(middle?.classes).toContain('lh-date-picker-panel--in-range')
    const start = days.find((d) => d.day === 1 && d.month === 10)
    expect(start?.classes).toContain('lh-date-picker-panel--start')
    const end = days.find((d) => d.day === 5 && d.month === 10)
    expect(end?.classes).toContain('lh-date-picker-panel--end')
  })
})
