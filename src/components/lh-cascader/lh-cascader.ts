/**
 * lh-cascader —— 支付宝小程序原生 Cascader 组件
 *
 * 【契约】props 与 plus / uniapp 对齐（见 logic.ts 头注释）；事件 input /
 * change。面板列 / 搜索结果 / 标签 / 回显全部由 logic 层预计算喂 setData。
 *
 * 【平台差异登记】
 * - 弹层为「层外拦截层 + 面板 absolute 定位」的 CSS 预设（无 DOM 测量，
 *   与 dropdown / popover 同款登记）。
 * - cascading 悬停展开端上无 hover 语义，统一走点击。
 * - 多列 / 搜索结果走 scroll-view 纵向滚动。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_CASCADER_DEFAULTS,
  buildCascaderPanels,
  buildCascaderTags,
  buildSearchResults,
  clearCascaderSelection,
  getCascaderClasses,
  getCascaderPanelStyle,
  getCascaderTriggerAriaFields,
  getDisplayValue,
  getFilterPlaceholder,
  getNoMatchText,
  getPlaceholderStyle,
  handlePanelItemClick,
  isFiltering,
  resolvePlaceholder,
  selectCascaderNode,
  showClearButton,
  syncMultiSelected,
} from './logic'
import type { LhCascaderProps, LhCascaderState } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhCascaderInstance extends AlipayComponentInstance {
  state(): LhCascaderState
  rebuild(partial: Record<string, unknown>): void
}

export function createLhCascaderOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: Array, value: LH_CASCADER_DEFAULTS.value },
      options: { type: Array, value: LH_CASCADER_DEFAULTS.options },
      size: { type: String, value: LH_CASCADER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_CASCADER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_CASCADER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_CASCADER_DEFAULTS.placeholder },
      readonly: { type: Boolean, value: LH_CASCADER_DEFAULTS.readonly },
      'show-all-levels': { type: Boolean, value: LH_CASCADER_DEFAULTS.showAllLevels },
      'check-strictly': { type: Boolean, value: LH_CASCADER_DEFAULTS.checkStrictly },
      'emit-path': { type: Boolean, value: LH_CASCADER_DEFAULTS.emitPath },
      multiple: { type: Boolean, value: LH_CASCADER_DEFAULTS.multiple },
      cascading: { type: Boolean, value: LH_CASCADER_DEFAULTS.cascading },
      separator: { type: String, value: LH_CASCADER_DEFAULTS.separator },
      'collapse-tags': { type: Boolean, value: LH_CASCADER_DEFAULTS.collapseTags },
      filterable: { type: Boolean, value: LH_CASCADER_DEFAULTS.filterable },
      'item-config': { type: Object, value: LH_CASCADER_DEFAULTS.itemConfig },
    },

    data: {
      // 内部态
      visible: false,
      expandedValues: [[]] as Array<Array<string | number>>,
      multiSelected: [] as Array<Array<string | number>>,
      filterText: '',
      // 预计算渲染视图
      classes: [] as string[],
      displayValue: '',
      isPlaceholder: true,
      placeholderStyle: '',
      placeholderText: '',
      showTags: false,
      tags: [] as string[],
      showTagMore: false,
      moreCount: 0,
      showClear: false,
      panelStyle: '',
      panels: [] as Array<{ items: Array<Record<string, unknown>> }>,
      searchResults: [] as Array<{ key: string; label: string; active: boolean; classes: string }>,
      filtering: false,
      noMatchText: '',
      filterPlaceholder: '',
      // 无障碍（getCascaderTriggerAriaFields 真源）
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      ariaDisabled: false,
    },

    observers: {
      'value, options, size, disabled, clearable, placeholder, readonly, show-all-levels, check-strictly, emit-path, multiple, separator, collapse-tags, filterable, item-config':
        function (this: LhCascaderInstance) {
          // 多选时受控值变化同步内部态（受控清空也要落到内部态，否则标签残留）
          const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
          if (props.multiple) {
            this.setData({ multiSelected: syncMultiSelected(props) })
          }
          this.rebuild({})
        },
    },

    lifetimes: {
      attached(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        this.setData({ multiSelected: syncMultiSelected(props) })
        this.rebuild({})
      },
    },

    methods: {
      /** 当前内部态（从 data 取，保证与 setData 一致） */
      state(this: LhCascaderInstance): LhCascaderState {
        return {
          expandedValues: this.data.expandedValues as Array<Array<string | number>>,
          multiSelected: this.data.multiSelected as Array<Array<string | number>>,
          filterText: this.data.filterText as string,
        }
      },
      /** 用 props + 内部态重算渲染视图；partial 先并入内部态 */
      rebuild(this: LhCascaderInstance, partial: Record<string, unknown>) {
        if (Object.keys(partial).length > 0) this.setData(partial)
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const state = this.state()
        const visible = !!this.data.visible
        const displayValue = getDisplayValue(props, state)
        const tags = buildCascaderTags(props, state)
        const triggerAria = getCascaderTriggerAriaFields(props, visible)
        this.setData({
          classes: getCascaderClasses(props, visible),
          displayValue,
          isPlaceholder: !displayValue,
          placeholderStyle: getPlaceholderStyle(!displayValue),
          placeholderText: resolvePlaceholder(props),
          showTags: tags.show,
          tags: tags.tags,
          showTagMore: tags.showMore,
          moreCount: tags.moreCount,
          showClear: showClearButton(props, state) && !isFiltering(props, state),
          panelStyle: getCascaderPanelStyle(props),
          panels: buildCascaderPanels(props, state),
          searchResults: buildSearchResults(props, state),
          filtering: isFiltering(props, state),
          noMatchText: getNoMatchText(props),
          filterPlaceholder: getFilterPlaceholder(props),
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
        })
      },
      onTriggerTap(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        if (props.disabled || props.readonly) return
        const visible = !this.data.visible
        this.setData({ visible })
        if (!visible) this.setData({ filterText: '' })
        this.rebuild({})
      },
      onMaskTap(this: LhCascaderInstance) {
        this.setData({ visible: false, filterText: '' })
        this.rebuild({})
      },
      onItemClick(this: LhCascaderInstance, event: AlipayBaseEvent) {
        const dataset = event.currentTarget?.dataset ?? {}
        const panelIndex = Number(dataset.panel)
        const key = dataset.key as string | undefined
        if (!Number.isInteger(panelIndex) || !key) return
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const state = this.state()
        const item = (this.data.panels as Array<{ items: Array<Record<string, unknown>> }>)[
          panelIndex
        ]?.items.find((i) => i.key === key) as
          | {
              value: string | number
              disabled: boolean
              expanded: boolean
              hasChildren: boolean
              ariaRole: string
              ariaExpanded: boolean
              ariaSelected: boolean
              ariaDisabled: boolean
            }
          | undefined
        if (!item) return
        const { expandedValues, selection } = handlePanelItemClick(props, state, panelIndex, {
          key,
          value: item.value,
          label: '',
          disabled: item.disabled,
          expanded: item.expanded,
          hasChildren: item.hasChildren,
          active: false,
          classes: '',
          ariaRole: item.ariaRole,
          ariaExpanded: item.ariaExpanded,
          ariaSelected: item.ariaSelected,
          ariaDisabled: item.ariaDisabled,
        })
        if (expandedValues !== state.expandedValues) {
          this.rebuild({ expandedValues })
          return
        }
        if (!selection) return
        const partial: Record<string, unknown> = {
          multiSelected: selection.multiSelected,
        }
        if (selection.close) {
          partial.visible = false
          partial.filterText = ''
        }
        this.rebuild(partial)
        this.triggerEvent('input', { value: selection.value })
        this.triggerEvent('change', { value: selection.value, path: selection.path })
      },
      onSearchResultTap(this: LhCascaderInstance, event: AlipayBaseEvent) {
        const key = event.currentTarget?.dataset?.key as string | undefined
        if (!key) return
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        const state = this.state()
        const result = (this.data.searchResults as Array<{
          key: string
          path: Array<string | number>
        }>).find((r) => r.key === key)
        if (!result) return
        const selection = selectCascaderNode(props, state, result.path)
        const partial: Record<string, unknown> = { multiSelected: selection.multiSelected }
        if (selection.close) {
          partial.visible = false
          partial.filterText = ''
        }
        this.rebuild(partial)
        this.triggerEvent('input', { value: selection.value })
        this.triggerEvent('change', { value: selection.value, path: selection.path })
      },
      onFilterInput(this: LhCascaderInstance, event: { detail?: { value?: string } }) {
        this.rebuild({ filterText: event.detail?.value ?? '' })
      },
      onClear(this: LhCascaderInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCascaderProps
        if (props.disabled || props.readonly) return
        const cleared = clearCascaderSelection(this.state())
        this.rebuild({ ...cleared, visible: false, filterText: '' })
        this.triggerEvent('input', { value: [] })
        this.triggerEvent('change', { value: [], path: null })
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCascaderOptions())
}
