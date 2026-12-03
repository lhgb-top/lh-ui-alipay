/**
 * lh-transfer 逻辑层单测（share core transfer 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TRANSFER_DEFAULTS,
  buildTransferView,
  getTransferAriaFields,
  moveTransfer,
  resolveLeftTitle,
  resolveRightTitle,
  resolveSourceKeys,
  toggleItemChecked,
  toggleSideAll,
} from '../../src/components/lh-transfer/logic'
import type {
  LhTransferProps,
  LhTransferState,
} from '../../src/components/lh-transfer/logic'
import type { LhTransferItem } from '@lh-ui/share/lib/core/transfer/types'

const data: LhTransferItem[] = [
  { key: 1, label: '备选项一' },
  { key: 2, label: '备选项二' },
  { key: 3, label: '备选项三' },
  { key: 4, label: '禁用项', disabled: true },
]

const initialState = (): LhTransferState => ({
  sourceKeys: [1, 2],
  checkedKeys: [],
  leftQuery: '',
  rightQuery: '',
})

const base: LhTransferProps = { ...LH_TRANSFER_DEFAULTS, data }

describe('lh-transfer logic', () => {
  it('默认值与 LH_TRANSFER_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_TRANSFER_DEFAULTS.value).toBeUndefined()
    expect(LH_TRANSFER_DEFAULTS.data).toEqual([])
    expect(LH_TRANSFER_DEFAULTS.disabled).toBe(false)
    expect(LH_TRANSFER_DEFAULTS.leftTitle).toBe('')
    expect(LH_TRANSFER_DEFAULTS.rightTitle).toBe('')
  })

  it('源区键受控优先：value 传数组时覆盖内部态（share partitionTransferData 真源）', () => {
    const state = initialState()
    expect(resolveSourceKeys({ ...base, value: [3] }, state)).toEqual([3])
    expect(resolveSourceKeys({ ...base, value: undefined }, state)).toEqual([1, 2])
    // 空数组也是受控声明（等价 uniapp 的 modelValue 空数组语义）
    expect(resolveSourceKeys({ ...base, value: [] }, state)).toEqual([])
  })

  it('标题文案 props > 语言包兜底（红线 1：文案不持有副本）', () => {
    expect(resolveLeftTitle({ ...base })).toBe('列表一')
    expect(resolveRightTitle({ ...base })).toBe('列表二')
    expect(resolveLeftTitle({ ...base, leftTitle: '可选' })).toBe('可选')
    expect(resolveRightTitle({ ...base, rightTitle: '已选' })).toBe('已选')
  })

  it('预计算视图：分区 + 计数 + 按钮禁用态可直接喂 setData', () => {
    const view = buildTransferView({ ...base }, initialState())
    expect(view.classes[0]).toBe('lh-transfer')
    expect(view.leftPanelClasses).toContain('lh-transfer-panel--left')
    expect(view.rightPanelClasses).toContain('lh-transfer-panel--right')
    // sourceKeys [1,2] → 左侧两项，右侧两项（含禁用项）
    expect(view.left.list).toHaveLength(2)
    expect(view.right.list).toHaveLength(2)
    expect(view.left.countText).toBe('2 / 4')
    expect(view.right.countText).toBe('2 / 4')
    expect(view.moveRightDisabled).toBe(true)
    expect(view.moveLeftDisabled).toBe(true)
    // 列表项纯数据形态：label 回退、类名含 disabled 修饰
    const disabledItem = view.right.list.find((i) => i.key === 4)
    expect(disabledItem?.classes).toContain('lh-transfer-panel__item--disabled')
    expect(disabledItem?.classes).toContain('lh-transfer-panel__item')
    view.left.list.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
    })
  })

  it('勾选切换 + 全选态（share toggleTransferChecked / getTransferCheckAllState 真源）', () => {
    const state = initialState()
    let next = toggleItemChecked({ ...base }, state, 1)
    expect(next).toEqual([1])
    next = toggleItemChecked({ ...base }, { ...state, checkedKeys: [1] }, 1)
    expect(next).toEqual([])

    // 禁用项不响应
    next = toggleItemChecked({ ...base, value: [] }, { ...state, checkedKeys: [] }, 4)
    expect(next).toEqual([])

    // 全选左侧（sourceKeys [1,2] → 左侧 [1,2]）
    next = toggleSideAll({ ...base }, { ...state, checkedKeys: [] }, 'left')
    expect(next).toEqual([1, 2])
    const view = buildTransferView({ ...base }, { ...state, checkedKeys: [1, 2] })
    expect(view.left.allState).toBe('all')
    expect(view.left.allChecked).toBe(true)
    expect(view.left.checkedCount).toBe(2)
    expect(view.moveRightDisabled).toBe(false)

    // 二次全选 = 取消
    next = toggleSideAll({ ...base }, { ...state, checkedKeys: [1, 2] }, 'left')
    expect(next).toEqual([])
  })

  it('部分选中为 some 态（原生 checkbox 无 indeterminate，端上仅 all 勾选）', () => {
    const view = buildTransferView({ ...base }, { ...initialState(), checkedKeys: [1] })
    expect(view.left.allState).toBe('some')
    expect(view.left.allChecked).toBe(false)
    expect(view.left.checkedCount).toBe(1)
  })

  it('搜索过滤（share filterTransferItems 真源，大小写不敏感）', () => {
    // 全量在左侧（受控 value = 全量键）才便于断言左列表过滤结果
    const allLeft: LhTransferProps = { ...base, value: [1, 2, 3, 4] }
    const view = buildTransferView(allLeft, { ...initialState(), leftQuery: '选项二' })
    expect(view.left.list).toHaveLength(1)
    expect(view.left.list[0].key).toBe(2)
    // 过滤为空时列表为空（模板渲染空态文案）
    const empty = buildTransferView(allLeft, { ...initialState(), leftQuery: 'zzz' })
    expect(empty.left.list).toEqual([])
  })

  it('移动：左→右搬走勾选键并清空勾选（share moveTransferKeys 真源）', () => {
    const state = { ...initialState(), checkedKeys: [1] }
    const result = moveTransfer({ ...base }, state, 'left-to-right')
    expect(result.sourceKeys).toEqual([2])
    expect(result.checkedKeys).toEqual([])
    // 非受控语义下分区结果随之变化
    const view = buildTransferView({ ...base, value: undefined }, { ...state, sourceKeys: result.sourceKeys })
    expect(view.left.list.map((i) => i.key)).toEqual([2])
    expect(view.right.list.map((i) => i.key)).toEqual([1, 3, 4])
  })

  it('移动：右→左并入源区并去重；禁用项 / 幽灵键不参与移动', () => {
    const state = { ...initialState(), sourceKeys: [], checkedKeys: [1, 4, 99] }
    const result = moveTransfer({ ...base }, state, 'right-to-left')
    // 禁用项 4 与幽灵键 99 被过滤，仅 1 搬入
    expect(result.sourceKeys).toEqual([1])
    expect(result.checkedKeys).toEqual([])
  })

  it('disabled 时勾选 / 全选 / 移动均不响应', () => {
    const state = initialState()
    expect(toggleItemChecked({ ...base, disabled: true }, state, 1)).toEqual([])
    expect(toggleSideAll({ ...base, disabled: true }, state, 'left')).toEqual([])
    const moved = moveTransfer({ ...base, disabled: true }, state, 'left-to-right')
    expect(moved.sourceKeys).toBe(state.sourceKeys)
    const view = buildTransferView({ ...base, disabled: true }, state)
    expect(view.classes).toContain('lh-transfer--disabled')
    expect(view.moveRightDisabled).toBe(true)
  })

  it('buildViewState 输出可直接喂 setData（无函数 / 无 Date）', () => {
    const view = buildTransferView({ ...base }, { ...initialState(), checkedKeys: [1] })
    const json = JSON.stringify(view)
    expect(json).toContain('lh-transfer-panel__item')
    expect(() => JSON.stringify(view)).not.toThrow()
  })

  it('aria 列表盒语义：列表 role=listbox、项 role=option + 勾选 / 禁用联动（端侧轻量纯函数）', () => {
    expect(getTransferAriaFields().listRole).toBe('listbox')
    // 左面板持有源区键（sourceKeys [1, 2]）；勾选键 1
    const view = buildTransferView(base, { ...initialState(), checkedKeys: [1] })
    expect(view.left.ariaRole).toBe('listbox')
    expect(view.right.ariaRole).toBe('listbox')
    const checked = view.left.list.find((i) => i.key === 1)
    const normal = view.left.list.find((i) => i.key === 2)
    expect(checked?.ariaRole).toBe('option')
    expect(checked?.ariaSelected).toBe(true)
    expect(checked?.ariaDisabled).toBe(false)
    expect(normal?.ariaSelected).toBe(false)
    // 禁用项落在右面板（sourceKeys 之外的键）
    const disabled = view.right.list.find((i) => i.key === 4)
    expect(disabled?.ariaDisabled).toBe(true)
  })
})
