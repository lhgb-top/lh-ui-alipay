/**
 * lh-tree 逻辑层单测（share core tree 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TREE_DEFAULTS,
  buildTreeItems,
  buildTreeView,
  getTreeAriaRole,
  getTreeClasses,
  getTreeScrollStyle,
  resolveChecked,
  resolveExpanded,
  resolveSelected,
  toggleTreeCheck,
  toggleTreeExpand,
  toggleTreeSelect,
} from '../../src/components/lh-tree/logic'
import type { LhTreeProps, LhTreeState } from '../../src/components/lh-tree/logic'
import type { LhTreeNode } from '@lh-ui/share/lib/core/tree/types'

const data: LhTreeNode[] = [
  {
    key: '1',
    label: '一级一',
    children: [
      { key: '1-1', label: '二级一', children: [{ key: '1-1-1', label: '三级一' }] },
      { key: '1-2', label: '二级二', disabled: true },
    ],
  },
  { key: '2', label: '一级二' },
]

const initialState = (): LhTreeState => ({ expanded: [], selected: [], checked: [] })

const base: LhTreeProps = { ...LH_TREE_DEFAULTS, data }

describe('lh-tree logic', () => {
  it('默认值与 LH_TREE_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_TREE_DEFAULTS.showCheckbox).toBe(false)
    expect(LH_TREE_DEFAULTS.multiple).toBe(false)
    expect(LH_TREE_DEFAULTS.expandOnClickNode).toBe(true)
    expect(LH_TREE_DEFAULTS.checkStrictly).toBe(false)
    expect(LH_TREE_DEFAULTS.disabled).toBe(false)
    expect(LH_TREE_DEFAULTS.expandedKeys).toBeUndefined()
    expect(LH_TREE_DEFAULTS.maxHeight).toBeUndefined()
  })

  it('受控键优先于内部态（expandedKeys / selectedKeys / checkedKeys）', () => {
    const state = initialState()
    expect(resolveExpanded({ ...base, expandedKeys: ['2'] }, state)).toEqual(['2'])
    expect(resolveSelected({ ...base, selectedKeys: ['1'] }, state)).toEqual(['1'])
    expect(resolveChecked({ ...base, checkedKeys: ['1-1'] }, state)).toEqual(['1-1'])
    expect(resolveExpanded({ ...base }, state)).toEqual([])
  })

  it('flattenTree 预计算：只渲染顶层（未展开），含叶子 / 缩进 / 类名', () => {
    const items = buildTreeItems(base, initialState())
    expect(items.map((i) => i.key)).toEqual(['1', '2'])
    expect(items[0].isLeaf).toBe(false)
    expect(items[1].isLeaf).toBe(true)
    expect(items[0].classes).toContain('lh-tree-node')
    expect(items[1].classes).toContain('lh-tree-node--leaf')
    expect(items[0].indentStyle).toContain('padding-left: 8px;')
    expect(items.length).toBeGreaterThan(0)
    // 渲染行纯数据形态：无函数 / 无 Date
    items.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(typeof item.indentStyle).toBe('string')
    })
  })

  it('展开后扁平输出含子孙（share flattenTree 真源，setData 友好）', () => {
    const items = buildTreeItems(base, { expanded: ['1'], selected: [], checked: [] })
    expect(items.map((i) => i.key)).toEqual(['1', '1-1', '1-2', '2'])
    expect(items[1].level).toBe(1)
    expect(items[1].indentStyle).toContain('padding-left: 26px;')
    expect(items[0].classes).toContain('lh-tree-node--expanded')
    // 孙子节点不展开
    const deep = buildTreeItems(base, { expanded: ['1', '1-1'], selected: [], checked: [] })
    expect(deep.map((i) => i.key)).toEqual(['1', '1-1', '1-1-1', '1-2', '2'])
  })

  it('容器类名挂 checkbox 修饰（share getTreeClassNames 真源）', () => {
    expect(getTreeClasses(base)).toEqual(['lh-tree'])
    expect(getTreeClasses({ ...base, showCheckbox: true })).toContain('lh-tree--checkbox')
  })

  it('勾选级联：叶子勾选 → 祖先全选加入 / 部分半选（share toggleCheckKeys 真源）', () => {
    const next = toggleTreeCheck(base, initialState(), '1-1-1')
    expect(next).toEqual(['1-1-1', '1-1', '1'])
    const items = buildTreeItems(
      { ...base, showCheckbox: true },
      { expanded: ['1'], selected: [], checked: next as string[] },
    )
    const byKey = Object.fromEntries(items.map((i) => [i.key, i]))
    expect(byKey['1'].checkState).toBe('checked')
    expect(byKey['1'].checkboxClasses).toContain('lh-tree-node__checkbox--checked')
    // 取消叶子 → 祖先一并移除
    const off = toggleTreeCheck({ ...base, showCheckbox: true }, { expanded: ['1'], selected: [], checked: next as string[] }, '1-1-1')
    expect(off).toEqual([])
  })

  it('半选态：父有一个叶子勾选时为 indeterminate（getNodeCheckState 真源）', () => {
    const items = buildTreeItems(
      { ...base, showCheckbox: true },
      { expanded: ['1'], selected: [], checked: ['1-2'] },
    )
    const byKey = Object.fromEntries(items.map((i) => [i.key, i]))
    // 1-2 是禁用叶子：不参与计数也不参与级联
    expect(byKey['1-2'].disabled).toBe(true)
    expect(byKey['1-2'].classes).toContain('lh-tree-node--disabled')
    expect(byKey['1'].checkState).toBe('unchecked')
    // 1-1 勾选（1-2 禁用不计分母）→ 父 1 全选
    const full = buildTreeItems(
      { ...base, showCheckbox: true },
      { expanded: ['1'], selected: [], checked: ['1-1', '1-1-1'] },
    )
    const byKey2 = Object.fromEntries(full.map((i) => [i.key, i]))
    expect(byKey2['1'].checkState).toBe('checked')
    // 父有两个可计数的叶子时，只勾其一 → 父半选
    // （1-2 禁用不计分母，故另造一颗两叶树测半选）
    const twoLeafData: LhTreeNode[] = [
      {
        key: 'p',
        label: '父',
        children: [
          { key: 'c1', label: '子一' },
          { key: 'c2', label: '子二' },
        ],
      },
    ]
    const partial = buildTreeItems(
      { ...LH_TREE_DEFAULTS, data: twoLeafData, showCheckbox: true },
      { expanded: ['p'], selected: [], checked: ['c1'] },
    )
    const byKey3 = Object.fromEntries(partial.map((i) => [i.key, i]))
    expect(byKey3['c1'].checkState).toBe('checked')
    expect(byKey3['c2'].checkState).toBe('unchecked')
    expect(byKey3['p'].checkState).toBe('indeterminate')
    expect(byKey3['p'].checkboxClasses).toContain('lh-tree-node__checkbox--indeterminate')
  })

  it('checkStrictly 父子不联动：勾选只增删自身', () => {
    const next = toggleTreeCheck({ ...base, checkStrictly: true }, initialState(), '1-1-1')
    expect(next).toEqual(['1-1-1'])
  })

  it('展开切换（toggleTreeExpand）与受控 expandedKeys 共存', () => {
    const state = { expanded: ['1'], selected: [], checked: [] }
    expect(toggleTreeExpand(base, state, '1')).toEqual([])
    expect(toggleTreeExpand(base, state, '2')).toEqual(['1', '2'])
    // 受控模式下仍按传入的 expandedKeys 计算
    expect(toggleTreeExpand({ ...base, expandedKeys: ['1'] }, initialState(), '1')).toEqual([])
  })

  it('选中切换：单选互斥 / multiple 追加移除；禁用项与整树禁用不响应', () => {
    expect(toggleTreeSelect(base, initialState(), '1')).toEqual(['1'])
    const multi = { ...base, multiple: true }
    const state = { expanded: [], selected: ['1'], checked: [] }
    expect(toggleTreeSelect(multi, state, '2')).toEqual(['1', '2'])
    expect(toggleTreeSelect(multi, { expanded: [], selected: ['1', '2'], checked: [] }, '1')).toEqual(['2'])
    // 禁用节点
    expect(toggleTreeSelect(base, initialState(), '1-2')).toBeUndefined()
    expect(toggleTreeCheck(base, initialState(), '1-2')).toBeUndefined()
    // 整树禁用
    expect(toggleTreeSelect({ ...base, disabled: true }, initialState(), '1')).toBeUndefined()
    expect(toggleTreeCheck({ ...base, disabled: true }, initialState(), '1')).toBeUndefined()
  })

  it('maxHeight 映射 scroll-view 滚动容器（数字补 px）', () => {
    expect(getTreeScrollStyle(base)).toBe('')
    expect(getTreeScrollStyle({ ...base, maxHeight: 300 })).toContain('max-height: 300px;')
    expect(getTreeScrollStyle({ ...base, maxHeight: '40vh' })).toContain('max-height: 40vh;')
    const view = buildTreeView({ ...base, maxHeight: 300 }, initialState())
    expect(view.scrollable).toBe(true)
    expect(buildTreeView(base, initialState()).scrollable).toBe(false)
  })

  it('buildTreeView 输出可直接喂 setData（无函数 / 无 Date）', () => {
    const view = buildTreeView({ ...base, showCheckbox: true, maxHeight: 200 }, {
      expanded: ['1'],
      selected: ['2'],
      checked: ['1-1'],
    })
    expect(() => JSON.stringify(view)).not.toThrow()
    expect(view.emptyText).toBe('暂无数据')
    expect(view.items.length).toBeGreaterThan(0)
  })

  it('空数据渲染空态', () => {
    const view = buildTreeView({ ...LH_TREE_DEFAULTS }, initialState())
    expect(view.items).toEqual([])
    expect(view.emptyText).toBe('暂无数据')
  })

  it('aria 来自 share getTreeAria / getTreeNodeAria：tree / treeitem 层级与状态联动', () => {
    // 容器：role=tree
    expect(getTreeAriaRole()).toBe('tree')
    // 展开根节点与二级节点后渲染三级叶子
    const items = buildTreeItems(base, { expanded: ['1', '1-1'], selected: ['2'], checked: [], })
    const root = items.find((i) => i.key === '1')
    const child = items.find((i) => i.key === '1-1')
    const leaf = items.find((i) => i.key === '1-1-1')
    const disabled = items.find((i) => i.key === '1-2')
    const selected = items.find((i) => i.key === '2')
    // 节点：role=treeitem + aria-level（根 1、二级 2、三级 3）
    expect(root?.ariaRole).toBe('treeitem')
    expect(root?.ariaLevel).toBe(1)
    expect(child?.ariaLevel).toBe(2)
    expect(leaf?.ariaLevel).toBe(3)
    // 有子级的非叶子节点输出 aria-expanded；叶子节点不输出（share 真源）
    expect(root?.ariaExpanded).toBe(true)
    expect(leaf?.ariaExpanded).toBe(false)
    // 选中 / 禁用联动
    expect(selected?.ariaSelected).toBe(true)
    expect(disabled?.ariaDisabled).toBe(true)
    // 勾选态：showCheckbox 时 aria-checked 命中（share getTreeNodeAria 真源）
    const checkedView = buildTreeItems(
      { ...base, showCheckbox: true },
      { expanded: ['1', '1-1'], selected: [], checked: ['1-1-1'] },
    )
    const checkedLeaf = checkedView.find((i) => i.key === '1-1-1')
    expect(checkedLeaf?.ariaChecked).toBe(true)
    const unchecked = checkedView.find((i) => i.key === '2')
    expect(unchecked?.ariaChecked).toBe(false)
  })
})
