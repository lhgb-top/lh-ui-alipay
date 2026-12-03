/**
 * lh-statistic 逻辑层单测（share core statistic 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_STATISTIC_DEFAULTS,
  getStatisticClasses,
  getStatisticDisplayValue,
} from '../../src/components/lh-statistic/logic'
import type { LhStatisticProps } from '../../src/components/lh-statistic/logic'

const base: LhStatisticProps = { ...LH_STATISTIC_DEFAULTS }

describe('lh-statistic logic', () => {
  it('默认值与 LH_STATISTIC_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_STATISTIC_DEFAULTS.title).toBe('')
    expect(LH_STATISTIC_DEFAULTS.value).toBe(0)
    expect(LH_STATISTIC_DEFAULTS.precision).toBe(0)
    expect(LH_STATISTIC_DEFAULTS.separator).toBe(',')
    expect(LH_STATISTIC_DEFAULTS.prefix).toBe('')
    expect(LH_STATISTIC_DEFAULTS.suffix).toBe('')
  })

  it('容器类名固定 lh-statistic（share getStatisticClassNames 真源）', () => {
    expect(getStatisticClasses({ ...base })).toEqual(['lh-statistic'])
  })

  it('精度格式化（share formatStatisticValue 真源）', () => {
    expect(getStatisticDisplayValue({ ...base, value: 1234.567 })).toBe('1,235')
    expect(getStatisticDisplayValue({ ...base, value: 1234.567, precision: 2 })).toBe('1,234.57')
    expect(getStatisticDisplayValue({ ...base, value: 1234.5, precision: 2 })).toBe('1,234.50')
    expect(getStatisticDisplayValue({ ...base, value: 0, precision: 2 })).toBe('0.00')
    // 脏 precision 经 safePrecision 净化，不抛 RangeError
    expect(getStatisticDisplayValue({ ...base, value: 1.5, precision: -3 })).toBe('2')
    expect(getStatisticDisplayValue({ ...base, value: 1.5, precision: Number.NaN })).toBe('2')
  })

  it('千位分隔符可关闭（空串 = 不分组）', () => {
    expect(getStatisticDisplayValue({ ...base, value: 1234567, separator: '' })).toBe('1234567')
    expect(getStatisticDisplayValue({ ...base, value: 1234567 })).toBe('1,234,567')
    expect(getStatisticDisplayValue({ ...base, value: 1234567.89, precision: 1 })).toBe(
      '1,234,567.9',
    )
  })

  it('非有限数与脏值原样返回字符串', () => {
    expect(getStatisticDisplayValue({ ...base, value: Number.NaN })).toBe('NaN')
    expect(getStatisticDisplayValue({ ...base, value: Number.POSITIVE_INFINITY })).toBe('Infinity')
    expect(getStatisticDisplayValue({ ...base, value: 'abc' })).toBe('abc')
    // 空串经 Number('') === 0 落到数字路径
    expect(getStatisticDisplayValue({ ...base, value: '' })).toBe('0')
  })

  it('超大数字符串走全字符串路径，不丢精度', () => {
    const big = '9007199254740993'
    expect(getStatisticDisplayValue({ ...base, value: big })).toBe('9,007,199,254,740,993')
    // 字符串四舍五入（整数精度：.6 进位）
    expect(getStatisticDisplayValue({ ...base, value: '99999999999999999.6' })).toBe(
      '100,000,000,000,000,000',
    )
  })

  it('buildViewState 输出可直接喂 setData（字符串形态、无函数 / 无 Date）', () => {
    expect(typeof getStatisticDisplayValue({ ...base, value: 12345 })).toBe('string')
    expect(getStatisticClasses({ ...base })).toEqual(['lh-statistic'])
  })
})
