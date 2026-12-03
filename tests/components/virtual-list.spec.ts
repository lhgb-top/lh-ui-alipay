/**
 * lh-virtual-list 逻辑层单测（share core virtual-list 契约的端侧包装）
 *
 * 重点断言：渲染项全部是可序列化 plain 结构（数字 / 字符串），区间计算
 * 走 share 共享内核 computeRange（B5 经验教训 4：scrollTop 从事件 detail
 * 取值喂 computeRange，定高 itemHeight 模式为主）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_VIRTUAL_LIST_DEFAULTS,
  buildDynamicViewState,
  buildMeasuredVirtualItems,
  buildRenderItems,
  buildVirtualRange,
  buildVirtualViewState,
  findUnmeasuredIndices,
  getContainerStyleText,
  getPhantomStyleText,
  getVirtualListAriaFields,
  getVirtualListClasses,
  getWindowStyleText,
  isDynamicHeightMode,
  patchMeasuredHeights,
  resolveViewportHeight,
} from '../../src/components/lh-virtual-list/logic'
import type { LhVirtualListProps } from '../../src/components/lh-virtual-list/logic'

const items = Array.from({ length: 100 }, (_, i) => ({ key: `k${i}`, label: `项 ${i}` }))

const base: LhVirtualListProps = {
  ...LH_VIRTUAL_LIST_DEFAULTS,
  items,
  itemHeight: 40,
  height: 300,
}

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

describe('lh-virtual-list logic 默认值与样式', () => {
  it('默认值与 LH_VIRTUAL_LIST_DEFAULTS 一致', () => {
    expect(LH_VIRTUAL_LIST_DEFAULTS.itemHeight).toBe(40)
    expect(LH_VIRTUAL_LIST_DEFAULTS.height).toBe(300)
    expect(LH_VIRTUAL_LIST_DEFAULTS.overscan).toBe(2)
    expect(LH_VIRTUAL_LIST_DEFAULTS.keyField).toBe('key')
    expect(LH_VIRTUAL_LIST_DEFAULTS.labelField).toBe('label')
  })

  it('根类名（share getVirtualListClassNames 真源）', () => {
    expect(getVirtualListClasses()).toEqual(['lh-virtual-list'])
  })

  it('视口高度解析：数字直出 / px 字符串取数 / 非法回退 300', () => {
    expect(resolveViewportHeight(base)).toBe(300)
    expect(resolveViewportHeight({ ...base, height: '500px' })).toBe(500)
    expect(resolveViewportHeight({ ...base, height: 'abc' })).toBe(300)
    expect(resolveViewportHeight({ ...base, height: 0 })).toBe(300)
  })

  it('容器 / 占位 / 窗口内联样式（定高容器 + 总高 + translateY）', () => {
    expect(getContainerStyleText(base)).toContain('height: 300px')
    expect(getPhantomStyleText(4000)).toContain('height: 4000px')
    expect(getWindowStyleText(120)).toContain('translateY(-120px)')
  })
})

describe('lh-virtual-list logic 区间计算（share computeRange 真源）', () => {
  it('区间随 scrollTop 平移并含 overscan', () => {
    const top = buildVirtualRange(0, base)
    expect(top.start).toBe(0)
    expect(top.totalHeight).toBe(4000)
    const scrolled = buildVirtualRange(400, base)
    expect(scrolled.start).toBe(8)
    expect(scrolled.offsetY).toBe(320)
    // overscan=2 → 向前各扩 2 项
    expect(scrolled.start).toBe(8)
    expect(scrolled.end).toBeLessThanOrEqual(scrolled.start + Math.ceil(300 / 40) + 4)
  })

  it('非数字 / NaN scrollTop 不产出 NaN 区间（共享内核净化）', () => {
    const range = buildVirtualRange(Number.NaN, base)
    expect(Number.isFinite(range.start)).toBe(true)
    expect(Number.isFinite(range.end)).toBe(true)
  })

  it('itemHeight 非法（0 / 负）时区间为空（共享内核守卫）', () => {
    expect(buildVirtualRange(0, { ...base, itemHeight: 0 })).toEqual({
      start: 0,
      end: 0,
      offsetY: 0,
      totalHeight: 0,
    })
  })

  it('过度滚动钳到末项（start 不超过 total）', () => {
    const range = buildVirtualRange(100000, base)
    expect(range.start).toBeLessThanOrEqual(range.end)
    expect(range.end).toBeLessThanOrEqual(items.length)
  })
})

describe('lh-virtual-list logic 渲染项 plain 化', () => {
  it('渲染项输出无 Date 实例，含 key / index / label / top', () => {
    const state = buildVirtualViewState(base, 400)
    expectNoDate(state)
    expect(state.renderItems.length).toBe(state.range.end - state.range.start)
    const first = state.renderItems[0]
    expect(first.index).toBe(state.range.start)
    expect(first.label).toBe(`项 ${state.range.start}`)
    expect(first.top).toBe(state.range.start * 40)
    expect(first.classes).toBe('lh-virtual-list__item')
  })

  it('key / label 字段可配置；缺失 key 回退 index', () => {
    const custom = {
      ...base,
      items: [{ id: 'a', text: '甲' }],
      keyField: 'id',
      labelField: 'text',
    }
    const state = buildVirtualViewState(custom, 0)
    expect(state.renderItems[0].key).toBe('a')
    expect(state.renderItems[0].label).toBe('甲')
    const fallback = {
      ...base,
      items: [{ label: '乙' }],
    }
    const state2 = buildVirtualViewState(fallback, 0)
    expect(state2.renderItems[0].key).toBe('0')
  })

  it('buildRenderItems 对非法 itemHeight 的 top 落点守卫（NaN 定位白屏防护）', () => {
    const render = buildRenderItems({ ...base, itemHeight: NaN }, { start: 0, end: 2 })
    expect(render.every((r) => Number.isFinite(r.top))).toBe(true)
  })

  it('buildVirtualViewState 输出可直接喂 setData（字符串样式 + plain 项）', () => {
    const state = buildVirtualViewState(base, 0)
    expect(typeof state.phantomStyle).toBe('string')
    expect(typeof state.windowStyle).toBe('string')
    state.renderItems.forEach((r) => {
      expect(typeof r.key).toBe('string')
      expect(typeof r.label).toBe('string')
      expect(typeof r.top).toBe('number')
    })
  })
})

describe('lh-virtual-list logic 动态高度模式（estimated-item-height 测量链）', () => {
  /** 动态模式 props：估算项高 40 开启，其余与定高基线一致 */
  const dynamic: LhVirtualListProps = { ...base, estimatedItemHeight: 40 }

  it('模式开关：estimatedItemHeight>0 开启，默认 0 为定高模式（零破坏）', () => {
    expect(LH_VIRTUAL_LIST_DEFAULTS.estimatedItemHeight).toBe(0)
    expect(isDynamicHeightMode(base)).toBe(false)
    expect(isDynamicHeightMode(dynamic)).toBe(true)
    expect(isDynamicHeightMode({ ...base, estimatedItemHeight: -1 })).toBe(false)
    expect(isDynamicHeightMode({ ...base, estimatedItemHeight: Number.NaN })).toBe(false)
  })

  it('项表初始化：全项按估算高度铺 offset（share buildVirtualItems 真源）', () => {
    const virtualItems = buildMeasuredVirtualItems(10, 50)
    expect(virtualItems).toHaveLength(10)
    expect(virtualItems[0]).toEqual({ size: 50, offset: 0 })
    expect(virtualItems[1]).toEqual({ size: 50, offset: 50 })
    expect(virtualItems[9].offset).toBe(450)
  })

  it('测量 patch→窗口：真实高度回写后 totalHeight / 区间 / 定位按测量值重算', () => {
    const virtualItems = buildMeasuredVirtualItems(100, 40)
    // 测量回写：前 10 项真实高度 80（估算 40）
    patchMeasuredHeights(
      virtualItems,
      Array.from({ length: 10 }, (_, i) => ({ index: i, height: 80 })),
      40,
    )
    expect(virtualItems[0].size).toBe(80)
    // 后续偏移被顺移：第 10 项 offset = 10 * 80 = 800
    expect(virtualItems[10].offset).toBe(800)
    const state = buildDynamicViewState(dynamic, 0, virtualItems)
    // 总高 = 10 * 80 + 90 * 40（测量值参与计算，非纯估算 4000）
    expect(state.range.totalHeight).toBe(10 * 80 + 90 * 40)
    // 渲染项 top = 实测 offset − 区间起点 offset（相对窗口定位）
    const first = state.renderItems[0]
    expect(first.top).toBe(virtualItems[state.range.start].offset - state.range.offsetY)
    // scrollTop 落在测量区（前 800px）时窗口仍按二分正确滑动
    const scrolled = buildDynamicViewState(dynamic, 760, virtualItems)
    expect(scrolled.range.start).toBeGreaterThan(0)
    expect(scrolled.range.offsetY).toBe(virtualItems[scrolled.range.start].offset)
  })

  it('脏测量守卫：越界 / 负下标 / 非整数下标 / 非有限 / 非正高度不入表', () => {
    const virtualItems = buildMeasuredVirtualItems(5, 40)
    patchMeasuredHeights(
      virtualItems,
      [
        { index: -1, height: 80 },
        { index: 5, height: 80 },
        { index: 1.5, height: 80 },
        { index: 2, height: Number.NaN },
        { index: 3, height: 0 },
        { index: 4, height: -8 },
      ],
      40,
    )
    // 全部被跳过：项表保持估算值
    expect(virtualItems.every((item) => item.size === 40)).toBe(true)
    // 合法测量正常回写
    patchMeasuredHeights(virtualItems, [{ index: 2, height: 80 }], 40)
    expect(virtualItems[2].size).toBe(80)
    expect(virtualItems[3].offset).toBe(160)
  })

  it('findUnmeasuredIndices：区间内未测下标驱动补测，测全后为空', () => {
    const virtualItems = buildMeasuredVirtualItems(20, 40)
    const range = { start: 0, end: 8 }
    // 全未测：区间内全部下标
    expect(findUnmeasuredIndices(virtualItems, 40, range)).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    // 测量回写前 4 项：区间内剩余下标
    patchMeasuredHeights(
      virtualItems,
      Array.from({ length: 4 }, (_, i) => ({ index: i, height: 80 })),
      40,
    )
    expect(findUnmeasuredIndices(virtualItems, 40, range)).toEqual([4, 5, 6, 7])
    // 区间越界钳制（end 超出项表长度）
    expect(findUnmeasuredIndices(virtualItems, 40, { start: 0, end: 99 })).toHaveLength(20 - 4)
    // 已测项恰好等于估算值时视为未测（无损误判，注释已登记）
    const sameAsEstimate = buildMeasuredVirtualItems(2, 40)
    expect(findUnmeasuredIndices(sameAsEstimate, 40, { start: 0, end: 2 })).toEqual([0, 1])
  })

  it('动态视图输出可直接喂 setData：unmeasured 驱动组件层补测，无 Date / 函数', () => {
    const virtualItems = buildMeasuredVirtualItems(100, 40)
    const state = buildDynamicViewState(dynamic, 0, virtualItems)
    expectNoDate(state)
    expect(Array.isArray(state.unmeasured)).toBe(true)
    expect(typeof state.phantomStyle).toBe('string')
    expect(typeof state.windowStyle).toBe('string')
    state.renderItems.forEach((r) => {
      expect(typeof r.top).toBe('number')
      expect(Number.isFinite(r.top)).toBe(true)
    })
  })

  it('aria 列表语义：容器 role=list、窗口项 role=listitem（端侧轻量纯函数）', () => {
    const aria = getVirtualListAriaFields()
    expect(aria.role).toBe('list')
    expect(aria.itemRole).toBe('listitem')
    // 定高 / 动态高度两种渲染视图的项都带展平后的 aria-role
    const fixed = buildVirtualViewState(base, 0)
    expect(fixed.renderItems.every((i) => i.ariaRole === 'listitem')).toBe(true)
    const dynamic = buildDynamicViewState(
      { ...base, estimatedItemHeight: 40 },
      0,
      buildMeasuredVirtualItems(100, 40),
    )
    expect(dynamic.renderItems.every((i) => i.ariaRole === 'listitem')).toBe(true)
  })
})
