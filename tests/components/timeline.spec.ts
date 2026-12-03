/**
 * lh-timeline 逻辑层单测（share core timeline 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TIMELINE_DEFAULTS,
  buildTimelineItems,
  getTimelineAriaFields,
  getTimelineClasses,
} from '../../src/components/lh-timeline/logic'
import type { LhTimelineItem, LhTimelineProps } from '../../src/components/lh-timeline/logic'

const items: LhTimelineItem[] = [
  { content: '需求确认', timestamp: '09:00', type: 'primary' },
  { content: '开发完成', timestamp: '14:00', type: 'success' },
  { content: '上线', hollow: true },
]

const base: LhTimelineProps = { ...LH_TIMELINE_DEFAULTS, items }

describe('lh-timeline logic', () => {
  it('默认值与 LH_TIMELINE_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_TIMELINE_DEFAULTS.mode).toBe('left')
    expect(LH_TIMELINE_DEFAULTS.items).toEqual([])
  })

  it('容器类名：left 无修饰，alternate 挂修饰（share getTimelineClassNames 真源）', () => {
    expect(getTimelineClasses(base)).toEqual(['lh-timeline'])
    expect(getTimelineClasses({ ...base, mode: 'alternate' })).toContain('lh-timeline--alternate')
  })

  it('预计算节点视图可直接喂 setData：语义类型 / 空心 / 末项标记', () => {
    const view = buildTimelineItems(base)
    expect(view).toHaveLength(3)
    expect(view[0].key).toBe('0')
    expect(view[0].classes).toContain('lh-timeline__item')
    expect(view[0].classes).toContain('lh-timeline__item--primary')
    expect(view[1].classes).toContain('lh-timeline__item--success')
    expect(view[2].classes).toContain('lh-timeline__item--hollow')
    // 末项标记（连接线由share样式伪元素 --last 隐藏）
    expect(view[2].classes).toContain('lh-timeline__item--last')
    expect(view[0].classes).not.toContain('lh-timeline__item--last')
    // 纯数据形态：无函数 / 无 Date
    view.forEach((item) => {
      expect(typeof item.content).toBe('string')
      expect(typeof item.timestamp).toBe('string')
      expect(typeof item.classes).toBe('string')
    })
  })

  it('timestamp 缺省时输出空串（模板 a:if 不渲染）', () => {
    expect(buildTimelineItems(base)[0].timestamp).toBe('09:00')
    const noTimestamp = buildTimelineItems({
      ...LH_TIMELINE_DEFAULTS,
      items: [{ content: '无时间戳' }],
    })
    expect(noTimestamp[0].timestamp).toBe('')
  })

  it('alternate 模式：偶数序号在左、奇数在右（share getTimelineSide 真源）', () => {
    const view = buildTimelineItems({ ...base, mode: 'alternate' })
    expect(view[0].classes).not.toContain('lh-timeline__item--right')
    expect(view[1].classes).toContain('lh-timeline__item--right')
    expect(view[2].classes).not.toContain('lh-timeline__item--right')
  })

  it('left 模式不输出交替侧修饰', () => {
    const view = buildTimelineItems(base)
    expect(view.every((item) => !item.classes.includes('--right'))).toBe(true)
  })

  it('无类型节点不输出语义修饰类', () => {
    const view = buildTimelineItems({
      ...LH_TIMELINE_DEFAULTS,
      items: [{ content: '普通节点' }],
    })
    expect(view[0].classes).toBe('lh-timeline__item lh-timeline__item--last')
  })

  it('aria 列表语义：容器 role=list、节点项 role=listitem（端侧轻量纯函数）', () => {
    const aria = getTimelineAriaFields()
    expect(aria.role).toBe('list')
    expect(aria.itemRole).toBe('listitem')
    // 节点项视图带展平后的 aria-role
    expect(buildTimelineItems(base).every((item) => item.ariaRole === 'listitem')).toBe(true)
  })
})
