/**
 * lh-transfer —— 支付宝小程序原生 Transfer 组件
 *
 * 【契约】props 与 plus / uniapp 对齐（见 logic.ts 头注释）；事件 input /
 * change。受控 / 非受控双模：value 传数组时受控，否则走组件内部 sourceKeys。
 *
 * 【平台差异登记】
 * - 双列列表走 scroll-view 纵向滚动；勾选框用原生 <checkbox>（受控显示，
 *   整行 onTap 统一触发勾选，与 uniapp MP 端的点击等价语义）。
 * - 半选态原生 checkbox 无 indeterminate，仅 all 时勾选（见 logic.ts 登记）。
 * - 移动按钮用原生 <button> 承载 share 的 lh-transfer__button 样式。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_TRANSFER_DEFAULTS,
  buildTransferView,
  getTransferAriaFields,
  moveTransfer,
  toggleItemChecked,
  toggleSideAll,
} from './logic'
import type { LhTransferProps, LhTransferState, LhTransferViewItem } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTransferInstance extends AlipayComponentInstance {
  state(): LhTransferState
  rebuild(partial: Record<string, unknown>): void
}

export function createLhTransferOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: null, value: LH_TRANSFER_DEFAULTS.value },
      data: { type: Array, value: LH_TRANSFER_DEFAULTS.data },
      'left-title': { type: String, value: LH_TRANSFER_DEFAULTS.leftTitle },
      'right-title': { type: String, value: LH_TRANSFER_DEFAULTS.rightTitle },
      disabled: { type: Boolean, value: LH_TRANSFER_DEFAULTS.disabled },
    },

    data: {
      // 内部态（非受控源区键 + 勾选 + 两侧搜索词）
      sourceKeys: [] as Array<string | number>,
      checkedKeys: [] as Array<string | number>,
      leftQuery: '',
      rightQuery: '',
      // 预计算渲染视图
      classes: [] as string[],
      leftPanelClasses: [] as string[],
      rightPanelClasses: [] as string[],
      leftTitle: '',
      rightTitle: '',
      searchPlaceholder: '',
      emptyText: '',
      moveRightDisabled: true,
      moveLeftDisabled: true,
      leftList: [] as LhTransferViewItem[],
      rightList: [] as LhTransferViewItem[],
      leftAllChecked: false,
      rightAllChecked: false,
      leftCountText: '',
      rightCountText: '',
      // 无障碍（getTransferAriaFields 端侧轻量纯函数）
      listAriaRole: 'listbox',
    },

    observers: {
      'value, data, disabled, left-title, right-title': function (this: LhTransferInstance) {
        this.rebuild({})
      },
    },

    lifetimes: {
      attached(this: LhTransferInstance) {
        this.rebuild({})
      },
    },

    methods: {
      /** 当前内部态（从 data 取，保证与 setData 一致） */
      state(this: LhTransferInstance): LhTransferState {
        return {
          sourceKeys: this.data.sourceKeys as Array<string | number>,
          checkedKeys: this.data.checkedKeys as Array<string | number>,
          leftQuery: this.data.leftQuery as string,
          rightQuery: this.data.rightQuery as string,
        }
      },
      /** 用 props + 内部态重算渲染视图；partial 先并入内部态（如搜索词 / 勾选） */
      rebuild(this: LhTransferInstance, partial: Record<string, unknown>) {
        if (Object.keys(partial).length > 0) this.setData(partial)
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        const view = buildTransferView(props, this.state())
        this.setData({
          classes: view.classes,
          leftPanelClasses: view.leftPanelClasses,
          rightPanelClasses: view.rightPanelClasses,
          leftTitle: view.leftTitle,
          rightTitle: view.rightTitle,
          searchPlaceholder: view.searchPlaceholder,
          emptyText: view.emptyText,
          moveRightDisabled: view.moveRightDisabled,
          moveLeftDisabled: view.moveLeftDisabled,
          leftList: view.left.list,
          rightList: view.right.list,
          leftAllChecked: view.left.allChecked,
          rightAllChecked: view.right.allChecked,
          leftCountText: view.left.countText,
          rightCountText: view.right.countText,
          listAriaRole: getTransferAriaFields().listRole,
        })
      },
      onLeftQueryInput(this: LhTransferInstance, event: { detail?: { value?: string } }) {
        this.rebuild({ leftQuery: event.detail?.value ?? '' })
      },
      onRightQueryInput(this: LhTransferInstance, event: { detail?: { value?: string } }) {
        this.rebuild({ rightQuery: event.detail?.value ?? '' })
      },
      onItemTap(this: LhTransferInstance, event: AlipayBaseEvent) {
        const side = event.currentTarget?.dataset?.side as 'left' | 'right' | undefined
        const key = event.currentTarget?.dataset?.key as string | number | undefined
        if (!side || key === undefined || key === null) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        const state = this.state()
        const next = toggleItemChecked(props, state, key)
        if (next === state.checkedKeys) return
        this.rebuild({ checkedKeys: next })
      },
      onCheckAllTap(this: LhTransferInstance, event: AlipayBaseEvent) {
        const side = event.currentTarget?.dataset?.side as 'left' | 'right' | undefined
        if (!side) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        const state = this.state()
        const next = toggleSideAll(props, state, side)
        this.rebuild({ checkedKeys: next })
      },
      onMoveTap(this: LhTransferInstance, event: AlipayBaseEvent) {
        const direction = event.currentTarget?.dataset
          ?.direction as 'left-to-right' | 'right-to-left' | undefined
        if (!direction) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTransferProps
        const state = this.state()
        const { sourceKeys, checkedKeys } = moveTransfer(props, state, direction)
        if (sourceKeys === state.sourceKeys) return
        // 受控模式下由外层回写 value；非受控模式落到内部态
        this.rebuild({ sourceKeys, checkedKeys })
        this.triggerEvent('input', { value: sourceKeys })
        this.triggerEvent('change', { value: sourceKeys, direction })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTransferOptions())
}
