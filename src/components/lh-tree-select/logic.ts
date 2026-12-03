/**
 * lh-tree-select 组件逻辑胶水（无 core 的登记胶水组合）
 *
 * 【契约】share core 没有 tree-select 模块，与 wxapp / uniapp 端同构：
 * select 触发器（回显 / 占位 / 箭头）+ 内嵌 lh-tree 面板（展开 / 选中 /
 * 勾选），树的全部纯逻辑都在 lh-tree 里消费 core/tree 纯函数，本组件
 * 零拷贝（对齐 plus 形态）。props：data / model-value / multiple /
 * disabled / placeholder。事件 change（wxapp 的 update:model-value 端上
 * 以 change 承载，见 ts 层头注释）。share 的 findTreeNode 是回显的唯一
 * 真源。
 *
 * 【端内机制】组件树内 fixed 面板 + SelectorQuery 度量 + 页内透明遮罩
 * （ts 层）。面板 a:if 控制：每次打开内嵌 lh-tree 重新挂载，以当前值
 * 作为 default-*-keys 初值（端内树为非受控态，open 重建即回显口径）。
 * 单选点节点即选中并关闭；多选勾选走 checkbox（父子级联）。
 */
import { findTreeNode } from '@lh-ui/share/lib/core/tree/logic'
import type { LhTreeNode } from '@lh-ui/share/lib/core/tree/types'

/** share 类型同名再导出：供组件层与使用方引用（真源仍在 share core） */
export type { LhTreeNode }
import { styleToString } from '../../utils/props'

/** tree-select 组件的属性 */
export interface LhTreeSelectProps {
  /** 树数据 */
  data: LhTreeNode[]
  /** 当前值（单选 string / 多选 string[]） */
  modelValue: string | string[] | null
  /** 多选（显示勾选框，值为勾选键数组，父子级联） */
  multiple: boolean
  /** 禁用 */
  disabled: boolean
  /** 占位文本 */
  placeholder: string
}

/** 默认值与 plus / wxapp 的默认值一致 */
export const LH_TREE_SELECT_DEFAULTS: LhTreeSelectProps = {
  data: [],
  modelValue: null,
  multiple: false,
  disabled: false,
  placeholder: '',
}

/** 当前值统一起成键数组：单选长度 ≤ 1，多选即勾选键数组 */
export function getSelectedKeys(modelValue: string | string[] | null): string[] {
  if (modelValue == null) return []
  return Array.isArray(modelValue) ? modelValue : [modelValue]
}

/** 触发器回显文本：已选键的 label 以「、」拼接（share findTreeNode 真源） */
export function getTreeSelectDisplayText(
  data: LhTreeNode[],
  modelValue: string | string[] | null,
): string {
  return getSelectedKeys(modelValue)
    .map((key) => findTreeNode(data, key)?.label)
    .filter((label): label is string => !!label)
    .join('、')
}

/** 占位文案 */
export function getTreeSelectPlaceholder(props: LhTreeSelectProps): string {
  return props.placeholder || '请选择'
}

/**
 * 触发器的 aria 属性包（share core 无 tree-select 模块，端侧轻量纯函数）：
 * role=combobox + aria-expanded + aria-haspopup=tree + aria-disabled +
 * aria-controls 指向树面板。
 */
export interface LhTreeSelectTriggerAria {
  role: string
  expanded: boolean
  haspopup: string
  disabled: boolean
  controls: string
}

/** 树面板节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const TREE_SELECT_PANEL_ID = 'lh-tree-select-panel'

export function getTreeSelectTriggerAriaFields(
  props: LhTreeSelectProps,
  visible: boolean,
): LhTreeSelectTriggerAria {
  return {
    role: 'combobox',
    expanded: visible,
    haspopup: 'tree',
    disabled: props.disabled,
    controls: TREE_SELECT_PANEL_ID,
  }
}

/** 弹层初始 style（隐藏占位，度量完成后替换） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（宽度跟随触发器） */
export function buildPopperStyle(
  top: number,
  left: number,
  width: number,
  zIndex: number,
): string {
  return styleToString({
    position: 'fixed',
    top: `${Math.round(top)}px`,
    left: `${Math.round(left)}px`,
    width: `${Math.round(width)}px`,
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })
}

/** 遮罩 style（全屏透明，捕获点击用于关闭） */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}
