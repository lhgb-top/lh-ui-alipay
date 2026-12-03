/**
 * lh-action-sheet 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * items 分组归一、禁用语义、显隐与遮罩关闭判定、类名与无障碍标签
 * 真源在 share core/action-sheet（core 单测唯一一份在 share 仓）；
 * 这里测 alipay 端的分组视图预计算（直接喂 setData 形态）与
 * properties / observers 调度 + select / cancel / update:modelValue
 * 事件抛出 + 遮罩关闭判定。
 */
import { describe, expect, it } from 'vitest'
import {
  buildActionSheetGroups,
  createLhActionSheetViewState,
  getActionSheetCancelLabel,
} from '../../src/components/lh-action-sheet/logic'
import { createLhActionSheetOptions } from '../../src/components/lh-action-sheet/lh-action-sheet'
import {
  LH_ACTION_SHEET_DEFAULTS,
  type LhActionSheetItem,
  type LhActionSheetProps,
} from '../../src/components/lh-action-sheet/types'
import { LH_ACTION_SHEET_DEFAULTS as SHARE_DEFAULTS } from '@lh-ui/share/lib/core/action-sheet/logic'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'

const items: LhActionSheetItem[] = [
  { name: '拍照', group: 'a' },
  { name: '从相册选择', group: 'a' },
  { name: '删除', color: 'danger' },
  { name: '保存', color: '#2B4C7C' },
  { name: '不可点', disabled: true },
]

const base: LhActionSheetProps = { ...LH_ACTION_SHEET_DEFAULTS, items }

interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  onItemTap(e: unknown): void
  onCancelTap(): void
  onMaskTap(): void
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

describe('lh-action-sheet logic（视图状态映射）', () => {
  it('LH_ACTION_SHEET_DEFAULTS 与 share 默认值逐键一致（防跨端漂移）', () => {
    expect(LH_ACTION_SHEET_DEFAULTS.closeOnClickMask).toBe(SHARE_DEFAULTS.closeOnClickMask)
    expect(LH_ACTION_SHEET_DEFAULTS.safeAreaInsetBottom).toBe(SHARE_DEFAULTS.safeAreaInsetBottom)
    expect(LH_ACTION_SHEET_DEFAULTS.closeOnClickMask).toBe(true)
    expect(LH_ACTION_SHEET_DEFAULTS.safeAreaInsetBottom).toBe(true)
    // cancelText 为三态键（undefined = locales 兜底；'' = 隐藏）
    expect(LH_ACTION_SHEET_DEFAULTS.cancelText).toBeUndefined()
  })

  it('分组视图：相邻同 group 划组，项内回填原始下标（share groupActionSheetItems 真源）', () => {
    const groups = buildActionSheetGroups(base)
    // share 真值：同 group 相邻合并；无 group 项两两「同为默认组」也合并
    expect(groups).toHaveLength(2)
    expect(groups[0].items.map((it) => it.name)).toEqual(['拍照', '从相册选择'])
    expect(groups[1].items.map((it) => it.name)).toEqual(['删除', '保存', '不可点'])
    // 原始下标（select 事件契约回传）
    expect(groups[0].items[0].index).toBe(0)
    expect(groups[1].items[0].index).toBe(2)
    expect(groups[1].items[2].index).toBe(4)
  })

  it('项级类名：disabled / danger 修饰（share getActionSheetItemClassNames 真源）', () => {
    const groups = buildActionSheetGroups(base)
    expect(groups[1].items[0].classes).toContain('lh-action-sheet__item--danger')
    expect(groups[1].items[2].classes).toContain('lh-action-sheet__item--disabled')
    expect(groups[0].items[0].classes).toBe('lh-action-sheet__item')
  })

  it('自定义 color：非 danger 值走内联 style（share 修饰类契约的端侧补齐）', () => {
    const groups = buildActionSheetGroups(base)
    expect(groups[1].items[1].itemStyle).toBe('color: #2B4C7C;')
    expect(groups[1].items[0].itemStyle).toBe('')
    expect(groups[0].items[0].itemStyle).toBe('')
  })

  it('取消按钮：空串隐藏（share showActionSheetCancel 契约），未传取 locales 兜底', () => {
    expect(createLhActionSheetViewState(base).showCancel).toBe(true)
    expect(createLhActionSheetViewState({ ...base, cancelText: '' }).showCancel).toBe(false)
    expect(getActionSheetCancelLabel(undefined)).toBe('取消')
    expect(getActionSheetCancelLabel('算了')).toBe('算了')
  })

  it('根类名：--visible / --safe-area 修饰（share getActionSheetClassNames 真源）', () => {
    const hidden = createLhActionSheetViewState({ ...base, modelValue: false })
    expect(hidden.classes).toContain('lh-action-sheet')
    expect(hidden.classes).not.toContain('lh-action-sheet--visible')
    expect(hidden.visible).toBe(false)
    const shown = createLhActionSheetViewState({ ...base, modelValue: true })
    expect(shown.classes).toContain('lh-action-sheet--visible')
    expect(shown.visible).toBe(true)
    expect(shown.classes).toContain('lh-action-sheet--safe-area')
    const noSafeArea = createLhActionSheetViewState({
      ...base,
      modelValue: true,
      safeAreaInsetBottom: false,
    })
    expect(noSafeArea.classes).not.toContain('lh-action-sheet--safe-area')
  })

  it('aria：标题优先，否则 share 兜底标识（getActionSheetAria 真源）', () => {
    expect(createLhActionSheetViewState({ ...base, title: '选择操作' }).ariaLabel).toBe('选择操作')
    expect(createLhActionSheetViewState(base).ariaLabel).toBe('lh-action-sheet')
    expect(createLhActionSheetViewState(base).ariaRole).toBe('dialog')
  })

  it('空 items 安全：分组视图为空', () => {
    expect(buildActionSheetGroups({ ...base, items: [] })).toEqual([])
  })
})

describe('lh-action-sheet Component 调度模拟', () => {
  it('properties 默认值与契约一致', () => {
    const props = createLhActionSheetOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(false)
    expect(props.items?.value).toEqual([])
    expect(props.title?.value).toBe('')
    // cancel-text 为三态键（type: null，默认 undefined = locales 兜底渲染）
    expect(props['cancel-text']?.value).toBeUndefined()
    expect(props['close-on-click-mask']?.value).toBe(true)
    expect(props['safe-area-inset-bottom']?.value).toBe(true)
  })

  it('attached 产出首屏视图数据（分组视图 / 取消按钮 / 默认隐藏）', () => {
    const inst = mount(createLhActionSheetOptions(), { items, title: '选择操作' })
    const groups = inst.data.groups as Array<{ items: Array<{ name: string }> }>
    expect(groups).toHaveLength(2)
    expect(inst.data.showCancel).toBe(true)
    expect(inst.data.cancelLabel).toBe('取消')
    expect(inst.data.visible).toBe(false)
    expect(inst.data.ariaLabel).toBe('选择操作')
  })

  it('observers 联动：model-value 变化驱动 --visible 类', () => {
    const options = createLhActionSheetOptions()
    const inst = mount(options, { items })
    patchProps(inst, options, { 'model-value': true })
    expect(inst.data.visible).toBe(true)
    expect(inst.data.classes).toContain('lh-action-sheet--visible')
    patchProps(inst, options, { 'model-value': false })
    expect(inst.data.visible).toBe(false)
    expect(inst.data.classes).not.toContain('lh-action-sheet--visible')
  })

  it('onItemTap 抛 select + update:modelValue（含原始下标与名称）', () => {
    const inst = mount(createLhActionSheetOptions(), { items })
    inst.onItemTap(tapEvent(2))
    expect(inst.events).toEqual([
      { name: 'select', detail: { index: 2, name: '删除' } },
      { name: 'update:modelValue', detail: { visible: false } },
    ])
  })

  it('禁用项不抛事件（share isActionSheetItemEnabled 真源守卫）', () => {
    const inst = mount(createLhActionSheetOptions(), { items })
    inst.onItemTap(tapEvent(4))
    expect(inst.events).toEqual([])
  })

  it('onCancelTap 抛 cancel + update:modelValue', () => {
    const inst = mount(createLhActionSheetOptions(), { items })
    inst.onCancelTap()
    expect(inst.events).toEqual([
      { name: 'cancel' },
      { name: 'update:modelValue', detail: { visible: false } },
    ])
  })

  it('onMaskTap：close-on-click-mask 默认放行；显式 false 不关', () => {
    const inst = mount(createLhActionSheetOptions(), { items, 'model-value': true })
    inst.onMaskTap()
    expect(inst.events).toEqual([{ name: 'update:modelValue', detail: { visible: false } }])

    const strict = mount(createLhActionSheetOptions(), {
      items,
      'model-value': true,
      'close-on-click-mask': false,
    })
    strict.onMaskTap()
    expect(strict.events).toEqual([])
  })

  it('非法下标不抛事件（无 dataset / 越界 / 非数字）', () => {
    const inst = mount(createLhActionSheetOptions(), { items })
    inst.onItemTap({ currentTarget: { dataset: {} } })
    inst.onItemTap(tapEvent(99))
    inst.onItemTap({ currentTarget: { dataset: { index: 'x' } } })
    expect(inst.events).toEqual([])
  })
})
