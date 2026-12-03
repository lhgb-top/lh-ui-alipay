/**
 * lh-tabs 逻辑层单测（share core tabs 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TABS_DEFAULTS,
  buildTabsNav,
  getActiveTabName,
  getTabNameAfterRemove,
  getTabsClasses,
  getTabsNavRole,
} from '../../src/components/lh-tabs/logic'
import type { LhTabsItem, LhTabsProps } from '../../src/components/lh-tabs/logic'

const items: LhTabsItem[] = [
  { name: 'profile', label: '概况' },
  { name: 'order', label: '订单', disabled: true },
  { name: 'log', label: '日志' },
]

const base: LhTabsProps = { ...LH_TABS_DEFAULTS, items }

describe('lh-tabs logic', () => {
  it('默认值与 LH_TABS_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_TABS_DEFAULTS.modelValue).toBeUndefined()
    expect(LH_TABS_DEFAULTS.type).toBe('line')
    expect(LH_TABS_DEFAULTS.closable).toBe(false)
    expect(LH_TABS_DEFAULTS.addable).toBe(false)
    expect(LH_TABS_DEFAULTS.tabPosition).toBe('top')
    expect(LH_TABS_DEFAULTS.items).toEqual([])
  })

  it('根类名挂外观与位置修饰（share getTabsClassNames 真源）', () => {
    expect(getTabsClasses(base)).toContain('lh-tabs')
    expect(getTabsClasses(base)).toContain('lh-tabs--line')
    expect(getTabsClasses(base)).toContain('lh-tabs--top')
    expect(getTabsClasses({ ...base, type: 'card', tabPosition: 'bottom' })).toContain('lh-tabs--card')
    expect(getTabsClasses({ ...base, type: 'card', tabPosition: 'bottom' })).toContain('lh-tabs--bottom')
  })

  it('激活页解析：modelValue 有效且未禁用则用之，否则回退首个可用页签（share resolveActiveName 真源）', () => {
    expect(getActiveTabName({ ...base, modelValue: 'log' })).toBe('log')
    // 禁用页签不可激活，回退首个可用项
    expect(getActiveTabName({ ...base, modelValue: 'order' })).toBe('profile')
    expect(getActiveTabName({ ...base, modelValue: undefined })).toBe('profile')
    expect(getActiveTabName({ ...LH_TABS_DEFAULTS })).toBeNull()
  })

  it('空串页签名是合法值（!= null 而非真值短路）', () => {
    const emptyName: LhTabsItem[] = [{ name: '', label: '空名' }]
    expect(getActiveTabName({ ...base, items: emptyName, modelValue: '' })).toBe('')
  })

  it('预计算导航视图可直接喂 setData：类名与激活态', () => {
    const nav = buildTabsNav({ ...base, modelValue: 'log' })
    expect(nav).toHaveLength(3)
    expect(nav[0].key).toBe('profile')
    expect(nav[0].active).toBe(false)
    expect(nav[0].classes).toBe('lh-tabs__tab')
    expect(nav[1].disabled).toBe(true)
    expect(nav[2].active).toBe(true)
    expect(nav[2].classes).toContain('lh-tabs__tab--active')
    // 纯数据形态：无函数 / 无 Date
    nav.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(typeof item.name).toBe('string')
    })
  })

  it('移除页签后的建议激活页（share getNameAfterRemove 真源，移除前列表）', () => {
    // 移除非激活项：维持原激活页
    expect(getTabNameAfterRemove({ ...base, modelValue: 'log' }, 'profile')).toBe('log')
    // 移除激活项：优先其右侧最近可用项
    expect(getTabNameAfterRemove({ ...base, modelValue: 'profile' }, 'profile')).toBe('log')
    // 移除末项激活页：回退其左侧最近可用项
    expect(getTabNameAfterRemove({ ...base, modelValue: 'log' }, 'log')).toBe('profile')
    // 全部移除后无可用项
    expect(getTabNameAfterRemove({ ...base, modelValue: 'profile', items: [items[0]] }, 'profile')).toBeNull()
  })

  it('aria 来自 share getTablistAria / getTabAria：tablist / tab + 选中 / 禁用联动', () => {
    // 页签头：role=tablist
    expect(getTabsNavRole()).toBe('tablist')
    const nav = buildTabsNav({ ...base, modelValue: 'order' })
    // 禁用页签不可激活：实际激活回退首个可用项（share resolveActiveName 真源）
    const active = nav.find((i) => i.active)
    expect(active?.name).toBe('profile')
    const profile = nav.find((i) => i.name === 'profile')
    const order = nav.find((i) => i.name === 'order')
    expect(profile?.ariaRole).toBe('tab')
    expect(profile?.ariaSelected).toBe(true)
    expect(profile?.ariaDisabled).toBe(false)
    expect(profile?.ariaControls).toBe('lh-tabs-content')
    expect(order?.ariaSelected).toBe(false)
    expect(order?.ariaDisabled).toBe(true)
  })
})
