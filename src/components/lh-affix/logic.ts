/**
 * lh-affix 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Affix props 对齐：offset-top / offset-bottom / disabled；
 * 事件 fixedChange（固定态变化时抛出）。share 的 isAffixFixed /
 * getAffixFixedStyle / getAffixClassNames 是真源。
 *
 * 【平台差异登记】
 * - **双路径设计**：
 *   1. **CSS sticky 路径（默认/降级优先）**：只设 offset-top（offset-bottom
 *      <= 0）时零 JS 测量，内联 `position: sticky; top: Npx` 直接映射。
 *      ACSS 支持 position: sticky（支付宝基线），但在 scroll-view 内的
 *      表现以支付宝开发者工具实测为准（lh-table 的 sticky 固定列同款风险
 *      登记；sticky 要求吸顶元素位于滚动容器的直接内容链上）。
 *   2. **JS 精确路径**：设了 offset-bottom（底部吸顶语义）时必须用视口高度
 *      算阈值走 share isAffixFixed。滚动输入是 `scroll-top` prop——由使用方
 *      把所在 scroll-view 的 onScroll detail.scrollTop 双向绑定进来
 *      （页面级用法同理：页面 onPageScroll 回写）。**组件无法自行监听
 *      祖先滚动容器的滚动事件**，未绑定 scroll-top 时精确路径不生效，
 *      已在使用文档登记为限制。
 * - 测量：ready 期 `this.createSelectorQuery().select('.lh-affix')
 *   .boundingClientRect()` 量一次占位元素 rect（视口相对）作基准，
 *   后续滚动由基准 + scrollTop 差值纯函数推导（deriveAffixRect），避免每
 *   滚动帧发起异步测量。视口高度取 `my.getSystemInfoSync().windowHeight`
 *   （fixed 定位相对页面视口，scroll-view 内嵌 fixed 同理）。
 * - fixed 脱流后占位撑高用内联 style（share styles 只有 .lh-affix /
 *   .lh-affix--fixed 两个 BEM，无占位类——按 AGENTS 五「AXML 类名纪律」
 *   不自造 class）。
 * - 红线：本文件零 DOM 引用（测量由组件层 createSelectorQuery 产出纯数据
 *   后喂入），颜色不出现（类名走 share，定位偏移是数值）。
 */
import { getAffixClassNames, getAffixFixedStyle, isAffixFixed } from '@lh-ui/share/lib/core/affix/logic'
import { styleToString } from '../../utils/props'

/** lh-affix 组件的属性 */
export interface LhAffixProps {
  /** 距视口顶部偏移 px（吸顶阈值；offset-bottom 未设时同时是 sticky 的 top 值） */
  offsetTop: number
  /** 距视口底部偏移 px（> 0 启用 JS 精确路径：底边越过 视口高 - offsetBottom 时固定） */
  offsetBottom: number
  /** 禁用吸顶（内容回到文档流原位） */
  disabled: boolean
  /** 所在滚动容器的当前 scrollTop（精确路径的滚动联动输入，由使用方绑定） */
  scrollTop: number
}

/** 默认值与各端 withDefaults 对齐 */
export const LH_AFFIX_DEFAULTS: LhAffixProps = {
  offsetTop: 0,
  offsetBottom: 0,
  disabled: false,
  scrollTop: 0,
}

/** 占位元素的测量基准（组件层 createSelectorQuery 量一次，纯数据，setData 安全） */
export interface LhAffixMeasurement {
  /** 相对页面视口的 top（测量时刻） */
  top: number
  /** 元素高度（fixed 脱流后占位撑高） */
  height: number
  /** 测量时刻的 scrollTop（后续滚动按差值减算） */
  scrollTop: number
}

/** 模式判定：offset-bottom <= 0 走 CSS sticky（无测量）；> 0 走 JS 精确路径 */
export function isAffixStickyMode(props: LhAffixProps): boolean {
  return props.offsetBottom <= 0
}

/** 根类名（share getAffixClassNames 真源） */
export function getAffixClasses(fixed: boolean): string[] {
  return getAffixClassNames({ fixed })
}

/**
 * 由测量基准 + 当前 scrollTop 推导占位元素当前 rect（视口相对）。
 * 无基准（未测量）时回退 {0,0}——配合 shouldAffixBeFixed 的 disabled 语义，
 * 未测量不会误判固定（精确路径在 ready 测量回调里才驱动首次判定）。
 */
export function deriveAffixRect(
  measurement: LhAffixMeasurement | null,
  scrollTop: number,
): { top: number; bottom: number } {
  if (!measurement) return { top: 0, bottom: 0 }
  const top = measurement.top - (scrollTop - measurement.scrollTop)
  return { top, bottom: top + measurement.height }
}

/** 固定态判定（share isAffixFixed 真源；disabled 恒不固定，精确路径专用） */
export function shouldAffixBeFixed(
  props: LhAffixProps,
  rect: { top: number; bottom: number },
  viewportHeight: number,
): boolean {
  if (props.disabled) return false
  return isAffixFixed(rect, props.offsetTop, props.offsetBottom, viewportHeight)
}

/**
 * 内容元素内联 style：
 * - sticky 路径：`position: sticky; top: Npx`（纯 CSS，无 JS 测量，性能最好）
 * - 精确路径：固定后用 share getAffixFixedStyle 的 fixed 定位串
 * - disabled：空串（内容回到文档流原位，样式由 share 的 .lh-affix 承载）
 */
export function getAffixContentStyle(props: LhAffixProps, fixed: boolean): string {
  if (props.disabled) return ''
  if (isAffixStickyMode(props)) {
    return styleToString({ position: 'sticky', top: `${props.offsetTop}px` })
  }
  if (!fixed) return ''
  return styleToString(getAffixFixedStyle(props.offsetTop, props.offsetBottom))
}

/** fixed 脱流后的占位高度（share 无对应 BEM，内联 style 实现，禁造 class） */
export function getAffixPlaceholderStyle(height: number): string {
  return styleToString({ height: `${height}px` })
}
