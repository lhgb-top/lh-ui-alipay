/**
 * lh-virtual-list —— 支付宝小程序原生 VirtualList 组件
 *
 * 【契约】props 与各端对齐：items / item-height / height / overscan /
 * key-field / label-field；事件 scroll / item-tap。
 *
 * 【平台差异登记】
 * - scrollTop 由 scroll-view 的 onScroll 事件 detail.scrollTop 取值喂
 *   share computeRange（端上无 DOM scroll 监听），scroll 事件同时向
 *   外层透传 detail（外层可做回到顶等联动）。
 * - 动态高度模式（estimated-item-height >0）：首屏按估算高度渲染，
 *   attached / ready 及 items 变化后用 selectAllBoundingClientRect
 *   批量测真实高度 patch 进 share patchMeasuredSize，之后滚动按测量值
 *   经 findVirtualRange 算窗口；区间内仍有未测项时滚动后补测（need
 *   驱动，测全的窗口不再发起查询）。未传该 prop 时为定高模式（默认，
 *   item-height 唯一项高来源，零破坏）。
 * - items 为数据驱动数组（label 字段渲染文案），端上无作用域插槽渲染
 *   函数（vue 端 #default 形态），项内容由数据承载（同 dropdown items
 *   口径）。
 * - 渲染数据全部为可序列化 plain 结构（数字 / 字符串，无 Date / 函数）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_VIRTUAL_LIST_DEFAULTS,
  buildDynamicViewState,
  buildMeasuredVirtualItems,
  buildVirtualViewState,
  getContainerStyleText,
  getVirtualListAriaFields,
  getVirtualListClasses,
  isDynamicHeightMode,
  patchMeasuredHeights,
} from './logic'
import type { LhVirtualListProps, LhVirtualRenderItem } from './logic'
import type { LhVirtualItem } from '@lh-ui/share/lib/core/virtual-list/types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法与动态高度内部态） */
interface LhVirtualListInstance extends AlipayComponentInstance {
  renderView(
    props: LhVirtualListProps,
    scrollTop: number,
  ): { view: Record<string, unknown>; range: Record<string, unknown>; unmeasured: number[] }
  ensureMeasuredItems(props: LhVirtualListProps): void
  measureItemHeights(): void
  /** 动态高度内部态（不进 data / 不进模板渲染）：
   *  - __virtualItems：share LhVirtualItem 项表（含估算/实测 size + offset）
   *  - __virtualSizes：已测下标记录（防重复测量的低成本哨兵）
   *  - __virtualMeasuring：异步测量并发护栏（exec 回调未回之间不再发起新查询） */
  __virtualItems: LhVirtualItem[]
  __virtualSizes: Array<number | undefined>
  __virtualMeasuring: boolean
}

export function createLhVirtualListOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_VIRTUAL_LIST_DEFAULTS.items },
      'item-height': { type: Number, value: LH_VIRTUAL_LIST_DEFAULTS.itemHeight },
      'estimated-item-height': { type: Number, value: LH_VIRTUAL_LIST_DEFAULTS.estimatedItemHeight },
      height: { type: null, value: LH_VIRTUAL_LIST_DEFAULTS.height },
      overscan: { type: Number, value: LH_VIRTUAL_LIST_DEFAULTS.overscan },
      'key-field': { type: String, value: LH_VIRTUAL_LIST_DEFAULTS.keyField },
      'label-field': { type: String, value: LH_VIRTUAL_LIST_DEFAULTS.labelField },
    },

    data: {
      rootClasses: getVirtualListClasses(),
      containerStyle: '',
      renderItems: [] as LhVirtualRenderItem[],
      phantomStyle: '',
      windowStyle: '',
      scrollTop: 0,
      // 无障碍（getVirtualListAriaFields 端侧轻量纯函数）
      ariaRole: 'list',
    },

    observers: {
      'items, item-height, height, overscan, key-field, label-field, estimated-item-height':
        function (this: LhVirtualListInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
          this.ensureMeasuredItems(props)
          this.setData(this.renderView(props, this.data.scrollTop as number))
          // items 变化带来新布局：异步补测真实高度（动态模式）
          this.measureItemHeights()
        },
    },

    lifetimes: {
      attached(this: LhVirtualListInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        this.ensureMeasuredItems(props)
        this.setData(this.renderView(props, 0))
        this.measureItemHeights()
      },
      // ready 布局已确定，补测一次兜底 attached 时节点未挂完的场景
      ready(this: LhVirtualListInstance) {
        this.measureItemHeights()
      },
    },

    methods: {
      /** 按模式（定高 / 动态）构建渲染视图 */
      renderView(this: LhVirtualListInstance, props: LhVirtualListProps, scrollTop: number) {
        const ariaRole = getVirtualListAriaFields().role
        if (isDynamicHeightMode(props) && this.__virtualItems.length > 0) {
          const state = buildDynamicViewState(props, scrollTop, this.__virtualItems)
          return {
            renderItems: state.renderItems,
            phantomStyle: state.phantomStyle,
            windowStyle: state.windowStyle,
            containerStyle: getContainerStyleText(props),
            ariaRole,
          }
        }
        const state = buildVirtualViewState(props, scrollTop)
        return {
          renderItems: state.renderItems,
          phantomStyle: state.phantomStyle,
          windowStyle: state.windowStyle,
          containerStyle: getContainerStyleText(props),
          ariaRole,
        }
      },
      /** 动态模式项表初始化 / 重建（项数变化即重建，测量记录同步重置） */
      ensureMeasuredItems(this: LhVirtualListInstance, props: LhVirtualListProps) {
        if (!isDynamicHeightMode(props)) return
        const count = props.items.length
        if (this.__virtualItems.length === count) return
        this.__virtualItems = buildMeasuredVirtualItems(count, props.estimatedItemHeight)
        this.__virtualSizes = new Array(count).fill(undefined)
      },
      /**
       * 批量测当前窗口内项的真实高度，patch 进 share patchMeasuredSize 后
       * 按测量值重算窗口（findVirtualRange）。失败 / 结果不匹配时保持
       * 当前估算渲染；已测全的窗口不发起查询（need 驱动节流）。
       */
      measureItemHeights(this: LhVirtualListInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        if (!isDynamicHeightMode(props) || this.__virtualMeasuring) return
        // 区间内无未测项则跳过（滚动时不再重复测量）
        const unmeasuredView = buildDynamicViewState(
          props,
          this.data.scrollTop as number,
          this.__virtualItems,
        )
        if (unmeasuredView.unmeasured.length === 0) return
        this.__virtualMeasuring = true
        try {
          const query = this.createSelectorQuery() as {
            selectAll: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .selectAll('.lh-virtual-list__item')
            .boundingClientRect()
            .exec((result) => {
              this.__virtualMeasuring = false
              const rects = result?.[0] as Array<{ height: number }> | undefined
              const renderItems = (this.data.renderItems ?? []) as LhVirtualRenderItem[]
              if (!rects || rects.length === 0 || rects.length !== renderItems.length) {
                // 测量失败 / 与渲染项不对应：保持当前估算渲染
                return
              }
              const measurements: Array<{ index: number; height: number }> = []
              rects.forEach((rect, i) => {
                const renderItem = renderItems[i]
                if (!renderItem || !Number.isFinite(rect.height) || rect.height <= 0) return
                measurements.push({ index: renderItem.index, height: rect.height })
              })
              if (measurements.length === 0) return
              patchMeasuredHeights(this.__virtualItems, measurements, props.estimatedItemHeight)
              for (const measurement of measurements) {
                this.__virtualSizes[measurement.index] = measurement.height
              }
              this.setData(this.renderView(props, this.data.scrollTop as number))
            })
        } catch {
          this.__virtualMeasuring = false
          // 测量异常：保持估算渲染（dynamic 通路兜底）
        }
      },
      onScroll(this: LhVirtualListInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        const detail = (e.detail ?? {}) as { scrollTop?: number }
        const scrollTop = Number.isFinite(detail.scrollTop) ? (detail.scrollTop as number) : 0
        this.setData({ scrollTop, ...this.renderView(props, scrollTop) })
        // 动态模式：窗口滑入未测项时按需补测（测全的窗口不发起查询）
        this.measureItemHeights()
        const state = isDynamicHeightMode(props) && this.__virtualItems.length > 0
          ? buildDynamicViewState(props, scrollTop, this.__virtualItems)
          : buildVirtualViewState(props, scrollTop)
        this.triggerEvent('scroll', { scrollTop, ...state.range })
      },
      onItemTap(this: LhVirtualListInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhVirtualListProps
        const index = Number(e.currentTarget?.dataset?.index)
        const item = props.items[index]
        if (!item) return
        this.triggerEvent('item-tap', { index, item })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhVirtualListOptions())
}
