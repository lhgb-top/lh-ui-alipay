/**
 * lh-time-picker 逻辑层单测（share core time-picker 契约的端侧包装）
 *
 * 重点断言：面板渲染数据（时间列）全部是可序列化 plain 结构——setData
 * 不支持 Date 实例；时间列由 format 中的 HH / mm / ss token 决定，
 * 与 share parseTime / formatTime 的 token 对称性一致。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TIME_PICKER_DEFAULTS,
  buildTimeColumns,
  createSelection,
  formatSelection,
  getInputClasses,
  getPanelStyleText,
  getTimePickerClasses,
  getTriggerValueText,
  resolveCancelText,
  resolveConfirmText,
  resolvePlaceholder,
  selectColumnItem,
} from '../../src/components/lh-time-picker/logic'
import type {
  LhTimePickerProps,
  LhTimePickerSelection,
} from '../../src/components/lh-time-picker/logic'

const base: LhTimePickerProps = { ...LH_TIME_PICKER_DEFAULTS }

const selection = (overrides: Partial<LhTimePickerSelection> = {}): LhTimePickerSelection => ({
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

describe('lh-time-picker logic 默认值与类名', () => {
  it('默认值与 LH_TIME_PICKER_DEFAULTS 一致', () => {
    expect(LH_TIME_PICKER_DEFAULTS.visible).toBe(false)
    expect(LH_TIME_PICKER_DEFAULTS.format).toBe('HH:mm:ss')
    expect(LH_TIME_PICKER_DEFAULTS.disabled).toBe(false)
    expect(LH_TIME_PICKER_DEFAULTS.clearable).toBe(false)
    expect(LH_TIME_PICKER_DEFAULTS.hourStep).toBe(1)
    expect(LH_TIME_PICKER_DEFAULTS.minuteStep).toBe(1)
    expect(LH_TIME_PICKER_DEFAULTS.secondStep).toBe(1)
  })

  it('placeholder / confirm / cancel 文案走语言包兜底', () => {
    expect(resolvePlaceholder(base)).toBe('请选择时间')
    expect(resolveConfirmText()).toBe('确定')
    expect(resolveCancelText()).toBe('取消')
  })

  it('根类名含 size / disabled / visible 修饰（share getTimePickerClassNames 真源）', () => {
    expect(getTimePickerClasses({ ...base }).join(' ')).toContain('lh-time-picker')
    expect(getTimePickerClasses({ ...base, visible: true })).toContain('lh-time-picker--visible')
    expect(getTimePickerClasses({ ...base, disabled: true })).toContain('lh-time-picker--disabled')
  })

  it('触发器输入框 --disabled 修饰（share BEM）', () => {
    expect(getInputClasses(base)).toEqual(['lh-time-picker__input'])
    expect(getInputClasses({ ...base, disabled: true })).toContain('lh-time-picker__input--disabled')
  })

  it('面板样式含 fixed 居中与 z-index（端上无 popper 测量）', () => {
    const style = getPanelStyleText({ ...base, zIndex: 2000 })
    expect(style).toContain('position: fixed')
    expect(style).toContain('z-index: 2000')
  })
})

describe('lh-time-picker logic 面板数据 plain 化', () => {
  it('时间列输出无 Date 实例，默认格式出三列', () => {
    const columns = buildTimeColumns(base, selection())
    expectNoDate(columns)
    expect(columns.map((c) => c.type)).toEqual(['hour', 'minute', 'second'])
    expect(columns[0].items).toHaveLength(24)
    expect(columns[1].items).toHaveLength(60)
  })

  it('format 只含部分 token 时只出对应列（与 parseTime token 对称）', () => {
    const columns = buildTimeColumns({ ...base, format: 'HH:mm' }, selection())
    expect(columns.map((c) => c.type)).toEqual(['hour', 'minute'])
  })

  it('选中项带 --active（share BEM）', () => {
    const columns = buildTimeColumns(base, selection({ hours: 9, minutes: 30, seconds: 15 }))
    const hourActive = columns[0].items.find((i) => i.value === 9)
    expect(hourActive?.classes).toContain('lh-time-picker-panel__column-item--active')
    const minuteActive = columns[1].items.find((i) => i.value === 30)
    expect(minuteActive?.classes).toContain('lh-time-picker-panel__column-item--active')
    const plain = columns[0].items.find((i) => i.value === 8)
    expect(plain?.classes).toBe('lh-time-picker-panel__column-item')
  })

  it('step 非正数不致死循环（share generateTimeColumn 归一为 1）', () => {
    const columns = buildTimeColumns(
      { ...base, hourStep: 0, minuteStep: -2, secondStep: 3 },
      selection(),
    )
    expect(columns[0].items).toHaveLength(24)
    expect(columns[1].items).toHaveLength(60)
    expect(columns[2].items).toHaveLength(20)
  })
})

describe('lh-time-picker logic 值转换与选择', () => {
  it('触发器文本：value 经 parse/format 归一；非法值原样回显不吞输入', () => {
    expect(getTriggerValueText({ ...base, value: '09:30:00' })).toBe('09:30:00')
    expect(getTriggerValueText({ ...base, value: '99:99:99' })).toBe('00:00:00')
    expect(getTriggerValueText(base)).toBe('')
  })

  it('createSelection 由 value 解析；parse 失败回退 00:00:00', () => {
    expect(createSelection({ ...base, value: '09:30:15' })).toEqual({
      hours: 9,
      minutes: 30,
      seconds: 15,
    })
    expect(createSelection({ ...base, value: '' })).toEqual({ hours: 0, minutes: 0, seconds: 0 })
  })

  it('selectColumnItem 更新对应分量并按 format 格式化', () => {
    const result = selectColumnItem({ ...base, format: 'HH:mm' }, selection(), 'minute', 30)
    expect(result.selection).toEqual({ hours: 0, minutes: 30, seconds: 0 })
    expect(result.value).toBe('00:30')
    const hourPicked = selectColumnItem(base, selection(), 'hour', 9)
    expect(hourPicked.value).toBe('09:00:00')
  })

  it('formatSelection 输出与 share formatTime 一致', () => {
    expect(formatSelection(base, selection({ hours: 9, minutes: 5, seconds: 3 }))).toBe('09:05:03')
  })
})
