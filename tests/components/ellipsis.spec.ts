/**
 * lh-ellipsis 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 截断 / 类名 / CSS 变量 / 无障碍标签真源在 share core/ellipsis（core 单测
 * 唯一一份在 share 仓）；这里测 alipay 端的视图状态映射、受控/非受控切换
 * 与 triggerEvent 产出（change / clickaction）。
 */
import { describe, expect, it } from 'vitest'
import { createLhEllipsisViewState, clampRows } from '../../src/components/lh-ellipsis/logic'
import { createLhEllipsisOptions } from '../../src/components/lh-ellipsis/lh-ellipsis'
import { LH_ELLIPSIS_DEFAULTS } from '../../src/components/lh-ellipsis/types'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'
import type { LhEllipsisProps } from '../../src/components/lh-ellipsis/types'

const base: LhEllipsisProps = { ...LH_ELLIPSIS_DEFAULTS }

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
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
  }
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
function patchProps(inst: FakeInstance, options: AlipayComponentOptions, patch: Record<string, unknown>) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

describe('lh-ellipsis logic（视图状态映射）', () => {
  it('默认值与 LH_ELLIPSIS_DEFAULTS 一致', () => {
    expect(LH_ELLIPSIS_DEFAULTS.rows).toBe(1)
    expect(LH_ELLIPSIS_DEFAULTS.expandable).toBe(false)
    expect(LH_ELLIPSIS_DEFAULTS.position).toBe('end')
  })

  it('默认视图状态：原文直显 + 单行 line-clamp 变量', () => {
    const view = createLhEllipsisViewState({ ...base, content: longText }, false)
    expect(view.classes).toContain('lh-ellipsis')
    expect(view.displayText).toBe(longText)
    expect(view.textStyle).toContain('--lh-ellipsis-rows: 1;')
    expect(view.isExpanded).toBe(false)
    expect(view.actionLabel).toBe('展开')
    expect(view.ariaLabel).toBe(longText.slice(0, 40))
  })

  it('rows 规范化：非法值归一为 1', () => {
    expect(clampRows(0)).toBe(1)
    expect(clampRows(3)).toBe(3)
    expect(clampRows(undefined)).toBe(1)
  })

  it('middle 位置：JS 截断 + 不设 line-clamp 变量', () => {
    const view = createLhEllipsisViewState(
      { ...base, content: longText, position: 'middle' },
      false,
    )
    expect(view.displayText).toContain('…')
    expect(view.displayText.startsWith('lh-ui 是')).toBe(true)
    expect(view.classes).toContain('lh-ellipsis--middle')
    expect(view.textStyle).toBe('')
    // middle 位置展开后回复原文
    const expanded = createLhEllipsisViewState(
      { ...base, content: longText, position: 'middle' },
      true,
    )
    expect(expanded.displayText).toBe(longText)
    expect(expanded.classes).toContain('lh-ellipsis--expanded')
  })

  it('actionText 自定义文案不随展开态切换', () => {
    const collapsed = createLhEllipsisViewState(
      { ...base, content: longText, actionText: '更多' },
      false,
    )
    expect(collapsed.actionLabel).toBe('更多')
    const expanded = createLhEllipsisViewState(
      { ...base, content: longText, actionText: '更多' },
      true,
    )
    expect(expanded.actionLabel).toBe('更多')
  })

  it('展开态 actionLabel 切换为收起', () => {
    const view = createLhEllipsisViewState({ ...base, content: longText }, true)
    expect(view.actionLabel).toBe('收起')
  })

  it('无障碍标签：自定义优先 / 内容摘要兜底', () => {
    const custom = createLhEllipsisViewState(
      { ...base, content: longText, ellipsisLabel: '详情' },
      false,
    )
    expect(custom.ariaLabel).toBe('详情')
  })

  it('受控优先：expanded 属性传入时忽略内部态', () => {
    const view = createLhEllipsisViewState(
      { ...base, content: longText, expanded: true },
      false,
    )
    expect(view.isExpanded).toBe(true)
    const closed = createLhEllipsisViewState(
      { ...base, content: longText, expanded: false },
      true,
    )
    expect(closed.isExpanded).toBe(false)
  })
})

describe('lh-ellipsis Component 调度模拟', () => {
  it('properties 默认值与 LH_ELLIPSIS_DEFAULTS 一致', () => {
    const props = createLhEllipsisOptions().properties as Record<string, { value?: unknown }>
    expect(props.rows?.value).toBe(1)
    expect(props.expandable?.value).toBe(false)
    expect(props.position?.value).toBe('end')
    expect(props.expanded?.value).toBe(null)
    expect(props.content?.value).toBe('')
  })

  it('attached 产出首屏视图数据', () => {
    const inst = mount(createLhEllipsisOptions(), { content: longText })
    const data = inst.data
    expect((data.classes as string[]).length).toBeGreaterThan(0)
    expect(data.displayText).toBe(longText)
    expect(data.textStyle as string).toContain('--lh-ellipsis-rows')
    expect(data.actionLabel).toBe('展开')
  })

  it('observers 联动：rows 变化重算视图', () => {
    const options = createLhEllipsisOptions()
    const inst = mount(options, { content: longText })
    patchProps(inst, options, { rows: 3 })
    expect(inst.data.textStyle as string).toContain('--lh-ellipsis-rows: 3;')
  })

  it('onActionTap：非受控切换 + change / clickaction 事件', () => {
    const options = createLhEllipsisOptions()
    const inst = mount(options, { content: longText, expandable: true, rows: 2 })
    ;(inst as unknown as { onActionTap: () => void }).onActionTap()
    expect(inst.events).toEqual([
      { name: 'change', detail: { expanded: true } },
      { name: 'clickaction', detail: {} },
    ])
    expect(inst.data.isExpanded).toBe(true)
    expect(inst.data.actionLabel).toBe('收起')
    // 再点一次：收起
    ;(inst as unknown as { onActionTap: () => void }).onActionTap()
    expect(inst.events[2]).toEqual({ name: 'change', detail: { expanded: false } })
    expect(inst.data.isExpanded).toBe(false)
  })

  it('受控模式：expanded 属性传入时 onActionTap 不改视图态', () => {
    const options = createLhEllipsisOptions()
    const inst = mount(options, { content: longText, expandable: true, expanded: false })
    ;(inst as unknown as { onActionTap: () => void }).onActionTap()
    // 受控：使用方未更新 expanded 前，视图保持 false
    expect(inst.data.isExpanded).toBe(false)
    // 事件照常抛出（由使用方决定是否回写）
    expect(inst.events).toEqual([
      { name: 'change', detail: { expanded: true } },
      { name: 'clickaction', detail: {} },
    ])
  })
})
