/**
 * lh-floating-panel 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 锚点几何（百分比换算 / 升序去重 / 高度钳制 / 最近锚点吸附）真源在
 * share core/floating-panel（core 单测唯一一份在 share 仓）；这里测
 * alipay 端的视图状态映射（根类名 / 面板高度 / aria）、触摸拖拽跟手 →
 * 松手吸附的事件链（heightChange / update:modelValue / change）、
 * 受控优先、disabled / content-draggable / safe-area 门控与 header
 * 插槽默认把手渲染。
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_FLOATING_PANEL_FALLBACK_VIEWPORT,
  buildFloatingPanelClasses,
  createLhFloatingPanelViewState,
  getViewportHeight,
  resolveFloatingPanelPxAnchors,
} from '../../src/components/lh-floating-panel/logic'
import { createLhFloatingPanelOptions } from '../../src/components/lh-floating-panel/lh-floating-panel'
import {
  LH_FLOATING_PANEL_DEFAULTS,
  type LhFloatingPanelProps,
} from '../../src/components/lh-floating-panel/types'
import {
  LH_FLOATING_PANEL_DEFAULTS as SHARE_DEFAULTS,
  clampPanelHeight,
  computeDragHeight,
  nearestAnchorIndex,
  normalizeAnchors,
  resolveSnapIndex,
} from '@lh-ui/share/lib/core/floating-panel/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const base: LhFloatingPanelProps = { ...LH_FLOATING_PANEL_DEFAULTS }

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  onTouchStart(e: unknown): void
  onTouchMove(e: unknown): void
  onTouchEnd(e: unknown): void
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

/** 触摸事件形态（touches / changedTouches 带 clientY；dataset.zone 标识来源区） */
function touch(y: number, zone = 'header', changed = false) {
  const point = { clientY: y }
  return changed
    ? { changedTouches: [point], currentTarget: { dataset: { zone } } }
    : { touches: [point], currentTarget: { dataset: { zone } } }
}

describe('lh-floating-panel logic（视图状态映射）', () => {
  it('端层默认值哨兵 + share 默认锚点反向断言（防跨端漂移）', () => {
    // 端层：anchors [] 表「未设置」（回退语义走 share normalizeAnchors）
    expect(LH_FLOATING_PANEL_DEFAULTS.anchors).toEqual([])
    expect(LH_FLOATING_PANEL_DEFAULTS.modelValue).toBe(0)
    expect(LH_FLOATING_PANEL_DEFAULTS.contentDraggable).toBe(true)
    expect(LH_FLOATING_PANEL_DEFAULTS.safeAreaInsetBottom).toBe(true)
    expect(LH_FLOATING_PANEL_DEFAULTS.disabled).toBe(false)
    // share 契约默认锚点（端层空列表回退到此）
    expect(SHARE_DEFAULTS.anchors).toEqual([60, '40%'])
    expect(SHARE_DEFAULTS.contentDraggable).toBe(true)
    expect(SHARE_DEFAULTS.safeAreaInsetBottom).toBe(true)
    expect(SHARE_DEFAULTS.disabled).toBe(false)
  })

  it('视口高度回退：非小程序运行时（无 my 全局）取 667', () => {
    expect(getViewportHeight()).toBe(LH_FLOATING_PANEL_FALLBACK_VIEWPORT)
    expect(LH_FLOATING_PANEL_FALLBACK_VIEWPORT).toBe(667)
  })

  it('像素锚点：空列表回退 share 默认（视口 667 → [60, 266.8]）', () => {
    expect(resolveFloatingPanelPxAnchors({ ...base }, 667)).toEqual([60, 266.8])
    // 百分比换算 + 升序去重
    expect(resolveFloatingPanelPxAnchors({ ...base, anchors: ['40%', 60, 60] }, 667)).toEqual([
      60, 266.8,
    ])
    // 纯数值锚点直传（升序）
    expect(resolveFloatingPanelPxAnchors({ ...base, anchors: [500, 100] }, 667)).toEqual([
      100, 500,
    ])
  })

  it('类名：基类 + content-draggable / safe-area 默认修饰；disabled / dragging 按需', () => {
    expect(buildFloatingPanelClasses({
      disabled: false,
      contentDraggable: true,
      safeAreaInsetBottom: true,
      dragging: false,
    })).toEqual([
      'lh-floating-panel',
      'lh-floating-panel--content-draggable',
      'lh-floating-panel--safe-area',
    ])
    expect(
      buildFloatingPanelClasses({
        disabled: true,
        contentDraggable: false,
        safeAreaInsetBottom: false,
        dragging: true,
      }),
    ).toEqual(['lh-floating-panel', 'lh-floating-panel--disabled', 'lh-floating-panel--dragging'])
  })

  it('默认视图状态：首档高度 60 + aria「第 1 / 2 档」', () => {
    const px = resolveFloatingPanelPxAnchors({ ...base }, 667)
    const view = createLhFloatingPanelViewState({ ...base }, px)
    expect(view.panelHeight).toBe(60)
    expect(view.ariaRole).toBe('region')
    expect(view.ariaLabel).toBe('悬浮面板 第 1 / 2 档')
    expect(view.anchorCount).toBe(2)
  })

  it('受控档位：modelValue=1 → 40% 档高度；越界下标自动钳制', () => {
    const px = resolveFloatingPanelPxAnchors({ ...base }, 667)
    expect(createLhFloatingPanelViewState({ ...base, modelValue: 1 }, px).panelHeight).toBe(266.8)
    // modelValue 5 越界 → 钳制到末档
    expect(createLhFloatingPanelViewState({ ...base, modelValue: 5 }, px).panelHeight).toBe(266.8)
    // aria 跟随钳制下标
    expect(createLhFloatingPanelViewState({ ...base, modelValue: 5 }, px).ariaLabel).toBe(
      '悬浮面板 第 2 / 2 档',
    )
  })

  it('拖拽中视图叠加 --dragging（关闭高度过渡，跟手渲染）', () => {
    const px = resolveFloatingPanelPxAnchors({ ...base }, 667)
    const view = createLhFloatingPanelViewState({ ...base }, px, true)
    expect(view.classes).toContain('lh-floating-panel--dragging')
  })
})

describe('lh-floating-panel Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhFloatingPanelOptions().properties as Record<string, { value?: unknown }>
    expect(props.anchors?.value).toEqual([])
    expect(props['model-value']?.value).toBe(0)
    expect(props['content-draggable']?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
    expect(props.disabled?.value).toBe(false)
  })

  it('attached 产出默认视图：首档高度 60 / 档位数 2 / aria（默认锚点回退）', () => {
    const inst = mount(createLhFloatingPanelOptions())
    expect(inst.data.panelHeight).toBe(60)
    expect(inst.data.anchorCount).toBe(2)
    expect(inst.data.ariaLabel).toBe('悬浮面板 第 1 / 2 档')
    expect(inst.data.ariaRole).toBe('region')
    // 默认修饰：内容可拖 + 安全区（share styles 真源 BEM）
    expect(inst.data.classes).toEqual([
      'lh-floating-panel',
      'lh-floating-panel--content-draggable',
      'lh-floating-panel--safe-area',
    ])
  })

  it('自定义锚点 + 受控档位：anchors [100,500] model-value=1 → 高度 500', () => {
    const inst = mount(createLhFloatingPanelOptions(), {
      anchors: [100, 500],
      'model-value': 1,
    })
    expect(inst.data.panelHeight).toBe(500)
    expect(inst.data.anchorCount).toBe(2)
    expect(inst.data.ariaLabel).toBe('悬浮面板 第 2 / 2 档')
  })

  it('触摸拖拽吸附：header 落点 → 跟手 heightChange → 松手吸附上档抛 change', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 500] })
    // 落点 y=800（面板当前 100px，首档）
    inst.onTouchStart(touch(800))
    expect(inst.data.classes).toContain('lh-floating-panel--dragging')
    expect(inst.events).toEqual([])
    // 跟手：指针上移 400 → 高度 100 + 400 = 500（上限钳制）
    inst.onTouchMove(touch(400))
    expect(inst.data.panelHeight).toBe(500)
    expect(inst.events).toEqual([{ name: 'heightChange', detail: { height: 500 } }])
    // 松手：吸附最近锚点（500 = 末档）→ 受控回写 + change
    inst.onTouchEnd(touch(300, 'header', true))
    expect(inst.events).toEqual([
      { name: 'heightChange', detail: { height: 500 } },
      { name: 'update:modelValue', detail: { index: 1 } },
      { name: 'change', detail: { index: 1 } },
    ])
    // 吸附后：跟手修饰摘除，面板高度 = 末档
    expect(inst.data.classes).not.toContain('lh-floating-panel--dragging')
    expect(inst.data.panelHeight).toBe(500)
    expect(inst.data.ariaLabel).toBe('悬浮面板 第 2 / 2 档')
  })

  it('拖回原档位：仅 heightChange，不抛 change / update:modelValue', () => {
    const inst = mount(createLhFloatingPanelOptions(), { anchors: [100, 500] })
    inst.onTouchStart(touch(800))
    inst.onTouchMove(touch(750))
    expect(inst.events).toEqual([{ name: 'heightChange', detail: { height: 150 } }])
    // 松手落点接近起点：吸附回首档（100），档位未变 → 无 change
    inst.onTouchEnd(touch(790, 'header', true))
    expect(inst.events).toEqual([
      { name: 'heightChange', detail: { height: 150 } },
      { name: 'heightChange', detail: { height: 100 } },
    ])
    expect(inst.data.panelHeight).toBe(100)
  })

  it('跟手钳制：拖超出锚点区间按边界收敛（下限 100）', () => {
    const inst = mount(createLhFloatingPanelOptions(), {
      anchors: [100, 500],
      'model-value': 1,
    })
    expect(inst.data.panelHeight).toBe(500)
    inst.onTouchStart(touch(800))
    // 从上限档（500）下拖 450 → 50 → 钳制到下限 100
    inst.onTouchMove(touch(1250))
    expect(inst.data.panelHeight).toBe(100)
    expect(inst.events).toEqual([{ name: 'heightChange', detail: { height: 100 } }])
  })

  it('受控优先：model-value 变化 → 面板高度即时跟随', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 500] })
    expect(inst.data.panelHeight).toBe(100)
    patchProps(inst, options, { 'model-value': 1 })
    expect(inst.data.panelHeight).toBe(500)
    expect(inst.data.ariaLabel).toBe('悬浮面板 第 2 / 2 档')
    // disabled 同步落类名
    patchProps(inst, options, { disabled: true })
    expect(inst.data.classes).toContain('lh-floating-panel--disabled')
  })

  it('disabled：落笔不进入拖拽，无任何事件', () => {
    const inst = mount(createLhFloatingPanelOptions(), {
      anchors: [100, 500],
      disabled: true,
    })
    inst.onTouchStart(touch(800))
    inst.onTouchMove(touch(400))
    inst.onTouchEnd(touch(300, 'header', true))
    expect(inst.events).toEqual([])
    expect(inst.data.panelHeight).toBe(100)
    expect(inst.data.classes).not.toContain('lh-floating-panel--dragging')
  })

  it('content-draggable=false：内容区落笔不拖拽，头部仍可拖', () => {
    const options = createLhFloatingPanelOptions()
    const inst = mount(options, { anchors: [100, 500], 'content-draggable': false })
    expect(inst.data.classes).not.toContain('lh-floating-panel--content-draggable')
    // 内容区（zone=content）落笔：门控拦截
    inst.onTouchStart(touch(800, 'content'))
    inst.onTouchMove(touch(400, 'content'))
    inst.onTouchEnd(touch(300, 'content', true))
    expect(inst.events).toEqual([])
    expect(inst.data.classes).not.toContain('lh-floating-panel--dragging')
    // 头部落笔：正常拖拽
    inst.onTouchStart(touch(800, 'header'))
    inst.onTouchMove(touch(400, 'header'))
    inst.onTouchEnd(touch(300, 'header', true))
    expect(inst.events.some((e) => e.name === 'change')).toBe(true)
  })

  it('safe-area-inset-bottom=false：根类不含 --safe-area', () => {
    const inst = mount(createLhFloatingPanelOptions(), { 'safe-area-inset-bottom': false })
    expect(inst.data.classes).not.toContain('lh-floating-panel--safe-area')
  })

  it('header 插槽默认渲染 __handle 把手 + default 插槽承载内容（模板契约）', () => {
    const axml = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lh-floating-panel/lh-floating-panel.axml'),
      'utf-8',
    )
    // header 插槽默认渲染把手（share styles 真源 __handle）
    expect(axml).toContain('slot name="header"')
    expect(axml).toContain('lh-floating-panel__handle')
    // default 插槽 + 头部 / 内容结构类
    expect(axml).toContain('<slot></slot>')
    expect(axml).toContain('lh-floating-panel__header')
    expect(axml).toContain('lh-floating-panel__content')
    // 高度内联 style 承载吸附档位
    expect(axml).toContain('height: {{panelHeight}}px;')
    // 内容区拖拽来源标记
    expect(axml).toContain('data-zone="content"')
  })

  it('纯函数直测：吸附 / 钳制 / 拖拽换算与视图状态同源（share 真源）', () => {
    const { px } = normalizeAnchors([100, 500], 667)
    expect(px).toEqual([100, 500])
    expect(nearestAnchorIndex(120, px)).toBe(0)
    expect(nearestAnchorIndex(300, px)).toBe(0) // 距离并列取较低锚点
    expect(nearestAnchorIndex(301, px)).toBe(1)
    expect(resolveSnapIndex(499, px)).toBe(1)
    expect(clampPanelHeight(50, px)).toBe(100)
    expect(clampPanelHeight(600, px)).toBe(500)
    expect(computeDragHeight(100, 800, 400, px)).toBe(500)
    // 中点吸附语义：拖过半程即上档
    expect(resolveSnapIndex(301, px)).toBe(1)
    expect(resolveSnapIndex(299, px)).toBe(0)
  })
})
