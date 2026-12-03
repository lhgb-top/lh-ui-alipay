/**
 * lh-skeleton-item 逻辑层单测（share core skeleton 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getSkeletonItemClasses,
  LH_SKELETON_ITEM_DEFAULTS,
} from '../../src/components/lh-skeleton-item/logic'
import type { LhSkeletonItemProps } from '../../src/components/lh-skeleton-item/logic'

const base: LhSkeletonItemProps = { ...LH_SKELETON_ITEM_DEFAULTS }

describe('lh-skeleton-item logic', () => {
  it('默认值与 LH_SKELETON_ITEM_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_SKELETON_ITEM_DEFAULTS.variant).toBe('text')
    expect(LH_SKELETON_ITEM_DEFAULTS.animated).toBe(true)
  })

  it('类名 = item + 变体 + animated 修饰（share getSkeletonItemClassNames 真源）', () => {
    expect(getSkeletonItemClasses({ ...base, animated: false })).toEqual([
      'lh-skeleton-item',
      'lh-skeleton-item--text',
    ])
    expect(getSkeletonItemClasses(base)).toContain('lh-skeleton-item--animated')
    expect(getSkeletonItemClasses({ ...base, variant: 'rect', animated: false })).toContain(
      'lh-skeleton-item--rect',
    )
    expect(getSkeletonItemClasses({ ...base, variant: 'circle', animated: false })).toContain(
      'lh-skeleton-item--circle',
    )
  })
})
