/**
 * lh-pagination 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Pagination props 对齐：total / pageSize /
 * current / pageSizes / showTotal / showSizeChanger / showJumper / simple /
 * disabled；事件 input（current 通路）/ change / size-change。share 的
 * getPageCount（总页数）、clampPage（页码钳制）、getPaginationRange（页码
 * 区间含省略号）、getPaginationItemAria（无障碍属性包）是真源；文案走
 * share locales 单例（lhlocale.t 的对象参数按 {key} 占位符插值）。
 *
 * 【平台差异登记】
 * - 受控 / 非受控双模式与 uniapp 一致：外层传 current 即受控同步内部值，
 *   不传则内部值驱动渲染；页码一律走 clampPage 钳制（plus 的原生 min/max
 *   属性端上不透传）。
 * - 条数切换用支付宝原生 <picker mode="selector"> 承载（uni 无 select，
 *   picker 的 change detail.value 是选项**下标**）；onSizeChange 发
 *   size-change 事件，page-size 建议由外层受控回写。
 * - 跳页输入提交时机：端 input 无原生 change，改为「编辑草稿 + 失焦 /
 *   确认（confirm）一次性提交」（同 lh-input-number 先例）；空串 / 非法
 *   数字不跳页（比 plus 的清空钳回首页更紧）。
 * - 前后翻页 / 页码按钮为 view 自绘点击（内置 button 样式难统一）；
 *   share 样式的 :disabled 伪类对 view 不生效，边界禁用仅拦截点击，
 *   不补自造类名（红线 2）。
 */
import {
  clampPage,
  getPageCount,
  getPaginationItemAria,
  getPaginationRange,
} from '@lh-ui/share/lib/core/pagination/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'

/** 分页组件的属性 */
export interface LhPaginationProps {
  /** 数据总数 */
  total: number
  /** 每页条数 */
  pageSize: number
  /** 当前页（1 起；undefined 表示非受控，由内部值驱动） */
  current: number | undefined
  /** 每页条数选项 */
  pageSizes: number[]
  /** 是否显示总条数 */
  showTotal: boolean
  /** 是否显示每页条数切换 */
  showSizeChanger: boolean
  /** 是否显示跳页输入 */
  showJumper: boolean
  /** 紧凑模式 */
  simple: boolean
  /** 是否禁用 */
  disabled: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_PAGINATION_DEFAULTS: LhPaginationProps = {
  total: 0,
  pageSize: 10,
  current: undefined,
  pageSizes: [10, 20, 30, 40],
  showTotal: false,
  showSizeChanger: false,
  showJumper: false,
  simple: false,
  disabled: false,
}

/** 总页数（share getPageCount 真源：total / pageSize 过 sanitizeNumber，最小 1） */
export function getPageCountOf(props: LhPaginationProps): number {
  return getPageCount(props.total, props.pageSize)
}

/**
 * 显示用当前页：外层传 current 时以其为准，否则用内部值；统一钳制到
 * [1, pageCount]（受控值短暂越界不影响渲染窗口）。
 */
export function resolveDisplayCurrent(props: LhPaginationProps, innerCurrent: number): number {
  return clampPage(props.current != null ? props.current : innerCurrent, getPageCountOf(props))
}

/**
 * 受控 / 非受控下的内部值同步目标：
 * 外层传 current → 钳制外部值；否则钳制内部值（总数变小后回收越界页）。
 */
export function resolveInnerCurrent(props: LhPaginationProps, innerCurrent: number): number {
  return clampPage(props.current != null ? props.current : innerCurrent, getPageCountOf(props))
}

/** 条数切换后的内部值：按新条数重算总页数并钳制回收越界页 */
export function resolveInnerCurrentForSize(
  props: LhPaginationProps,
  innerCurrent: number,
  size: number,
): number {
  return clampPage(props.current != null ? props.current : innerCurrent, getPageCount(props.total, size))
}

/** 根 class 列表（share styles 的 lh-pagination + 禁用修饰） */
export function getPaginationClasses(props: LhPaginationProps): string[] {
  return ['lh-pagination', props.disabled && 'lh-pagination--disabled'].filter(Boolean) as string[]
}

/** 总条数文案（lhlocale.t 的对象参数按 {key} 占位符插值，语言包真源） */
export function getTotalText(props: LhPaginationProps): string {
  return lhlocale.t('pagination.total', { total: props.total })
}

/** 上一页 / 下一页 / 跳页 / 条数切换文案（语言包真源） */
export function getPrevLabel(): string {
  return lhlocale.t('pagination.prev', '上一页')
}
export function getNextLabel(): string {
  return lhlocale.t('pagination.next', '下一页')
}
export function getGotoLabel(): string {
  return lhlocale.t('pagination.goto', '前往')
}
export function getPageSuffixText(): string {
  return lhlocale.t('pagination.pageSuffix', '页')
}
export function getSizeChangerLabel(): string {
  return lhlocale.t('pagination.sizeChangerLabel', '每页条数')
}
export function getSizeText(size: number): string {
  return lhlocale.t('pagination.sizeChanger', { size })
}

/**
 * 预计算页码区间视图（直接喂 setData）：
 * share getPaginationRange 的窗口收缩算法（首末常驻 + 当前页两侧吸附 +
 * 仅真正产生间隙时输出省略号）；页码按钮的 aria 属性由
 * getPaginationItemAria 产出后摊开为模板可绑定的字符串值。
 */
export function buildPaginationRange(
  props: LhPaginationProps,
  innerCurrent: number,
): Array<{
  key: string
  type: 'page' | 'ellipsis'
  page: number
  classes: string
  ariaLabel: string
  ariaCurrent: string
}> {
  const pageCount = getPageCountOf(props)
  const current = resolveDisplayCurrent(props, innerCurrent)
  const rangeItems = getPaginationRange({ current, pageCount })
  const labelTemplate = lhlocale.t('pagination.page', '第 {page} 页')
  return rangeItems.map((item, index) => {
    if (item.type === 'ellipsis') {
      return {
        key: `ellipsis-${index}`,
        type: 'ellipsis',
        page: 0,
        classes: 'lh-pagination__ellipsis',
        ariaLabel: '',
        ariaCurrent: '',
      }
    }
    const attrs = getPaginationItemAria({ page: item.page, current, labelTemplate })
    const active = item.page === current
    return {
      key: `page-${item.page}`,
      type: 'page',
      page: item.page,
      classes: ['lh-pagination__btn', active && 'lh-pagination__page--active'].filter(Boolean).join(' '),
      ariaLabel: typeof attrs['aria-label'] === 'string' ? attrs['aria-label'] : '',
      ariaCurrent: attrs['aria-current'] === 'page' ? 'page' : '',
    }
  })
}

/**
 * 目标页是否可跳（禁用 / 越界钳到同页时返回 undefined，表示无动作）。
 * 内部状态由调用方维护，此处纯判定。
 */
export function getNextPage(
  props: LhPaginationProps,
  innerCurrent: number,
  page: number,
): number | undefined {
  if (props.disabled) return undefined
  const target = clampPage(page, getPageCountOf(props))
  if (target === resolveDisplayCurrent(props, innerCurrent)) return undefined
  return target
}

/** 跳页输入的解析：空串 / 非法数字返回 undefined（不跳页、不发事件） */
export function parseJumperPage(raw: string): number | undefined {
  const text = raw.trim()
  if (text === '') return undefined
  const page = Number(text)
  return Number.isNaN(page) ? undefined : page
}

/** picker 的选中下标（当前条数不在选项里时为 -1，picker 不高亮任何项） */
export function getSizeIndex(props: LhPaginationProps): number {
  return props.pageSizes.indexOf(props.pageSize)
}
