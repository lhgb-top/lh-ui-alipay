/**
 * lh-breadcrumb 逻辑层单测（share core breadcrumb 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_BREADCRUMB_DEFAULTS,
  buildBreadcrumbItems,
  getBreadcrumbEllipsisBeforeIndex,
  getBreadcrumbHiddenIndexes,
  getBreadcrumbItemClasses,
  shouldHandleItemClick,
} from '../../src/components/lh-breadcrumb/logic'
import type { LhBreadcrumbItem, LhBreadcrumbProps } from '../../src/components/lh-breadcrumb/logic'

const items: LhBreadcrumbItem[] = [
  { label: '首页', to: '/home' },
  { label: '活动管理' },
  { label: '活动详情' },
]

const base: LhBreadcrumbProps = { ...LH_BREADCRUMB_DEFAULTS, items }

describe('lh-breadcrumb logic', () => {
  it('默认值与 LH_BREADCRUMB_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_BREADCRUMB_DEFAULTS.separator).toBe('/')
    expect(LH_BREADCRUMB_DEFAULTS.maxItems).toBe(0)
    expect(LH_BREADCRUMB_DEFAULTS.items).toEqual([])
  })

  it('不折叠（maxItems < 2 或 total <= maxItems）：省略号位置为 -1，无隐藏项', () => {
    expect(getBreadcrumbEllipsisBeforeIndex(base, false)).toBe(-1)
    expect(getBreadcrumbHiddenIndexes(base, false)).toEqual([])
    // total（3）<= maxItems（3）不折叠
    expect(getBreadcrumbEllipsisBeforeIndex({ ...base, maxItems: 3 }, false)).toBe(-1)
    // maxItems < 2 不折叠
    expect(getBreadcrumbEllipsisBeforeIndex({ ...base, maxItems: 1 }, false)).toBe(-1)
    // 展开后同样不折叠
    expect(getBreadcrumbEllipsisBeforeIndex({ ...base, maxItems: 2 }, true)).toBe(-1)
    expect(getBreadcrumbHiddenIndexes({ ...base, maxItems: 2 }, true)).toEqual([])
  })

  it('折叠规则：保留首项 + 省略号 + 末尾 maxItems-1 项（share 真源）', () => {
    const props: LhBreadcrumbProps = { ...base, maxItems: 2 }
    // 省略号插在第 2 项之前（total 3 - (maxItems 2 - 1) = 2）
    expect(getBreadcrumbEllipsisBeforeIndex(props, false)).toBe(2)
    // 隐藏第 1 项（首项与省略号之间）
    expect(getBreadcrumbHiddenIndexes(props, false)).toEqual([1])
    // maxItems < 2 表示不折叠：省略号位置 -1、无隐藏项
    expect(getBreadcrumbEllipsisBeforeIndex({ ...base, maxItems: 1 }, false)).toBe(-1)
    expect(getBreadcrumbHiddenIndexes({ ...base, maxItems: 1 }, false)).toEqual([])
  })

  it('预计算项视图可直接喂 setData：类名 / 隐藏 / 省略号位置', () => {
    const view = buildBreadcrumbItems(base, false)
    expect(view).toHaveLength(3)
    expect(view[0].key).toBe('0')
    // 首项带 to 且非末项 → 链接
    expect(view[0].isLink).toBe(true)
    expect(view[0].classes).toContain('lh-breadcrumb__item--link')
    expect(view[0].to).toBe('/home')
    // 中间项无 to → 非链接
    expect(view[1].isLink).toBe(false)
    expect(view[1].classes).not.toContain('lh-breadcrumb__item--link')
    expect(view[1].to).toBe('')
    // 末项为当前位置
    expect(view[2].isLast).toBe(true)
    expect(view[2].classes).toContain('lh-breadcrumb__item--last')
    expect(view[2].ariaCurrent).toBe('page')
    expect(view[0].ariaCurrent).toBe('')
    // 分隔符：末项不输出
    expect(view[0].separator).toBe('/')
    expect(view[2].separator).toBe('')
    // 无折叠
    expect(view.every((item) => !item.hidden && !item.showEllipsisBefore)).toBe(true)
    // 纯数据形态：无函数 / 无 Date
    view.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(typeof item.separator).toBe('string')
    })
  })

  it('折叠视图：隐藏项与省略号位置（展开后全可见）', () => {
    const collapsed = buildBreadcrumbItems({ ...base, maxItems: 2 }, false)
    expect(collapsed[1].hidden).toBe(true)
    expect(collapsed[0].hidden).toBe(false)
    expect(collapsed[2].hidden).toBe(false)
    expect(collapsed[2].showEllipsisBefore).toBe(true)
    const expanded = buildBreadcrumbItems({ ...base, maxItems: 2 }, true)
    expect(expanded.every((item) => !item.hidden && !item.showEllipsisBefore)).toBe(true)
  })

  it('项类名（share getBreadcrumbItemClassNames 真源）', () => {
    expect(getBreadcrumbItemClasses({ isLast: false, isLink: false })).toEqual(['lh-breadcrumb__item'])
    expect(getBreadcrumbItemClasses({ isLast: false, isLink: true })).toContain('lh-breadcrumb__item--link')
    expect(getBreadcrumbItemClasses({ isLast: true, isLink: false })).toContain('lh-breadcrumb__item--last')
  })

  it('点击响应判定：仅带 to 的非末项', () => {
    expect(shouldHandleItemClick({ isLink: true, to: '/home' })).toBe(true)
    expect(shouldHandleItemClick({ isLink: true, to: '' })).toBe(false)
    expect(shouldHandleItemClick({ isLink: false, to: '/home' })).toBe(false)
  })

  it('末项带 to 也不渲染为链接（当前位置语义）', () => {
    const lastLink: LhBreadcrumbProps = {
      ...LH_BREADCRUMB_DEFAULTS,
      items: [{ label: '首页', to: '/home' }, { label: '末页', to: '/last' }],
    }
    const view = buildBreadcrumbItems(lastLink, false)
    expect(view[1].isLink).toBe(false)
    expect(view[0].isLink).toBe(true)
  })
})
