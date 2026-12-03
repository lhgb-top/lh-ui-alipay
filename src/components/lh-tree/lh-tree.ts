/**
 * lh-tree —— 支付宝小程序原生 Tree 组件
 *
 * 【契约】props 与 plus / uniapp 对齐（见 logic.ts 头注释）；事件 expand /
 * select / check。受控 / 非受控双模：expanded-keys / selected-keys /
 * checked-keys 传数组时受控，否则走组件内部态。
 *
 * 【平台差异登记】
 * - 扁平渲染行由 logic 层预计算（flattenTree + 勾选态），模板零计算渲染。
 * - 勾选框是纯 CSS 元素（::after 伪元素绘勾 / 半选横杠）；箭头用 ▸ 字符 +
 *   --expanded 旋转类。无懒加载 / 虚拟滚动 / 键盘导航（见 logic.ts 登记）。
 * - maxHeight 设置时渲染 scroll-view 纵向滚动兜底长列表。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_TREE_DEFAULTS,
  buildTreeView,
  findTreeItemNode,
  getTreeAriaRole,
  toggleTreeCheck,
  toggleTreeExpand,
  toggleTreeSelect,
} from './logic'
import type { LhTreeProps, LhTreeState } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTreeInstance extends AlipayComponentInstance {
  state(): LhTreeState
  rebuild(partial: Record<string, unknown>): void
}

export function createLhTreeOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TREE_DEFAULTS.data },
      'show-checkbox': { type: Boolean, value: LH_TREE_DEFAULTS.showCheckbox },
      multiple: { type: Boolean, value: LH_TREE_DEFAULTS.multiple },
      'expand-on-click-node': { type: Boolean, value: LH_TREE_DEFAULTS.expandOnClickNode },
      'default-expanded-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultExpandedKeys },
      'expanded-keys': { type: null, value: LH_TREE_DEFAULTS.expandedKeys },
      'default-selected-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultSelectedKeys },
      'selected-keys': { type: null, value: LH_TREE_DEFAULTS.selectedKeys },
      'default-checked-keys': { type: Array, value: LH_TREE_DEFAULTS.defaultCheckedKeys },
      'checked-keys': { type: null, value: LH_TREE_DEFAULTS.checkedKeys },
      'check-strictly': { type: Boolean, value: LH_TREE_DEFAULTS.checkStrictly },
      disabled: { type: Boolean, value: LH_TREE_DEFAULTS.disabled },
      'max-height': { type: null, value: LH_TREE_DEFAULTS.maxHeight },
    },

    data: {
      // 内部态（非受控时的展开 / 选中 / 勾选键）
      expanded: [] as string[],
      selected: [] as string[],
      checked: [] as string[],
      // 预计算渲染视图
      classes: [] as string[],
      items: [] as Array<{
        key: string
        label: string
        level: number
        isLeaf: boolean
        expanded: boolean
        selected: boolean
        disabled: boolean
        checkState: string
        classes: string
        checkboxClasses: string
        indentStyle: string
        ariaRole: string
        ariaLevel: number
        ariaExpanded: boolean
        ariaSelected: boolean
        ariaChecked: boolean | 'indeterminate'
        ariaDisabled: boolean
      }>,
      emptyText: '',
      scrollStyle: '',
      scrollable: false,
      // 无障碍（getTreeAriaRole 真源）
      ariaRole: 'tree',
    },

    observers: {
      'data, show-checkbox, multiple, expand-on-click-node, expanded-keys, selected-keys, checked-keys, check-strictly, disabled, max-height':
        function (this: LhTreeInstance) {
          this.rebuild({})
        },
    },

    lifetimes: {
      attached(this: LhTreeInstance) {
        // 非受控初始态落地（default-* → 内部态）
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        this.setData({
          expanded: [...props.defaultExpandedKeys],
          selected: [...props.defaultSelectedKeys],
          checked: [...props.defaultCheckedKeys],
        })
        this.rebuild({})
      },
    },

    methods: {
      /** 当前内部态（从 data 取，保证与 setData 一致） */
      state(this: LhTreeInstance): LhTreeState {
        return {
          expanded: this.data.expanded as string[],
          selected: this.data.selected as string[],
          checked: this.data.checked as string[],
        }
      },
      /** 用 props + 内部态重算渲染视图；partial 先并入内部态 */
      rebuild(this: LhTreeInstance, partial: Record<string, unknown>) {
        if (Object.keys(partial).length > 0) this.setData(partial)
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const view = buildTreeView(props, this.state())
        this.setData({
          classes: view.classes,
          items: view.items,
          emptyText: view.emptyText,
          scrollStyle: view.scrollStyle,
          scrollable: view.scrollable,
          ariaRole: getTreeAriaRole(),
        })
      },
      onNodeTap(this: LhTreeInstance, event: AlipayBaseEvent) {
        const key = event.currentTarget?.dataset?.key as string | undefined
        if (!key) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const state = this.state()
        const node = findTreeItemNode(props, key)
        if (!node || node.disabled || props.disabled) return
        const item = (this.data.items as Array<{ key: string; isLeaf: boolean }>).find(
          (i) => i.key === key,
        )
        // 展开与选中都可由节点点按触发（expandOnClickNode 控制展开部分）
        if (item && !item.isLeaf && props.expandOnClickNode) {
          const nextExpanded = toggleTreeExpand(props, state, key)
          if (nextExpanded !== state.expanded) {
            this.rebuild({ expanded: nextExpanded })
            this.triggerEvent('expand', {
              key,
              expanded: nextExpanded.includes(key),
              expandedKeys: nextExpanded,
            })
          }
        }
        const nextSelected = toggleTreeSelect(props, this.state(), key)
        if (nextSelected) {
          this.rebuild({ selected: nextSelected })
          this.triggerEvent('select', { key, node, selectedKeys: nextSelected })
        }
      },
      onArrowTap(this: LhTreeInstance, event: AlipayBaseEvent) {
        const key = event.currentTarget?.dataset?.key as string | undefined
        if (!key) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const state = this.state()
        const nextExpanded = toggleTreeExpand(props, state, key)
        if (nextExpanded !== state.expanded) {
          this.rebuild({ expanded: nextExpanded })
          this.triggerEvent('expand', {
            key,
            expanded: nextExpanded.includes(key),
            expandedKeys: nextExpanded,
          })
        }
      },
      onCheckTap(this: LhTreeInstance, event: AlipayBaseEvent) {
        const key = event.currentTarget?.dataset?.key as string | undefined
        if (!key) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeProps
        const state = this.state()
        const nextChecked = toggleTreeCheck(props, state, key)
        if (!nextChecked) return
        const node = findTreeItemNode(props, key)
        this.rebuild({ checked: nextChecked })
        this.triggerEvent('check', { key, node, checkedKeys: nextChecked })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTreeOptions())
}
