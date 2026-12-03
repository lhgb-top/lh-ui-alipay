/**
 * lh-navbar 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 导航语义（标题 / 左右区存在性判定、类名与无障碍标签）真源在
 * share core/navbar（core 单测唯一一份在 share 仓）；这里测 alipay 端的
 * 视图状态映射（根类名 / 占位布尔 / aria / locales 返回兜底）与
 * properties / observers 调度 + left-click / right-click 事件抛出。
 */
import { describe, expect, it } from 'vitest'
import { createLhNavbarViewState, getNavbarLeftAriaLabel } from '../../src/components/lh-navbar/logic'
import { createLhNavbarOptions } from '../../src/components/lh-navbar/lh-navbar'
import {
  LH_NAVBAR_DEFAULTS,
  type LhNavbarProps,
} from '../../src/components/lh-navbar/types'
import { LH_NAVBAR_DEFAULTS as SHARE_DEFAULTS } from '@lh-ui/share/lib/core/navbar/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhNavbarProps = { ...LH_NAVBAR_DEFAULTS }

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  onLeftTap(): void
  onRightTap(): void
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

/** properties 变化 → 触发相关 observers */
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

describe('lh-navbar logic（视图状态映射）', () => {
  it('LH_NAVBAR_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_NAVBAR_DEFAULTS.bordered).toBe(SHARE_DEFAULTS.bordered)
    expect(LH_NAVBAR_DEFAULTS.bordered).toBe(true)
    // 三态键：placeholder 端侧常量恒 undefined（未传 = 跟随 fixed）
    expect(LH_NAVBAR_DEFAULTS.placeholder).toBeUndefined()
    expect(LH_NAVBAR_DEFAULTS.fixed).toBe(false)
  })

  it('根类名：fixed / bordered 修饰（share getNavbarClassNames 真源）', () => {
    expect(createLhNavbarViewState(base).classes).toEqual(['lh-navbar'])
    const fixed = createLhNavbarViewState({ ...base, fixed: true })
    expect(fixed.classes).toContain('lh-navbar--fixed')
    expect(fixed.showPlaceholder).toBe(true)
    const borderless = createLhNavbarViewState({ ...base, bordered: false })
    expect(borderless.classes).toContain('lh-navbar--borderless')
    // 非 fixed 不渲染占位块（share styles 的 __placeholder 44px）
    expect(createLhNavbarViewState({ ...base, fixed: false }).showPlaceholder).toBe(false)
  })

  it('placeholder 默认跟随 fixed，显式 false 关闭（三态语义）', () => {
    expect(createLhNavbarViewState({ ...base, fixed: true }).showPlaceholder).toBe(true)
    expect(createLhNavbarViewState({ ...base, fixed: true, placeholder: false }).showPlaceholder).toBe(false)
    // 非 fixed 时 placeholder=true 无意义（不渲染）
    expect(createLhNavbarViewState({ ...base, fixed: false, placeholder: true }).showPlaceholder).toBe(false)
  })

  it('左右区渲染判定：文字 / 图标任一即渲染（share hasNavbarLeft / Right 真源）', () => {
    expect(createLhNavbarViewState(base).hasLeft).toBe(false)
    expect(createLhNavbarViewState(base).hasRight).toBe(false)
    expect(createLhNavbarViewState({ ...base, leftIcon: 'left' }).hasLeft).toBe(true)
    expect(createLhNavbarViewState({ ...base, leftText: '返回' }).hasLeft).toBe(true)
    expect(createLhNavbarViewState({ ...base, rightText: '更多', rightIcon: 'more' }).hasRight).toBe(true)
  })

  it('aria：title 优先，否则 share 兜底标识（getNavbarAria 真源）', () => {
    expect(createLhNavbarViewState({ ...base, title: '订单详情' }).ariaLabel).toBe('订单详情')
    expect(createLhNavbarViewState(base).ariaLabel).toBe('lh-navbar')
    expect(createLhNavbarViewState(base).ariaRole).toBe('nav')
  })

  it('纯图标左侧按钮的读屏兜底：leftText 优先，否则 locales ariaLabels.back', () => {
    expect(getNavbarLeftAriaLabel({ ...base, leftIcon: 'left' })).toBe('返回')
    expect(getNavbarLeftAriaLabel({ ...base, leftText: '首页', leftIcon: 'left' })).toBe('首页')
  })
})

describe('lh-navbar Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhNavbarOptions().properties as Record<string, { value?: unknown }>
    expect(props.title?.value).toBe('')
    expect(props['left-text']?.value).toBe('')
    expect(props['left-icon']?.value).toBe('')
    expect(props['right-text']?.value).toBe('')
    expect(props['right-icon']?.value).toBe('')
    expect(props.bordered?.value).toBe(true)
    expect(props.fixed?.value).toBe(false)
    // placeholder 为三态键（type: null，默认 undefined = 跟随 fixed）
    expect(props.placeholder?.value).toBeUndefined()
  })

  it('attached 产出首屏视图数据（类名 / 左右区 / 占位 / aria）', () => {
    const inst = mount(createLhNavbarOptions(), {
      title: '首页',
      'left-icon': 'left',
      'right-text': '设置',
      fixed: true,
    })
    expect(inst.data.classes).toEqual(['lh-navbar', 'lh-navbar--fixed'])
    expect(inst.data.hasLeft).toBe(true)
    expect(inst.data.hasRight).toBe(true)
    expect(inst.data.showPlaceholder).toBe(true)
    expect(inst.data.ariaLabel).toBe('首页')
    expect(inst.data.leftAriaLabel).toBe('返回')
  })

  it('observers 联动：bordered / fixed / 文案变化重算视图', () => {
    const options = createLhNavbarOptions()
    const inst = mount(options, { title: 'A' })
    patchProps(inst, options, { bordered: false, fixed: true })
    expect(inst.data.classes).toContain('lh-navbar--borderless')
    expect(inst.data.classes).toContain('lh-navbar--fixed')
    expect(inst.data.showPlaceholder).toBe(true)
    patchProps(inst, options, { title: 'B' })
    expect(inst.data.ariaLabel).toBe('B')
  })

  it('onLeftTap / onRightTap 抛 left-click / right-click', () => {
    const inst = mount(createLhNavbarOptions(), {
      'left-icon': 'left',
      'right-text': '更多',
    })
    inst.onLeftTap()
    inst.onRightTap()
    expect(inst.events).toEqual([{ name: 'left-click' }, { name: 'right-click' }])
  })

  it('左右区未渲染时点击不抛事件（hasLeft / hasRight 守卫）', () => {
    const inst = mount(createLhNavbarOptions())
    inst.onLeftTap()
    inst.onRightTap()
    expect(inst.events).toEqual([])
  })
})
