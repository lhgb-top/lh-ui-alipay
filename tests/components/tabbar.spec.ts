/**
 * lh-tabbar 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 激活态换算（越界钳制）、角标格式化（99+ / 圆点）、类名与无障碍标签
 * 真源在 share core/tabbar（core 单测唯一一份在 share 仓）；这里测
 * alipay 端的视图项预计算（直接喂 setData 形态）与 properties /
 * observers 调度 + select / update:modelValue 事件抛出。
 */
import { describe, expect, it } from 'vitest'
import {
  buildTabbarViewItems,
  createLhTabbarViewState,
} from '../../src/components/lh-tabbar/logic'
import { createLhTabbarOptions } from '../../src/components/lh-tabbar/lh-tabbar'
import {
  LH_TABBAR_DEFAULTS,
  type LhTabbarItem,
  type LhTabbarProps,
} from '../../src/components/lh-tabbar/types'
import {
  LH_TABBAR_DEFAULTS as SHARE_DEFAULTS,
  formatTabbarBadge,
} from '@lh-ui/share/lib/core/tabbar/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const items: LhTabbarItem[] = [
  { text: '首页', icon: 'home', activeIcon: 'home-fill', badge: 5 },
  { text: '订单', icon: 'order', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]

const base: LhTabbarProps = { ...LH_TABBAR_DEFAULTS, items }

interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  onItemTap(e: unknown): void
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    createSelectorQuery() {
      return null
    },
  } as unknown as FakeInstance
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

function patchProps(
  inst: FakeInstance,
  options: AlipayComponentOptions,
  patch: Record<string, unknown>,
) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

/** onItemTap 的支付宝事件形态（currentTarget.dataset.index） */
function tapEvent(index: number) {
  return { currentTarget: { dataset: { index } } }
}

describe('lh-tabbar logic（视图状态映射）', () => {
  it('LH_TABBAR_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_TABBAR_DEFAULTS.fixed).toBe(SHARE_DEFAULTS.fixed)
    expect(LH_TABBAR_DEFAULTS.placeholder).toBe(SHARE_DEFAULTS.placeholder)
    expect(LH_TABBAR_DEFAULTS.safeAreaInsetBottom).toBe(SHARE_DEFAULTS.safeAreaInsetBottom)
    expect(LH_TABBAR_DEFAULTS.fixed).toBe(true)
    expect(LH_TABBAR_DEFAULTS.placeholder).toBe(true)
    expect(LH_TABBAR_DEFAULTS.safeAreaInsetBottom).toBe(true)
    // modelValue 为受控三态键（undefined = 未传 → 钳制归零）
    expect(LH_TABBAR_DEFAULTS.modelValue).toBeUndefined()
    expect(LH_TABBAR_DEFAULTS.items).toEqual([])
  })

  it('激活下标钳制（share clampTabbarIndex 真源）：越界 / 负值 / 非整数归零', () => {
    const view = createLhTabbarViewState(base)
    expect(view.activeIndex).toBe(0)
    expect(createLhTabbarViewState({ ...base, modelValue: 2 }).activeIndex).toBe(2)
    // 越界 → 末项；负值 / 非整数 → 归零
    expect(createLhTabbarViewState({ ...base, modelValue: 9 }).activeIndex).toBe(2)
    expect(createLhTabbarViewState({ ...base, modelValue: -1 }).activeIndex).toBe(0)
    expect(createLhTabbarViewState({ ...base, modelValue: 1.5 }).activeIndex).toBe(1)
  })

  it('角标格式化（share formatTabbarBadge 真源）：dot / 99+ / 数字 / 隐藏', () => {
    expect(formatTabbarBadge(true)).toBe('dot')
    expect(formatTabbarBadge(120)).toBe('99+')
    expect(formatTabbarBadge(5)).toBe('5')
    expect(formatTabbarBadge(0)).toBe('')
    expect(formatTabbarBadge(undefined, true)).toBe('dot')
    expect(formatTabbarBadge(7, true)).toBe('7')
  })

  it('视图项预计算可直接喂 setData：角标 / 圆点节点拆分 + 类名 + aria', () => {
    const viewItems = buildTabbarViewItems({ ...base, modelValue: 0 })
    expect(viewItems).toHaveLength(3)
    // badge 数字 → 角标节点
    expect(viewItems[0].showBadge).toBe(true)
    expect(viewItems[0].showDot).toBe(false)
    expect(viewItems[0].badge).toBe('5')
    // dot → 圆点节点（无数字）
    expect(viewItems[1].showDot).toBe(true)
    expect(viewItems[1].showBadge).toBe(false)
    // 禁用项类名（share getTabbarItemClassNames 真源）
    expect(viewItems[2].classes).toContain('lh-tabbar__item--disabled')
    // 激活项类名 + aria（share getTabbarItemAria 真源）
    expect(viewItems[0].classes).toContain('lh-tabbar__item--active')
    expect(viewItems[0].aria).toBe('当前首页，第 1 项')
    expect(viewItems[2].aria).toBe('我的，第 3 项')
    // 纯数据形态：无函数 / 无 Date
    viewItems.forEach((item) => {
      expect(typeof item.text).toBe('string')
      expect(typeof item.classes).toBe('string')
    })
  })

  it('激活态图标：activeIcon 优先 icon（非激活项用 icon）', () => {
    const viewItems = buildTabbarViewItems({ ...base, modelValue: 0 })
    expect(viewItems[0].icon).toBe('home-fill')
    expect(viewItems[1].icon).toBe('order')
  })

  it('根类名与占位：fixed / safe-area 修饰 + 50px 占位块', () => {
    const view = createLhTabbarViewState(base)
    expect(view.classes).toContain('lh-tabbar')
    expect(view.classes).toContain('lh-tabbar--fixed')
    expect(view.classes).toContain('lh-tabbar--safe-area')
    expect(view.showPlaceholder).toBe(true)
    expect(view.ariaRole).toBe('tablist')
    const inline = createLhTabbarViewState({ ...base, fixed: false, safeAreaInsetBottom: false })
    expect(inline.classes).not.toContain('lh-tabbar--fixed')
    expect(inline.classes).not.toContain('lh-tabbar--safe-area')
    expect(inline.showPlaceholder).toBe(false)
  })

  it('空 items 安全：视图项为空、激活下标归零', () => {
    const view = createLhTabbarViewState({ ...base, items: [] })
    expect(view.items).toEqual([])
    expect(view.activeIndex).toBe(0)
  })
})

describe('lh-tabbar Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhTabbarOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBeUndefined()
    expect(props.items?.value).toEqual([])
    expect(props.fixed?.value).toBe(true)
    expect(props.placeholder?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('attached 产出首屏视图数据（视图项 / 激活下标 / 占位）', () => {
    const inst = mount(createLhTabbarOptions(), { items })
    const viewItems = inst.data.items as Array<{ text: string; classes: string }>
    expect(viewItems).toHaveLength(3)
    expect(viewItems[0].text).toBe('首页')
    expect(inst.data.activeIndex).toBe(0)
    expect(inst.data.showPlaceholder).toBe(true)
  })

  it('observers 联动：model-value 变化重算激活态', () => {
    const options = createLhTabbarOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { 'model-value': 1 })
    expect(inst.data.activeIndex).toBe(1)
    const viewItems = inst.data.items as Array<{ active: boolean }>
    expect(viewItems[0].active).toBe(false)
    expect(viewItems[1].active).toBe(true)
  })

  it('onItemTap 抛 select + update:modelValue（受控回写双通道）', () => {
    const inst = mount(createLhTabbarOptions(), { items })
    inst.onItemTap(tapEvent(1))
    expect(inst.events).toEqual([
      { name: 'update:modelValue', detail: { index: 1 } },
      { name: 'select', detail: { index: 1 } },
    ])
  })

  it('禁用项点击不抛事件（--disabled 拦截）', () => {
    const inst = mount(createLhTabbarOptions(), { items })
    inst.onItemTap(tapEvent(2))
    expect(inst.events).toEqual([])
  })

  it('非法下标（无 dataset / 非数字）不抛事件', () => {
    const inst = mount(createLhTabbarOptions(), { items })
    inst.onItemTap({ currentTarget: { dataset: {} } })
    inst.onItemTap({ currentTarget: { dataset: { index: 'abc' } } })
    expect(inst.events).toEqual([])
  })

  it('空 items 时点击不抛事件', () => {
    const inst = mount(createLhTabbarOptions())
    inst.onItemTap(tapEvent(0))
    expect(inst.events).toEqual([])
  })
})
