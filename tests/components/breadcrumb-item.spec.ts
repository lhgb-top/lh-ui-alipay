/**
 * lh-breadcrumb-item 逻辑层单测（share core breadcrumb 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  getBreadcrumbItemAriaFields,
  getBreadcrumbItemClasses,
  isBreadcrumbLink,
  LH_BREADCRUMB_ITEM_DEFAULTS,
} from '../../src/components/lh-breadcrumb-item/logic'

describe('lh-breadcrumb-item logic', () => {
  it('默认值与 LH_BREADCRUMB_ITEM_DEFAULTS 一致（wxapp DEFAULTS + POSITION_DEFAULTS 合并对齐）', () => {
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.label).toBe('')
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.to).toBe('')
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.separator).toBe('/')
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.index).toBe(-1)
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.isLast).toBe(true)
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.isHidden).toBe(false)
    expect(LH_BREADCRUMB_ITEM_DEFAULTS.ellipsisBefore).toBe(false)
  })

  it('isLink = to 非空且非末项', () => {
    expect(isBreadcrumbLink({ to: '/a', isLast: false })).toBe(true)
    expect(isBreadcrumbLink({ to: '/a', isLast: true })).toBe(false)
    expect(isBreadcrumbLink({ to: '', isLast: false })).toBe(false)
  })

  it('类名：__item + link / last 修饰（share getBreadcrumbItemClassNames 真源）', () => {
    expect(getBreadcrumbItemClasses({ to: '', isLast: true })).toEqual(['lh-breadcrumb__item', 'lh-breadcrumb__item--last'])
    expect(getBreadcrumbItemClasses({ to: '/a', isLast: false })).toEqual([
      'lh-breadcrumb__item',
      'lh-breadcrumb__item--link',
    ])
  })

  it('aria 来自 share getBreadcrumbItemAria：仅末项（当前页）输出 aria-current=page', () => {
    expect(getBreadcrumbItemAriaFields({ isLast: true }).current).toBe('page')
    expect(getBreadcrumbItemAriaFields({ isLast: false }).current).toBe('')
  })
})
