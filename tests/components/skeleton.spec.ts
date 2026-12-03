/**
 * lh-skeleton 逻辑层单测（share core skeleton 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_SKELETON_DEFAULTS,
  getSkeletonAvatarClasses,
  getSkeletonClasses,
  getSkeletonRowClasses,
  getSkeletonWidths,
} from '../../src/components/lh-skeleton/logic'
import type { LhSkeletonProps } from '../../src/components/lh-skeleton/logic'

const base: LhSkeletonProps = { ...LH_SKELETON_DEFAULTS }

describe('lh-skeleton logic', () => {
  it('默认值与 LH_SKELETON_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_SKELETON_DEFAULTS.loading).toBe(true)
    expect(LH_SKELETON_DEFAULTS.rows).toBe(3)
    expect(LH_SKELETON_DEFAULTS.avatar).toBe(false)
    expect(LH_SKELETON_DEFAULTS.animated).toBe(true)
  })

  it('容器类名挂 animated / with-avatar（share getSkeletonClassNames 真源）', () => {
    expect(getSkeletonClasses({ ...base })[0]).toBe('lh-skeleton')
    expect(getSkeletonClasses({ ...base })).toContain('lh-skeleton--animated')
    expect(getSkeletonClasses({ ...base, animated: false })).not.toContain('lh-skeleton--animated')
    expect(getSkeletonClasses({ ...base, avatar: true })).toContain('lh-skeleton--with-avatar')
    expect(getSkeletonClasses({ ...base })).not.toContain('lh-skeleton--with-avatar')
  })

  it('文本行类名 = item + text 变体 + animated 修饰（share getSkeletonItemClassNames 真源）', () => {
    expect(getSkeletonRowClasses({ ...base, animated: false })).toEqual([
      'lh-skeleton-item',
      'lh-skeleton-item--text',
    ])
    expect(getSkeletonRowClasses({ ...base })).toContain('lh-skeleton-item--animated')
  })

  it('头像类名 = circle 变体 + __avatar 元素类', () => {
    expect(getSkeletonAvatarClasses({ ...base, animated: false })).toEqual([
      'lh-skeleton-item',
      'lh-skeleton-item--circle',
      'lh-skeleton__avatar',
    ])
    expect(getSkeletonAvatarClasses({ ...base })).toContain('lh-skeleton-item--animated')
  })

  it('行宽序列末行缩短为 60%（share getSkeletonRowWidths 真源）', () => {
    expect(getSkeletonWidths(1)).toEqual(['100%'])
    expect(getSkeletonWidths(3)).toEqual(['100%', '100%', '60%'])
    expect(getSkeletonWidths(0)).toEqual([])
    expect(getSkeletonWidths(-2)).toEqual([])
  })

  it('buildViewState 输出可直接喂 setData（字符串/字符串数组形态、无函数 / 无 Date）', () => {
    const view = {
      classes: getSkeletonClasses({ ...base, avatar: true }),
      rowClasses: getSkeletonRowClasses({ ...base }),
      avatarClasses: getSkeletonAvatarClasses({ ...base }),
      widths: getSkeletonWidths(4),
    }
    expect(view.classes.every((c) => typeof c === 'string')).toBe(true)
    expect(view.widths.every((w) => typeof w === 'string')).toBe(true)
    expect(view.widths).toHaveLength(4)
    expect(view.widths[3]).toBe('60%')
  })
})
