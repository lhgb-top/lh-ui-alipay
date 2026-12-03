/**
 * lh-steps 逻辑层单测（share core steps 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_STEPS_DEFAULTS,
  LH_STEPS_ESTIMATED_ROW_HEIGHT,
  buildEstimatedStepsOffsetTops,
  buildStepsItems,
  buildStepsLineLastIndices,
  getStepStatusAt,
  getStepsClasses,
  isValidStepsOffsetTops,
  resolveStepsLineLastIndices,
} from '../../src/components/lh-steps/logic'
import type { LhStepsItem, LhStepsProps } from '../../src/components/lh-steps/logic'

const items: LhStepsItem[] = [
  { title: '第一步' },
  { title: '第二步', description: '描述文案' },
  { title: '第三步' },
]

const base: LhStepsProps = { ...LH_STEPS_DEFAULTS, items }

describe('lh-steps logic', () => {
  it('默认值与 LH_STEPS_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_STEPS_DEFAULTS.current).toBe(0)
    expect(LH_STEPS_DEFAULTS.direction).toBe('horizontal')
    expect(LH_STEPS_DEFAULTS.clickable).toBe(false)
    expect(LH_STEPS_DEFAULTS.status).toBeUndefined()
    expect(LH_STEPS_DEFAULTS.items).toEqual([])
    expect(LH_STEPS_ESTIMATED_ROW_HEIGHT).toBeGreaterThan(0)
  })

  it('根类名挂方向修饰（share getStepsClassNames 真源）', () => {
    expect(getStepsClasses(base)).toEqual(['lh-steps', 'lh-steps--horizontal'])
    expect(getStepsClasses({ ...base, direction: 'vertical' })).toContain('lh-steps--vertical')
  })

  it('步骤状态派生：index < current 为 finish，等于为 process，大于为 wait（share getStepStatus 真源）', () => {
    const props = { ...base, current: 1 }
    expect(getStepStatusAt(props, 0)).toBe('finish')
    expect(getStepStatusAt(props, 1)).toBe('process')
    expect(getStepStatusAt(props, 2)).toBe('wait')
  })

  it('status 整体覆盖所有步骤状态', () => {
    const props = { ...base, current: 1, status: 'error' as const }
    expect(getStepStatusAt(props, 0)).toBe('error')
    expect(getStepStatusAt(props, 1)).toBe('error')
    expect(getStepStatusAt(props, 2)).toBe('error')
  })

  it('行末索引：纵向只有全局末项；横向等高估算同样含全局末项（折行不可测）', () => {
    expect(buildStepsLineLastIndices(4, 'vertical')).toEqual([3])
    expect(buildStepsLineLastIndices(0, 'horizontal')).toEqual([])
    const horizontal = buildStepsLineLastIndices(4, 'horizontal')
    expect(horizontal).toContain(3)
  })

  it('预计算步骤视图可直接喂 setData：类名 / 图标 / aria-current', () => {
    const view = buildStepsItems({ ...base, current: 1, clickable: true })
    expect(view).toHaveLength(3)
    expect(view[0].key).toBe('0')
    expect(view[0].classes).toContain('lh-steps__item')
    expect(view[0].classes).toContain('lh-steps__item--finish')
    expect(view[0].classes).toContain('lh-steps__item--clickable')
    expect(view[1].classes).toContain('lh-steps__item--process')
    expect(view[1].ariaCurrent).toBe('step')
    expect(view[2].ariaCurrent).toBe('')
    // 图标：finish 勾 / process 序号
    expect(view[0].iconFontClass).toContain('lh-iconfont--check')
    expect(view[0].iconText).toBe('')
    expect(view[1].iconText).toBe('2')
    expect(view[1].iconFontClass).toBe('')
    // 描述仅在有值时输出
    expect(view[0].description).toBe('')
    expect(view[1].description).toBe('描述文案')
    // 纯数据形态：无函数 / 无 Date
    view.forEach((item) => {
      expect(typeof item.title).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(typeof item.iconText).toBe('string')
      expect(typeof item.iconFontClass).toBe('string')
    })
  })

  it('自定义图标优先于状态派生图标；error 状态用关闭叉图标', () => {
    const view = buildStepsItems({
      ...base,
      items: [{ title: '自定义', icon: 'warning' }, { title: '出错' }],
      current: 0,
      status: 'error',
    })
    expect(view[0].iconFontClass).toContain('lh-iconfont--warning')
    expect(view[1].iconFontClass).toContain('lh-iconfont--close')
  })

  it('error 状态类名输出（share getStepClassNames 真源）', () => {
    const view = buildStepsItems({ ...base, current: 1, status: 'error' })
    expect(view[0].classes).toContain('lh-steps__item--error')
  })
})

describe('lh-steps 测量喂入（横向折行 offsetTops → 行末索引）', () => {
  it('测量 offsetTop 数组喂入：相邻 top 不同即折行，行末索引按真实布局输出', () => {
    // 4 项折成两行（[0,0,44,44]）：第 1 行末项 index 1 + 全局末项 index 3
    expect(resolveStepsLineLastIndices(4, 'horizontal', [0, 0, 44, 44])).toEqual([1, 3])
    // 三行布局：每行末项都标记
    expect(resolveStepsLineLastIndices(6, 'horizontal', [0, 0, 44, 44, 88, 88])).toEqual([
      1, 3, 5,
    ])
    // 等高不折行：仅全局末项
    expect(resolveStepsLineLastIndices(4, 'horizontal', [0, 0, 0, 0])).toEqual([3])
    // 递增（每项换行）：全部标记（share getStepsLineLastIndices 真源语义）
    expect(resolveStepsLineLastIndices(3, 'horizontal', [0, 44, 88])).toEqual([0, 1, 2])
    // 纵向无折行：测量值不参与，恒为全局末项
    expect(resolveStepsLineLastIndices(4, 'vertical', [0, 44, 88, 132])).toEqual([3])
    // 空 items 无输出
    expect(resolveStepsLineLastIndices(0, 'horizontal', [])).toEqual([])
  })

  it('回退分支：null / 长度不匹配 / 非有限 top → 等高估算（仅全局末项）', () => {
    const estimatedOnly = [3]
    expect(resolveStepsLineLastIndices(4, 'horizontal', null)).toEqual(estimatedOnly)
    expect(resolveStepsLineLastIndices(4, 'horizontal', undefined)).toEqual(estimatedOnly)
    // selectAll 结果数与 items 数不一致（节点未挂完 / 脏数据）→ 不可信
    expect(resolveStepsLineLastIndices(4, 'horizontal', [0, 0, 44])).toEqual(estimatedOnly)
    expect(resolveStepsLineLastIndices(4, 'horizontal', [0, 0, 44, 44, 88])).toEqual(estimatedOnly)
    // 老基础库回 null / undefined / NaN 项 → 不可信
    expect(resolveStepsLineLastIndices(4, 'horizontal', [0, Number.NaN, 44, 44])).toEqual(
      estimatedOnly,
    )
    expect(
      resolveStepsLineLastIndices(4, 'horizontal', [0, null, 44, 44] as unknown as number[]),
    ).toEqual(estimatedOnly)
  })

  it('isValidStepsOffsetTops 校验与 buildEstimatedStepsOffsetTops 估算数组', () => {
    expect(isValidStepsOffsetTops([0, 44, 88], 3)).toBe(true)
    expect(isValidStepsOffsetTops([0, 0, 0], 3)).toBe(true)
    expect(isValidStepsOffsetTops([0, 44], 3)).toBe(false)
    expect(isValidStepsOffsetTops([0, 44, Number.NaN], 3)).toBe(false)
    expect(isValidStepsOffsetTops([0, 44, '88'], 3)).toBe(false)
    expect(isValidStepsOffsetTops('0,44,88', 3)).toBe(false)
    // 估算数组：单行口径（全部项同一 top），喂 share 真源仅输出全局末项
    expect(LH_STEPS_ESTIMATED_ROW_HEIGHT).toBe(44)
    expect(buildEstimatedStepsOffsetTops(4)).toEqual([0, 0, 0, 0])
    expect(
      resolveStepsLineLastIndices(4, 'horizontal', buildEstimatedStepsOffsetTops(4)),
    ).toEqual([3])
  })

  it('buildStepsItems 消费测量值：折行行末项挂 --line-last，测量缺失回退估算', () => {
    const fourItems: LhStepsItem[] = [
      { title: '一' },
      { title: '二' },
      { title: '三' },
      { title: '四' },
    ]
    const props: LhStepsProps = { ...LH_STEPS_DEFAULTS, items: fourItems }
    // 折行布局 [0,0,44,44]：index 1 与 3 为行末
    const wrapped = buildStepsItems(props, [0, 0, 44, 44])
    expect(wrapped[1].classes).toContain('lh-steps__item--line-last')
    expect(wrapped[3].classes).toContain('lh-steps__item--line-last')
    expect(wrapped[0].classes).not.toContain('lh-steps__item--line-last')
    expect(wrapped[2].classes).not.toContain('lh-steps__item--line-last')
    // 测量缺失（null）：等高估算兜底，仅全局末项标记
    const fallback = buildStepsItems(props, null)
    expect(fallback[3].classes).toContain('lh-steps__item--line-last')
    expect(fallback.filter((item) => item.classes.includes('--line-last'))).toHaveLength(1)
  })
})
