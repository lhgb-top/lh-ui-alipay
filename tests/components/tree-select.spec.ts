/**
 * lh-tree-select 逻辑层单测（share core tree 契约的端侧包装，胶水组合）
 */
import { describe, expect, it } from 'vitest'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getSelectedKeys,
  getTreeSelectDisplayText,
  getTreeSelectPlaceholder,
  LH_TREE_SELECT_DEFAULTS,
} from '../../src/components/lh-tree-select/logic'
import type { LhTreeNode, LhTreeSelectProps } from '../../src/components/lh-tree-select/logic'

const treeData: LhTreeNode[] = [
  {
    key: '1',
    label: '华东',
    children: [
      { key: '1-1', label: '浙江' },
      { key: '1-2', label: '上海' },
    ],
  },
  { key: '2', label: '华北' },
]

const base: LhTreeSelectProps = { ...LH_TREE_SELECT_DEFAULTS, data: treeData }

describe('lh-tree-select logic', () => {
  it('默认值与 LH_TREE_SELECT_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_TREE_SELECT_DEFAULTS.data).toEqual([])
    expect(LH_TREE_SELECT_DEFAULTS.modelValue).toBeNull()
    expect(LH_TREE_SELECT_DEFAULTS.multiple).toBe(false)
    expect(LH_TREE_SELECT_DEFAULTS.disabled).toBe(false)
    expect(LH_TREE_SELECT_DEFAULTS.placeholder).toBe('')
  })

  it('当前值统一起成键数组（单选长度 ≤ 1，多选即勾选键数组）', () => {
    expect(getSelectedKeys(null)).toEqual([])
    expect(getSelectedKeys('1')).toEqual(['1'])
    expect(getSelectedKeys(['1', '1-1'])).toEqual(['1', '1-1'])
  })

  it('触发器回显：已选键 label 以「、」拼接（share findTreeNode 真源）', () => {
    expect(getTreeSelectDisplayText(treeData, '1-1')).toBe('浙江')
    expect(getTreeSelectDisplayText(treeData, ['1', '2'])).toBe('华东、华北')
    expect(getTreeSelectDisplayText(treeData, 'missing')).toBe('')
    expect(getTreeSelectDisplayText(treeData, null)).toBe('')
  })

  it('占位文案：props.placeholder 优先，缺省固定中文（同 select / pagination 口径）', () => {
    expect(getTreeSelectPlaceholder(base)).toBe('请选择')
    expect(getTreeSelectPlaceholder({ ...base, placeholder: '挑一个' })).toBe('挑一个')
  })

  it('弹层内联样式：初始隐藏占位 / 最终定位（宽度跟随触发器）/ 全屏遮罩', () => {
    expect(getInitialPopperStyle()).toContain('visibility: hidden;')
    const style = buildPopperStyle(88, 12, 320, 2002)
    expect(style).toContain('top: 88px;')
    expect(style).toContain('left: 12px;')
    expect(style).toContain('width: 320px;')
    expect(style).toContain('z-index: 2002;')
    expect(buildMaskStyle(2001)).toContain('position: fixed;')
  })
})
