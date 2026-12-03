/**
 * lh-timeline-item 逻辑层单测（share core timeline 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getTimelineItemClasses,
  LH_TIMELINE_ITEM_DEFAULTS,
} from '../../src/components/lh-timeline-item/logic'
import type { LhTimelineItemProps } from '../../src/components/lh-timeline-item/logic'

const base: LhTimelineItemProps = { ...LH_TIMELINE_ITEM_DEFAULTS }

describe('lh-timeline-item logic', () => {
  it('默认值与 LH_TIMELINE_ITEM_DEFAULTS 一致（wxapp DEFAULTS + POSITION_DEFAULTS 合并对齐）', () => {
    expect(LH_TIMELINE_ITEM_DEFAULTS.timestamp).toBe('')
    expect(LH_TIMELINE_ITEM_DEFAULTS.type).toBeUndefined()
    expect(LH_TIMELINE_ITEM_DEFAULTS.hollow).toBe(false)
    expect(LH_TIMELINE_ITEM_DEFAULTS.side).toBe('left')
    expect(LH_TIMELINE_ITEM_DEFAULTS.mode).toBe('left')
    expect(LH_TIMELINE_ITEM_DEFAULTS.isLast).toBe(false)
  })

  it('类名：__item + 语义色 / hollow / right / last（share getTimelineItemClassNames 真源）', () => {
    expect(getTimelineItemClasses(base)).toEqual(['lh-timeline__item'])
    expect(getTimelineItemClasses({ ...base, type: 'success' })).toContain('lh-timeline__item--success')
    expect(getTimelineItemClasses({ ...base, hollow: true })).toContain('lh-timeline__item--hollow')
    expect(getTimelineItemClasses({ ...base, side: 'right' })).toContain('lh-timeline__item--right')
    expect(getTimelineItemClasses({ ...base, isLast: true })).toContain('lh-timeline__item--last')
  })

  it('type 空串归一为默认节点（空串哨兵 → undefined）', () => {
    expect(getTimelineItemClasses({ ...base, type: undefined })).toEqual(['lh-timeline__item'])
    expect(getTimelineItemClasses({ ...base, type: 'danger' })).toContain('lh-timeline__item--danger')
  })
})
