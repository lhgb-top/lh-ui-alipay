/**
 * lh-pagination 逻辑层单测（share core pagination 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_PAGINATION_DEFAULTS,
  buildPaginationRange,
  getPageCountOf,
  getPaginationClasses,
  getSizeIndex,
  getSizeText,
  getTotalText,
  getNextPage,
  parseJumperPage,
  resolveDisplayCurrent,
  resolveInnerCurrent,
  resolveInnerCurrentForSize,
} from '../../src/components/lh-pagination/logic'
import type { LhPaginationProps } from '../../src/components/lh-pagination/logic'

const base: LhPaginationProps = { ...LH_PAGINATION_DEFAULTS }

describe('lh-pagination logic', () => {
  it('默认值与 LH_PAGINATION_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_PAGINATION_DEFAULTS.total).toBe(0)
    expect(LH_PAGINATION_DEFAULTS.pageSize).toBe(10)
    expect(LH_PAGINATION_DEFAULTS.current).toBeUndefined()
    expect(LH_PAGINATION_DEFAULTS.pageSizes).toEqual([10, 20, 30, 40])
    expect(LH_PAGINATION_DEFAULTS.showTotal).toBe(false)
    expect(LH_PAGINATION_DEFAULTS.simple).toBe(false)
    expect(LH_PAGINATION_DEFAULTS.disabled).toBe(false)
  })

  it('总页数：总数 / 条数过 sanitizeNumber，最小 1（share getPageCount 真源）', () => {
    expect(getPageCountOf({ ...base, total: 0, pageSize: 10 })).toBe(1)
    expect(getPageCountOf({ ...base, total: 95, pageSize: 10 })).toBe(10)
    expect(getPageCountOf({ ...base, total: 100, pageSize: 10 })).toBe(10)
    expect(getPageCountOf({ ...base, total: 101, pageSize: 10 })).toBe(11)
    // NaN pageSize 回退 1（sanitizeNumber 默认值），不穿透 NaN 页数
    expect(getPageCountOf({ ...base, total: 50, pageSize: Number.NaN })).toBe(50)
    // NaN total 回退 0 → 至少 1 页
    expect(getPageCountOf({ ...base, total: Number.NaN, pageSize: 20 })).toBe(1)
  })

  it('显示当前页：受控值优先，否则内部值；NaN 回落首页（share clampPage 真源）', () => {
    expect(resolveDisplayCurrent({ ...base, total: 100, current: 5 }, 1)).toBe(5)
    expect(resolveDisplayCurrent({ ...base, total: 100, current: undefined }, 3)).toBe(3)
    // 越界钳制
    expect(resolveDisplayCurrent({ ...base, total: 20, current: 99 }, 1)).toBe(2)
    expect(resolveDisplayCurrent({ ...base, total: 20, current: 0 }, 1)).toBe(1)
    // NaN 回落首页
    expect(resolveDisplayCurrent({ ...base, current: Number.NaN }, 3)).toBe(1)
  })

  it('内部值同步：受控时钳制外部值，非受控时回收越界内部值', () => {
    // total 20 / pageSize 10 → 2 页：受控值 5 钳到 2
    expect(resolveInnerCurrent({ ...base, total: 20, current: 5 }, 1)).toBe(2)
    expect(resolveInnerCurrent({ ...base, total: 20, current: undefined }, 5)).toBe(2)
    expect(resolveInnerCurrent({ ...base, total: 20, current: undefined }, 1)).toBe(1)
    expect(resolveInnerCurrent({ ...base, total: 100, current: 5 }, 1)).toBe(5)
  })

  it('根类名挂禁用修饰（share styles 的 BEM）', () => {
    expect(getPaginationClasses(base)).toEqual(['lh-pagination'])
    expect(getPaginationClasses({ ...base, disabled: true })).toContain('lh-pagination--disabled')
  })

  it('页码区间：页数不足时一次性渲染全部（share getPaginationRange 真源）', () => {
    const view = buildPaginationRange({ ...base, total: 30, pageSize: 10 }, 1)
    expect(view).toHaveLength(3)
    expect(view.every((item) => item.type === 'page')).toBe(true)
    expect(view.map((item) => item.page)).toEqual([1, 2, 3])
    expect(view[0].classes).toContain('lh-pagination__page--active')
    expect(view[0].ariaCurrent).toBe('page')
    expect(view[1].ariaCurrent).toBe('')
    expect(view[0].ariaLabel).toContain('1')
  })

  it('页码区间：当前页居中时首末常驻 + 双侧省略号', () => {
    const view = buildPaginationRange({ ...base, total: 1000, pageSize: 10 }, 50)
    expect(view.map((item) => item.type)).toEqual([
      'page',
      'ellipsis',
      'page',
      'page',
      'page',
      'ellipsis',
      'page',
    ])
    // 首末常驻，当前页窗口 49-51
    expect(view[0].page).toBe(1)
    expect(view[2].page).toBe(49)
    expect(view[3].page).toBe(50)
    expect(view[4].page).toBe(51)
    expect(view[view.length - 1].page).toBe(100)
    // 省略号项固定形态：page 恒 0、纯展示无 aria
    const ellipsis = view[1]
    expect(ellipsis.page).toBe(0)
    expect(ellipsis.classes).toBe('lh-pagination__ellipsis')
    expect(ellipsis.ariaCurrent).toBe('')
  })

  it('页码区间：当前页靠近左侧 / 右侧时单侧省略号（吸附）', () => {
    const left = buildPaginationRange({ ...base, total: 1000, pageSize: 10 }, 2)
    expect(left.map((i) => i.type)).toEqual([
      'page', 'page', 'page', 'page', 'page', 'ellipsis', 'page',
    ])
    expect(left[4].page).toBe(5)
    expect(left[left.length - 1].page).toBe(100)
    const right = buildPaginationRange({ ...base, total: 1000, pageSize: 10 }, 99)
    expect(right.map((i) => i.type)).toEqual([
      'page', 'ellipsis', 'page', 'page', 'page', 'page', 'page',
    ])
    expect(right[0].page).toBe(1)
    expect(right[2].page).toBe(96)
  })

  it('getNextPage：禁用 / 同页 / 越界钳制后同页均不动作', () => {
    expect(getNextPage({ ...base, total: 30 }, 1, 2)).toBe(2)
    expect(getNextPage({ ...base, total: 30 }, 1, 1)).toBeUndefined()
    expect(getNextPage({ ...base, total: 30 }, 1, 99)).toBe(3)
    expect(getNextPage({ ...base, total: 30, disabled: true }, 1, 2)).toBeUndefined()
  })

  it('跳页输入解析：空串 / 非法数字不跳页', () => {
    expect(parseJumperPage('')).toBeUndefined()
    expect(parseJumperPage('  ')).toBeUndefined()
    expect(parseJumperPage('abc')).toBeUndefined()
    expect(parseJumperPage(' 5 ')).toBe(5)
  })

  it('条数切换后内部值按新条数钳制回收', () => {
    // 100 条 / 10 每页 → 第 8 页；切到 50 每页后只有 2 页，回收到第 2 页
    expect(
      resolveInnerCurrentForSize({ ...base, total: 100, pageSize: 10, current: undefined }, 8, 50),
    ).toBe(2)
    // 受控模式下以外部 current 为准
    expect(
      resolveInnerCurrentForSize({ ...base, total: 100, pageSize: 10, current: 1 }, 8, 50),
    ).toBe(1)
  })

  it('picker 选中下标与条数文案（语言包真源）', () => {
    expect(getSizeIndex({ ...base, pageSize: 20 })).toBe(1)
    expect(getSizeIndex({ ...base, pageSize: 99 })).toBe(-1)
    expect(getSizeText(20)).toContain('20')
    expect(getTotalText({ ...base, total: 128 })).toContain('128')
  })

  it('预计算区间视图可直接喂 setData：纯数据形态（无函数 / 无 Date）', () => {
    const view = buildPaginationRange({ ...base, total: 1000, pageSize: 10 }, 50)
    view.forEach((item) => {
      expect(typeof item.key).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(typeof item.type).toBe('string')
      expect(['string', 'number']).toContain(typeof item.page)
      expect(typeof item.ariaLabel).toBe('string')
    })
  })
})
