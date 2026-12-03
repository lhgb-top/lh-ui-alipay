/**
 * lh-table —— 支付宝小程序原生 Table 组件
 *
 * 【契约】props 与 plus / uniapp 对齐（见 logic.ts 头注释）；事件 sortChange /
 * rowClick / filterChange。排序 / 筛选后的行与表头网格定位全部由 logic 层
 * 预计算喂 setData。
 *
 * 【平台差异登记】
 * - 外层 scroll-x 承载横向滚动；表体 scroll-y 承载纵向滚动与虚拟切片
 *   （scrollTop 从 onScroll 事件 detail 取后喂 computeVisibleRange）。
 * - 斑马纹 --even 修饰类按行索引预计算补类（见 logic.ts 登记）。
 * - 筛选面板触发器位置由 createSelectorQuery 测量后 fixed 定位。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_TABLE_DEFAULTS,
  buildTableView,
  commitTableFilter,
  isVirtualMode,
  setDraftValue,
  toggleDraftValue,
  toggleTableSort,
} from './logic'
import type { LhTableProps, LhTableState } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTableInstance extends AlipayComponentInstance {
  state(): LhTableState
  rebuild(): void
  measureBodyHeight(): void
  measureFilterTrigger(prop: string): void
}

export function createLhTableOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TABLE_DEFAULTS.data },
      columns: { type: Array, value: LH_TABLE_DEFAULTS.columns },
      height: { type: null, value: LH_TABLE_DEFAULTS.height },
      'max-height': { type: null, value: LH_TABLE_DEFAULTS.maxHeight },
      'row-height': { type: Number, value: LH_TABLE_DEFAULTS.rowHeight },
      stripe: { type: Boolean, value: LH_TABLE_DEFAULTS.stripe },
      border: { type: Boolean, value: LH_TABLE_DEFAULTS.border },
      size: { type: String, value: LH_TABLE_DEFAULTS.size },
      'row-key': { type: String, value: LH_TABLE_DEFAULTS.rowKey },
      'default-sort-prop': { type: String, value: LH_TABLE_DEFAULTS.defaultSortProp },
      'default-sort-order': { type: String, value: LH_TABLE_DEFAULTS.defaultSortOrder },
      'default-filtered-values': { type: Object, value: LH_TABLE_DEFAULTS.defaultFilteredValues },
      'filtered-values': { type: null, value: LH_TABLE_DEFAULTS.filteredValues },
    },

    data: {
      // 内部态
      sortProp: undefined as string | undefined,
      sortOrder: undefined as string | undefined,
      filtered: {} as Record<string, Array<string | number>>,
      scrollTop: 0,
      viewportHeight: 0,
      openFilterProp: null as string | null,
      draftValues: [] as Array<string | number>,
      // 筛选面板触发器测量结果（fixed 定位用）
      panelRect: null as { left: number; top: number } | null,
      // 预计算渲染视图
      classes: [] as string[],
      innerStyle: '',
      headerRows: [] as Array<Array<Record<string, unknown>>>,
      headerStyle: '',
      rows: [] as Array<Record<string, unknown>>,
      bodyStyle: '',
      isEmpty: true,
      emptyText: '',
      isVirtual: false,
      phantomStyle: '',
      windowStyle: '',
      filterPanelOpen: false,
      filterPanelTitle: '',
      filterPanelConfirmText: '',
      filterPanelResetText: '',
      filterPanelMultiple: true,
      filterOptions: [] as Array<{ key: string; text: string; checked: boolean }>,
      filterPanelStyle: '',
    },

    observers: {
      'data, columns, height, max-height, row-height, stripe, border, size, row-key, filtered-values':
        function (this: LhTableInstance) {
          this.rebuild()
        },
    },

    lifetimes: {
      attached(this: LhTableInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        // 非受控初始态落地（default-sort / default-filtered-values）
        this.setData({
          sortProp: props.defaultSortProp,
          sortOrder: props.defaultSortOrder,
          filtered: { ...props.defaultFilteredValues },
        })
        this.rebuild()
      },
      ready(this: LhTableInstance) {
        this.measureBodyHeight()
      },
    },

    methods: {
      /** 当前内部态（从 data 取，保证与 setData 一致） */
      state(this: LhTableInstance): LhTableState {
        return {
          sortProp: this.data.sortProp as string | undefined,
          sortOrder: this.data.sortOrder as LhTableState['sortOrder'],
          filtered: this.data.filtered as Record<string, Array<string | number>>,
          scrollTop: this.data.scrollTop as number,
          viewportHeight: this.data.viewportHeight as number,
          openFilterProp: this.data.openFilterProp as string | null,
          draftValues: this.data.draftValues as Array<string | number>,
        }
      },
      /** 用 props + 内部态重算渲染视图（排序后行 / 表头 / 虚拟切片 / 筛选面板） */
      rebuild(this: LhTableInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const view = buildTableView(props, this.state(), this.data.panelRect as { left: number; top: number } | null)
        this.setData({
          classes: view.classes,
          innerStyle: view.innerStyle,
          headerRows: view.header.rows,
          headerStyle: view.header.style,
          rows: view.rows,
          bodyStyle: view.bodyStyle,
          isEmpty: view.isEmpty,
          emptyText: view.emptyText,
          isVirtual: view.isVirtual,
          phantomStyle: view.phantomStyle,
          windowStyle: view.windowStyle,
          filterPanelOpen: view.filterPanel.open,
          filterPanelTitle: view.filterPanel.title,
          filterPanelConfirmText: view.filterPanel.confirmText,
          filterPanelResetText: view.filterPanel.resetText,
          filterPanelMultiple: view.filterPanel.multiple,
          filterOptions: view.filterPanel.options,
          filterPanelStyle: view.filterPanel.style,
        })
      },
      /** 虚拟滚动模式下量表体视口高度（失败时回退 height 数值，下次 scroll 补量） */
      measureBodyHeight(this: LhTableInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        if (!isVirtualMode(props)) return
        try {
          const query = this.createSelectorQuery() as {
            select: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .select('.lh-table__body')
            .boundingClientRect()
            .exec((result) => {
              const rect = result?.[0] as { height?: number } | undefined
              if (rect?.height && rect.height > 0) {
                this.setData({ viewportHeight: rect.height })
                this.rebuild()
              }
            })
        } catch {
          // 测量异常：保持当前视口高度
        }
      },
      onScroll(this: LhTableInstance, event: AlipayBaseEvent) {
        const detail = event.detail as { scrollTop?: unknown } | undefined
        const scrollTop = Number(detail?.scrollTop)
        if (!Number.isFinite(scrollTop)) return
        if (scrollTop === (this.data.scrollTop as number)) return
        this.setData({ scrollTop })
        this.rebuild()
      },
      onSortTap(this: LhTableInstance, event: AlipayBaseEvent) {
        const prop = event.currentTarget?.dataset?.prop as string | undefined
        if (!prop) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const next = toggleTableSort(props, this.state(), prop)
        if (
          next.sortProp === this.data.sortProp &&
          next.sortOrder === this.data.sortOrder
        ) {
          return
        }
        this.setData({ sortProp: next.sortProp, sortOrder: next.sortOrder })
        this.rebuild()
        this.triggerEvent('sortChange', { prop, order: next.sortOrder })
      },
      onFilterTriggerTap(this: LhTableInstance, event: AlipayBaseEvent) {
        const prop = event.currentTarget?.dataset?.prop as string | undefined
        if (!prop) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const state = this.state()
        if (state.openFilterProp === prop) {
          this.setData({ openFilterProp: null, draftValues: [] })
          this.rebuild()
          return
        }
        const filtered = (props.filteredValues ?? state.filtered)[prop] ?? []
        this.setData({ openFilterProp: prop, draftValues: [...filtered] })
        this.rebuild()
        this.measureFilterTrigger(prop)
      },
      /** 量筛选触发器 rect 后重新构建面板定位（fixed 定位用） */
      measureFilterTrigger(this: LhTableInstance, prop: string) {
        try {
          const query = this.createSelectorQuery() as {
            selectAll: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .selectAll('.lh-table__filter-trigger')
            .boundingClientRect()
            .exec((result) => {
              const rects = result?.[0] as Array<{ left: number; top: number; height: number }> | undefined
              if (!rects) return
              // 触发器按叶子列序渲染；用 prop 反查表头单元格的 filterIndex 匹配 rect
              const cell = (this.data.headerRows as Array<Array<{ prop?: string; filterIndex?: number }>>)
                .flat()
                .find((c) => c.prop === prop)
              const rect = cell?.filterIndex != null && cell.filterIndex >= 0 ? rects[cell.filterIndex] : undefined
              if (!rect) return
              this.setData({
                panelRect: { left: rect.left, top: rect.top + (rect.height || 0) },
              })
              this.rebuild()
            })
        } catch {
          // 测量失败：面板回退表头行下方绝对定位（logic 层兜底）
        }
      },
      onFilterMaskTap(this: LhTableInstance) {
        this.setData({ openFilterProp: null, draftValues: [] })
        this.rebuild()
      },
      onFilterOptionTap(this: LhTableInstance, event: AlipayBaseEvent) {
        const key = event.currentTarget?.dataset?.key as string | undefined
        if (key === undefined || key === null) return
        const option = (this.data.filterOptions as Array<{ key: string; value: string | number }>).find(
          (o) => o.key === key,
        )
        if (!option) return
        const next = (this.data.filterPanelMultiple as boolean)
          ? toggleDraftValue(this.state(), option.value)
          : setDraftValue(this.state(), option.value)
        this.setData({ draftValues: next })
        this.rebuild()
      },
      onFilterConfirm(this: LhTableInstance) {
        const prop = this.data.openFilterProp as string | null
        if (!prop) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const { filtered, payload } = commitTableFilter(props, this.state(), prop, [
          ...(this.data.draftValues as Array<string | number>),
        ])
        this.setData({ openFilterProp: null, draftValues: [], filtered })
        this.rebuild()
        this.triggerEvent('filterChange', payload)
      },
      onFilterReset(this: LhTableInstance) {
        const prop = this.data.openFilterProp as string | null
        if (!prop) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTableProps
        const { filtered, payload } = commitTableFilter(props, this.state(), prop, [])
        this.setData({ openFilterProp: null, draftValues: [], filtered })
        this.rebuild()
        this.triggerEvent('filterChange', payload)
      },
      onRowTap(this: LhTableInstance, event: AlipayBaseEvent) {
        const rowIndex = Number(event.currentTarget?.dataset?.index)
        if (!Number.isInteger(rowIndex)) return
        const rowView = (this.data.rows as Array<{ rowIndex: number; row: Record<string, unknown> }>).find(
          (r) => r.rowIndex === rowIndex,
        )
        if (!rowView) return
        // rows 已 plain 化（Date → ISO 串），事件载荷同样是纯数据
        this.triggerEvent('rowClick', { row: rowView.row, rowIndex })
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTableOptions())
}
