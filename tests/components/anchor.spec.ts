/**
 * lh-anchor 逻辑层单测（share core anchor 契约的端侧包装）
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_ANCHOR_DEFAULTS,
  buildAnchorLinks,
  computeAnchorOffsets,
  getAnchorClasses,
  getAnchorTargetScrollTop,
  resolveAnchorActive,
} from '../../src/components/lh-anchor/logic'
import type { LhAnchorProps } from '../../src/components/lh-anchor/logic'
import type { LhAnchorItem } from '@lh-ui/share/lib/core/anchor/types'
import { collectAnchorIds } from '@lh-ui/share/lib/core/anchor/logic'

const items: LhAnchorItem[] = [
  { id: 'intro', title: '介绍' },
  {
    id: 'usage',
    title: '用法',
    children: [
      { id: 'usage-basic', title: '基础用法' },
      { id: 'usage-advanced', title: '进阶用法' },
    ],
  },
  { id: 'api', title: 'API' },
]

const base: LhAnchorProps = { ...LH_ANCHOR_DEFAULTS, items }

describe('lh-anchor logic', () => {
  it('默认值与 LH_ANCHOR_DEFAULTS 一致', () => {
    expect(LH_ANCHOR_DEFAULTS.items).toEqual([])
    expect(LH_ANCHOR_DEFAULTS.direction).toBe('vertical')
    expect(LH_ANCHOR_DEFAULTS.scrollTop).toBe(0)
    expect(LH_ANCHOR_DEFAULTS.activeId).toBe('')
    expect(LH_ANCHOR_DEFAULTS.container).toBe('')
    expect(LH_ANCHOR_DEFAULTS.duration).toBe(300)
  })

  it('容器类名（share getAnchorClassNames 真源：方向修饰）', () => {
    expect(getAnchorClasses({ ...base, direction: 'vertical' })).toEqual([
      'lh-anchor',
      'lh-anchor--vertical',
    ])
    expect(getAnchorClasses({ ...base, direction: 'horizontal' })).toContain('lh-anchor--horizontal')
  })

  it('链接视图：flatten 深度优先保文档序，层级类与激活类（share flattenAnchorItems 真源）', () => {
    const links = buildAnchorLinks(items, '')
    expect(links.map((l) => l.id)).toEqual(['intro', 'usage', 'usage-basic', 'usage-advanced', 'api'])
    expect(links.map((l) => l.level)).toEqual([0, 0, 1, 1, 0])
    const active = buildAnchorLinks(items, 'usage-advanced')
    expect(active[0].classes).toBe('lh-anchor__link lh-anchor__link--level-0')
    expect(active[2].classes).toBe('lh-anchor__link lh-anchor__link--level-1')
    expect(active[3].classes).toContain('lh-anchor__link--active')
    // 非激活项不带 --active
    expect(active[0].classes).not.toContain('--active')
    expect(active[2].classes).not.toContain('--active')
    // 空列表
    expect(buildAnchorLinks([], '')).toEqual([])
  })

  it('偏移计算：测量 rect（视口相对）+ 容器 rect + scrollTop → 容器内容相对偏移', () => {
    const ids = collectAnchorIds(items)
    // 页面级滚动（containerRect=null，视口即基准）
    const pageRects = [
      { top: 100 },
      { top: 250 },
      { top: 100 },
      { top: 400 },
      { top: 600 },
    ]
    expect(computeAnchorOffsets(ids, pageRects, null, 300)).toEqual([400, 550, 400, 700, 900])
    // 容器内滚动：抵消容器在视口中的偏移后加回当前 scrollTop
    const containerRect = { top: 80 }
    expect(computeAnchorOffsets(ids, pageRects, containerRect, 300)).toEqual([
      320,
      470,
      320,
      620,
      820,
    ])
    // scrollTop 为 0 时偏移即「元素相对容器顶的静止位置」
    expect(computeAnchorOffsets(ids, pageRects, containerRect, 0)).toEqual([20, 170, 20, 320, 520])
    // 测量缺失的锚点记 Infinity（永不命中比较，保持与 ids 同序）
    const partial = computeAnchorOffsets(ids, [null, { top: 250 }, null, null, null], null, 0)
    expect(partial[0]).toBe(Number.POSITIVE_INFINITY)
    expect(partial[1]).toBe(250)
    expect(Number.isFinite(partial[2])).toBe(false)
  })

  it('联动激活（share resolveActiveAnchor 真源：最后一个 <= currentTop 的锚点）', () => {
    const offsets = [0, 100, 250, 400, 600]
    expect(resolveAnchorActive({ ...base, scrollTop: 0 }, offsets)).toBe('intro')
    expect(resolveAnchorActive({ ...base, scrollTop: 99 }, offsets)).toBe('intro')
    expect(resolveAnchorActive({ ...base, scrollTop: 100 }, offsets)).toBe('usage')
    expect(resolveAnchorActive({ ...base, scrollTop: 399 }, offsets)).toBe('usage-basic')
    expect(resolveAnchorActive({ ...base, scrollTop: 400 }, offsets)).toBe('usage-advanced')
    // 滚过最后一个锚点：保持最后一个
    expect(resolveAnchorActive({ ...base, scrollTop: 10000 }, offsets)).toBe('api')
  })

  it('边界 · threshold=0：scrollTop 为 0 时命中首个偏移为 0 的锚点', () => {
    expect(resolveAnchorActive({ ...base, scrollTop: 0 }, [0, 100, 250, 400, 600])).toBe('intro')
    // 全部偏移 > 0 时回退第一个（share 的 ids[0] 兜底语义）
    expect(resolveAnchorActive({ ...base, scrollTop: 0 }, [50, 100, 250, 400, 600])).toBe('intro')
  })

  it('边界 · 容器比视口矮：所有锚点偏移集中在容器高度内，小 scrollTop 命中首个', () => {
    // 容器高 120（比常规视口矮）：三个锚点挤在容器顶部 0 / 40 / 80
    const shortItems: LhAnchorItem[] = ['a', 'b', 'c'].map((id) => ({ id, title: id }))
    expect(resolveAnchorActive({ ...base, items: shortItems, scrollTop: 10 }, [0, 40, 80])).toBe('a')
    expect(resolveAnchorActive({ ...base, items: shortItems, scrollTop: 45 }, [0, 40, 80])).toBe('b')
    expect(resolveAnchorActive({ ...base, items: shortItems, scrollTop: 120 }, [0, 40, 80])).toBe('c')
  })

  it('边界 · 越界：offsets 短于 ids（测量未就绪）时回退首个，不抛错', () => {
    const ids = collectAnchorIds(items)
    expect(ids).toHaveLength(5)
    expect(resolveAnchorActive({ ...base, scrollTop: 999 }, [])).toBe('intro')
    // 偏移含 Infinity（测量失败）的锚点命中比较恒假：循环在其位置中断，
    // 活动标记停在它前一个有效锚点上（share 的 break 语义）
    expect(
      resolveAnchorActive(
        { ...base, scrollTop: 500 },
        [0, Number.POSITIVE_INFINITY, 250, 400, 600],
      ),
    ).toBe('intro')
    // 空锚点
    expect(resolveAnchorActive({ ...base, items: [] }, [])).toBe('')
  })

  it('受控 active-id 优先于内部联动结果', () => {
    const offsets = [0, 100, 250, 400, 600]
    expect(resolveAnchorActive({ ...base, scrollTop: 0, activeId: 'api' }, offsets)).toBe('api')
    // 受控值与联动冲突时也覆盖
    expect(resolveAnchorActive({ ...base, scrollTop: 400, activeId: 'intro' }, offsets)).toBe(
      'intro',
    )
  })

  it('点击跳转目标 scrollTop（容器内容相对偏移；未测量 / 缺失回退 0）', () => {
    const ids = collectAnchorIds(items)
    const offsets = [0, 100, 250, 400, 600]
    expect(getAnchorTargetScrollTop(ids, offsets, 'usage')).toBe(100)
    expect(getAnchorTargetScrollTop(ids, offsets, 'api')).toBe(600)
    expect(getAnchorTargetScrollTop(ids, offsets, 'unknown')).toBe(0)
    // Infinity 偏移（测量失败）回退 0
    expect(
      getAnchorTargetScrollTop(ids, [0, Number.POSITIVE_INFINITY, 250, 400, 600], 'usage'),
    ).toBe(0)
  })

  it('logic 层零 DOM 引用（document / window 不得残留——DOM 测量只在组件层）', () => {
    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lh-anchor/logic.ts'),
      'utf-8',
    )
    expect(source).not.toMatch(/\bdocument\b/)
    expect(source).not.toMatch(/\bwindow\b/)
    expect(source).not.toMatch(/matchMedia/)
    // 唯一 share 依赖是 anchor core 纯函数
    expect(source).toMatch(/@lh-ui\/share\/lib\/core\/anchor\/logic/)
  })
})
