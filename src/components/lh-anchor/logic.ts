/**
 * lh-anchor 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Anchor props 对齐：items / direction / scroll-top /
 * active-id / container / duration；事件 select（detail: { id, index,
 * scrollTop }）。share 的 flattenAnchorItems / collectAnchorIds /
 * resolveActiveAnchor / getAnchorClassNames / getAnchorLinkClassNames
 * 是真源。
 *
 * 【平台差异登记】
 * - share 是纯数字契约（resolveActiveAnchor(ids, offsets[], currentTop)），
 *   端上的 DOM 测量集中在组件层一次完成：ready / items 变化时用
 *   `my.createSelectorQuery()`（**页面作用域**——锚点目标是页面级节点，
 *   组件实例上的 this.createSelectorQuery 只能选组件内部节点）按
 *   `#<id>` 批量量各锚点 rect，连同容器 rect 一起转成纯数据偏移：
 *   `offset_i = rect_i.top - containerRect.top + scrollTop`（容器内容相对
 *   偏移，与滚动位置无关，测一次即可）；容器为空（页面级滚动）时
 *   containerRect 按 { top: 0 } 处理。测量失败 / 目标缺失的锚点偏记录
 *   Infinity（永不命中比较），resolveActiveAnchor 的 ids[0] 兜底语义不变。
 * - currentTop 取使用方回写的 `scroll-top` prop（scroll-view 的 onScroll
 *   detail.scrollTop，或页面 onPageScroll 回写）——组件无法自行监听
 *   祖先滚动，未绑定时不联动（登记为限制）。
 * - 点击跳转：**页面级**（container 为空）组件直接 my.pageScrollTo
 *   （`selector: '#<id>'`，支付宝 pageScrollTo 对 selector 的支持度以
 *   开发者工具实测为准——R3 风险，失败时事件载荷里仍带目标 scrollTop，
 *   使用方可兜底自行滚动）；**scroll-view 内**组件无法 setData 祖先的
 *   scroll-top，点击只发 select 事件（detail.scrollTop = 目标偏移），
 *   由使用方绑回 scroll-view 的 scroll-top（配合 scroll-with-animation
 *   平滑滚动）。
 * - active-id 非空时受控（覆盖内部联动结果）。
 */
import {
  collectAnchorIds,
  flattenAnchorItems,
  getAnchorClassNames,
  getAnchorLinkClassNames,
  resolveActiveAnchor,
} from '@lh-ui/share/lib/core/anchor/logic'
import type { LhAnchorItem } from '@lh-ui/share/lib/core/anchor/types'

/** lh-anchor 组件的属性 */
export interface LhAnchorProps {
  /** 锚点配置（children 表示层级，渲染时扁平化 + level 缩进） */
  items: LhAnchorItem[]
  /** 排列方向 vertical / horizontal（share BEM 修饰 lh-anchor--<direction>） */
  direction: string
  /** 当前滚动容器的 scrollTop（使用方 onScroll / onPageScroll 回写，联动输入） */
  scrollTop: number
  /** 受控激活锚点 id（非空时覆盖内部联动结果） */
  activeId: string
  /** 滚动容器选择器（如 '#scroller'）；为空表示页面级滚动 */
  container: string
  /** 跳转动画时长 ms（page 模式喂 my.pageScrollTo.duration） */
  duration: number
}

/** 默认值与各端 withDefaults 对齐 */
export const LH_ANCHOR_DEFAULTS: LhAnchorProps = {
  items: [],
  direction: 'vertical',
  scrollTop: 0,
  activeId: '',
  container: '',
  duration: 300,
}

/** 锚点链接视图（flatten 后预计算类名，模板零计算） */
export interface LhAnchorLinkView {
  id: string
  title: string
  /** 层级（0 起驱动 lh-anchor__link--level-<n> 缩进类） */
  level: number
  classes: string
}

/** 根类名（share getAnchorClassNames 真源） */
export function getAnchorClasses(props: LhAnchorProps): string[] {
  return getAnchorClassNames({ direction: props.direction })
}

/** 扁平锚点 + 预计算链接类名（share flattenAnchorItems / getAnchorLinkClassNames 真源） */
export function buildAnchorLinks(items: LhAnchorItem[], activeId: string): LhAnchorLinkView[] {
  return flattenAnchorItems(items).map((item) => ({
    id: item.id,
    title: item.title,
    level: item.level,
    classes: getAnchorLinkClassNames({ active: item.id === activeId, level: item.level }).join(' '),
  }))
}

/**
 * 测量结果 → 各锚点相对容器内容顶的偏移（纯计算，喂 share resolveActiveAnchor）。
 * - rects / containerRect 为 createSelectorQuery 的纯数据结果（视口相对）；
 * - containerRect 为 null 表示页面级滚动（视口即容器，top 按 0 处理）；
 * - 目标缺失（null）记 Infinity：永不命中比较（<= currentTop 恒 false），
 *   保留与 ids 的同序对齐，share 的 ids[0] 兜底语义不受影响。
 */
export function computeAnchorOffsets(
  ids: string[],
  rects: Array<{ top: number } | null>,
  containerRect: { top: number } | null,
  scrollTop: number,
): number[] {
  const containerTop = containerRect ? containerRect.top : 0
  return rects.map((rect) =>
    rect == null ? Number.POSITIVE_INFINITY : rect.top - containerTop + scrollTop,
  )
}

/** 激活锚点（受控优先；否则 share resolveActiveAnchor 真源） */
export function resolveAnchorActive(props: LhAnchorProps, offsets: number[]): string {
  if (props.activeId) return props.activeId
  return resolveActiveAnchor(collectAnchorIds(props.items), offsets, props.scrollTop)
}

/** 点击跳转的目标 scrollTop（容器内容相对偏移；未测量 / 缺失回退 0） */
export function getAnchorTargetScrollTop(ids: string[], offsets: number[], id: string): number {
  const index = ids.indexOf(id)
  return index >= 0 && Number.isFinite(offsets[index]) ? offsets[index] : 0
}
