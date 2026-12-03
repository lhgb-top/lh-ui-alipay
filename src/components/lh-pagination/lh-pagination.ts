/**
 * lh-pagination —— 支付宝小程序原生 Pagination 组件
 *
 * 【契约】props 与各端对齐：total / pageSize / current / pageSizes /
 * showTotal / showSizeChanger / showJumper / simple / disabled；事件
 * input（current 通路）/ change / size-change。页码区间（含省略号）与
 * 钳制全部走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 受控 / 非受控双模式：外层传 current 即受控同步内部值，不传则内部值驱动
 *   渲染；总数 / 条数变化时内部值自动钳制回收（uniapp 同款语义）。
 * - 条数切换用支付宝原生 <picker mode="selector">（change detail.value 是
 *   选项下标）；onSizeChange 发 size-change 事件，page-size 建议由外层
 *   受控回写（picker 展示值始终跟随 page-size prop）。
 * - 跳页输入：编辑草稿 + 失焦 / 确认一次性提交，空串 / 非法数字不跳页。
 * - 前后翻页 / 页码按钮为 view 自绘点击，:disabled 伪类对 view 不生效，
 *   边界禁用以点击拦截表达（logic 层 getNextPage 纯判定）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_PAGINATION_DEFAULTS,
  buildPaginationRange,
  getGotoLabel,
  getNextLabel,
  getNextPage,
  getPageCountOf,
  getPageSuffixText,
  getPaginationClasses,
  getPrevLabel,
  getSizeChangerLabel,
  getSizeIndex,
  getSizeText,
  getTotalText,
  parseJumperPage,
  resolveInnerCurrent,
  resolveInnerCurrentForSize,
} from './logic'
import type { LhPaginationProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhPaginationInstance extends AlipayComponentInstance {
  buildViewState(props: LhPaginationProps): Record<string, unknown>
  goPage(page: number): void
}

export function createLhPaginationOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      total: { type: Number, value: LH_PAGINATION_DEFAULTS.total },
      'page-size': { type: Number, value: LH_PAGINATION_DEFAULTS.pageSize },
      current: { type: Number, value: LH_PAGINATION_DEFAULTS.current },
      'page-sizes': { type: Array, value: LH_PAGINATION_DEFAULTS.pageSizes },
      'show-total': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showTotal },
      'show-size-changer': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showSizeChanger },
      'show-jumper': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showJumper },
      simple: { type: Boolean, value: LH_PAGINATION_DEFAULTS.simple },
      disabled: { type: Boolean, value: LH_PAGINATION_DEFAULTS.disabled },
    },

    data: {
      innerCurrent: 1,
      jumpDraft: '',
      classes: [] as string[],
      totalText: '',
      prevLabel: '',
      nextLabel: '',
      gotoLabel: '',
      pageSuffixText: '',
      sizeChangerLabel: '',
      sizeText: '',
      sizeIndex: -1,
      displayCurrent: 1,
      pageCount: 1,
      simpleText: '',
      range: [] as Array<{
        key: string
        type: string
        page: number
        classes: string
        ariaLabel: string
        ariaCurrent: string
      }>,
    },

    observers: {
      'total, page-size, current, page-sizes, show-total, show-size-changer, show-jumper, simple, disabled':
        function (this: LhPaginationInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
          // 受控 / 非受控同步：外层传 current 以外部值为准，否则钳制内部值
          // （总数 / 条数变化后回收越界页）
          const inner = resolveInnerCurrent(props, this.data.innerCurrent as number)
          if (inner !== this.data.innerCurrent) this.setData({ innerCurrent: inner })
          this.setData(this.buildViewState(props))
        },
    },

    lifetimes: {
      attached(this: LhPaginationInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        const initial = resolveInnerCurrent(props, 1)
        this.setData({ innerCurrent: initial })
        this.setData(this.buildViewState(props))
      },
    },

    methods: {
      buildViewState(this: LhPaginationInstance, props: LhPaginationProps) {
        const inner = resolveInnerCurrent(props, this.data.innerCurrent as number)
        return {
          classes: getPaginationClasses(props),
          totalText: getTotalText(props),
          prevLabel: getPrevLabel(),
          nextLabel: getNextLabel(),
          gotoLabel: getGotoLabel(),
          pageSuffixText: getPageSuffixText(),
          sizeChangerLabel: getSizeChangerLabel(),
          sizeText: getSizeText(props.pageSize),
          sizeIndex: getSizeIndex(props),
          displayCurrent: inner,
          pageCount: getPageCountOf(props),
          simpleText: `${inner} / ${getPageCountOf(props)}`,
          range: buildPaginationRange(props, this.data.innerCurrent as number),
        }
      },
      onPageTap(this: LhPaginationInstance, e: AlipayBaseEvent) {
        const page = Number(e.currentTarget?.dataset?.page)
        if (!Number.isInteger(page)) return
        this.goPage(page)
      },
      onPrevTap(this: LhPaginationInstance) {
        this.goPage((this.data.innerCurrent as number) - 1)
      },
      onNextTap(this: LhPaginationInstance) {
        this.goPage((this.data.innerCurrent as number) + 1)
      },
      goPage(this: LhPaginationInstance, page: number) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        const target = getNextPage(props, this.data.innerCurrent as number, page)
        if (target === undefined) return
        this.setData({ innerCurrent: target })
        this.triggerEvent('input', { value: target })
        this.triggerEvent('change', { current: target })
      },
      // 条数切换：picker 的 change detail.value 是选项下标（支付宝语义）
      onSizeChange(this: LhPaginationInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        if (props.disabled) return
        const index = Number(e.detail?.value)
        const size = props.pageSizes[index]
        if (!Number.isInteger(size) || size === props.pageSize) return
        this.triggerEvent('size-change', { size })
        // 条数变化后当前页可能越界：按新条数重算总页数并钳制回收
        const target = resolveInnerCurrentForSize(props, this.data.innerCurrent as number, size)
        if (target !== this.data.innerCurrent) {
          this.setData({ innerCurrent: target })
          this.triggerEvent('input', { value: target })
          this.triggerEvent('change', { current: target })
        }
      },
      // 跳页：输入中仅同步草稿不提交
      onJumpInput(this: LhPaginationInstance, e: AlipayBaseEvent) {
        const value = e.detail?.value
        this.setData({ jumpDraft: typeof value === 'string' ? value : '' })
      },
      // 提交跳页（confirm / 失焦统一入口）：空串 / 非法数字不跳页，提交后清空草稿
      onJumpConfirm(this: LhPaginationInstance) {
        const raw = this.data.jumpDraft as string
        this.setData({ jumpDraft: '' })
        const page = parseJumperPage(raw)
        if (page === undefined) return
        this.goPage(page)
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPaginationOptions())
}
