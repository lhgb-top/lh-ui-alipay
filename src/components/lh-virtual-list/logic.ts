/**
 * lh-virtual-list 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 VirtualList props 对齐：items / item-height / height /
 * overscan / key-field / label-field；事件 scroll / item-tap。share 的
 * computeRange（定高虚拟区间，共享内核算法）、getVirtualListClassNames
 * （类名）、LH_VIRTUAL_ITEM_SIZE（默认估算项高）是真源。
 *
 * 【端内差异 / 平台简化登记】
 * - 定高模式为默认（item-height 唯一项高来源）：scrollTop 由 scroll-view 的
 *   onScroll 事件 detail 取值喂 share computeRange（端上无 DOM scroll 监听），
 *   viewportHeight 由 height prop（数字 px 或 'NNpx' 字符串）解析。
 * - 动态高度模式（share buildVirtualItems / patchMeasuredSize /
 *   findVirtualRange）：传 estimated-item-height（>0）开启。首屏全部项按
 *   估算高度渲染，attached / ready 及 items 变化后用
 *   createSelectorQuery().selectAllBoundingClientRect('.lh-virtual-list__item')
 *   批量测真实高度 patch 进 share patchMeasuredSize（后续偏移顺移），之后
 *   滚动按测量值经 findVirtualRange 算窗口。未设该 prop 则零变化（定高。
 * - items 为数据驱动数组（{ label, ... }），端上无 vue 的作用域插槽 /
 *   #default 渲染函数，每项以 lh-virtual-list__item + label 文本渲染；
 *   自定义项内容由外层监听 item-tap 自行承接或以 lh-virtual-list 类名
 *   覆盖样式（addGlobalClass 开启）。
 * - 定位方案：scroll-view 定高容器内放 phantom 占位（撑总高制造滚动条），
 *   window 以 translateY(offsetY) 平移，项绝对定位（top = 相对偏移）。
 *   动态高度模式下 top = 项 offset − 区间起点 offset（仍在窗口内）。
 *
 * 【setData 约束】渲染数据全部为可序列化 plain 结构（数字 / 字符串），
 * 无 Date / 函数。
 */
import {
  buildVirtualItems,
  findVirtualRange,
  getVirtualListClassNames,
  patchMeasuredSize,
} from '@lh-ui/share/lib/core/virtual-list/logic'
import type { LhVirtualItem } from '@lh-ui/share/lib/core/virtual-list/types'
import { computeRange, LH_VIRTUAL_OVERSCAN } from '@lh-ui/share/lib/core/shared/virtual'
import { styleToString } from '../../utils/props'

/** 数据项（端上形态：label 渲染文案，缺省回退空串；key 缺省回退 index） */
export interface LhVirtualListItem {
  /** 唯一标识（未传时回退该项下标） */
  key?: string | number
  /** 项文案（可经 label-field 指向其他字段） */
  label?: string
  /** 其余透传字段（item-tap 事件原样回传） */
  [key: string]: unknown
}

/** 可渲染项（预计算 top 偏移与 class，直接喂 setData） */
export interface LhVirtualRenderItem {
  key: string
  index: number
  label: string
  classes: string
  /** 相对列表顶部的绝对定位 px */
  top: number
  /** 项 aria（getVirtualListAriaFields 端侧真源展平） */
  ariaRole: string
}

/** 虚拟列表组件的属性 */
export interface LhVirtualListProps {
  /** 数据项（数据驱动形态） */
  items: LhVirtualListItem[]
  /** 单项高度 px（定高模式唯一项高来源） */
  itemHeight: number
  /**
   * 动态高度模式开关与首屏估算项高 px：>0 时开启动态高度
   * （share buildVirtualItems / patchMeasuredSize / findVirtualRange 通路，
   * 组件层测量真实高度后回写）；<=0 / 未设 = 定高模式（默认，零破坏）
   */
  estimatedItemHeight: number
  /** 视口高度（数字 px 或 'NNpx' 字符串） */
  height: string | number
  /** 过扫描行数（share LH_VIRTUAL_OVERSCAN 默认 2） */
  overscan: number
  /** key 字段名（默认 key） */
  keyField: string
  /** label 字段名（默认 label） */
  labelField: string
}

/** 默认值与 share 常量对齐（itemHeight 取 LH_VIRTUAL_ITEM_SIZE 口径） */
export const LH_VIRTUAL_LIST_DEFAULTS: LhVirtualListProps = {
  items: [] as LhVirtualListItem[],
  itemHeight: 40,
  estimatedItemHeight: 0,
  height: 300,
  overscan: LH_VIRTUAL_OVERSCAN,
  keyField: 'key',
  labelField: 'label',
}

/** 动态高度模式：estimated-item-height 传了正数即开启（默认 0 = 定高模式） */
export function isDynamicHeightMode(props: LhVirtualListProps): boolean {
  return (
    typeof props.estimatedItemHeight === 'number' &&
    Number.isFinite(props.estimatedItemHeight) &&
    props.estimatedItemHeight > 0
  )
}

/** 根 class 列表（share getVirtualListClassNames 真源） */
export function getVirtualListClasses(): string[] {
  return getVirtualListClassNames()
}

/** 视口高度解析（数字直出；'NNpx' 字符串取数；非法回退默认 300） */
export function resolveViewportHeight(props: LhVirtualListProps): number {
  const raw = props.height
  const num = typeof raw === 'number' ? raw : parseInt(String(raw), 10)
  return Number.isFinite(num) && num > 0 ? num : 300
}

/** scroll-view 容器内联样式（定高视口） */
export function getContainerStyleText(props: LhVirtualListProps): string {
  return styleToString({ height: `${resolveViewportHeight(props)}px` })
}

/** phantom 占位元素内联样式（撑起总高，制造原生滚动条） */
export function getPhantomStyleText(totalHeight: number): string {
  return styleToString({ height: `${totalHeight}px` })
}

/** 窗口元素内联样式（translateY 平移到区间起点） */
export function getWindowStyleText(offsetY: number): string {
  return styleToString({ transform: `translateY(-${offsetY}px)` })
}

/**
 * 定高虚拟区间（share 共享内核 computeRange 真源）。
 *
 * 直接转发 share 算法（与 share virtual-list core 的 computeVirtualRange
 * 兼容别名同源），端上不做二次实现（红线 1）。
 */
export function buildVirtualRange(
  scrollTop: number,
  props: LhVirtualListProps,
): { start: number; end: number; offsetY: number; totalHeight: number } {
  return computeRange(scrollTop, resolveViewportHeight(props), props.itemHeight, props.items.length, props.overscan)
}

/**
 * 预计算区间内渲染项（直接喂 setData）：
 * 每项含下标 / label / class / 绝对定位 top（index * itemHeight + offsetY），
 * 模板零计算渲染。
 */
export function buildRenderItems(
  props: LhVirtualListProps,
  range: { start: number; end: number },
): LhVirtualRenderItem[] {
  const labelField = props.labelField
  const keyField = props.keyField
  // 与 computeRange 同口径守卫：非有限 / 非正 itemHeight 会让 top 落 NaN，
  // 绝对定位失效（白屏）
  const itemHeight = Number.isFinite(props.itemHeight) && props.itemHeight > 0 ? props.itemHeight : 40
  const itemRole = getVirtualListAriaFields().itemRole
  return props.items.slice(range.start, range.end).map((raw, i) => {
    const index = range.start + i
    const record = (raw ?? {}) as Record<string, unknown>
    const label = typeof record[labelField] === 'string' ? (record[labelField] as string) : String(record[labelField] ?? '')
    const rawKey = record[keyField]
    return {
      key: rawKey !== undefined && rawKey !== null ? String(rawKey) : String(index),
      index,
      label,
      classes: 'lh-virtual-list__item',
      top: index * itemHeight,
      ariaRole: itemRole,
    }
  })
}

/**
 * 虚拟列表的 aria 属性包（share core 无 virtual-list 专属 aria，端侧轻量
 * 纯函数）：容器 role=list、渲染项 role=listitem。
 *
 * 【登记】虚拟列表只渲染窗口内项，role=listitem 随窗口项渲染 / 卸载，
 * 读屏软件逐项播报窗口内容；窗口外项本就不在无障碍树内（同 DOM 虚拟
 * 列表的通用口径）。
 */
export interface LhVirtualListAria {
  /** 容器 aria-role */
  role: string
  /** 渲染项 aria-role */
  itemRole: string
}

export function getVirtualListAriaFields(): LhVirtualListAria {
  return { role: 'list', itemRole: 'listitem' }
}

/** 构建完整渲染视图（区间 + 渲染项 + 占位 / 窗口样式） */
export function buildVirtualViewState(
  props: LhVirtualListProps,
  scrollTop: number,
): {
  range: { start: number; end: number; offsetY: number; totalHeight: number }
  renderItems: LhVirtualRenderItem[]
  phantomStyle: string
  windowStyle: string
} {
  const range = buildVirtualRange(scrollTop, props)
  return {
    range,
    renderItems: buildRenderItems(props, range),
    phantomStyle: getPhantomStyleText(range.totalHeight),
    windowStyle: getWindowStyleText(range.offsetY),
  }
}

/* ------------------------------------------------------------------ *
 * 动态高度模式（estimated-item-height 开启，share 内核三函数的端侧包装）
 * ------------------------------------------------------------------ */

/**
 * 动态高度项表（share buildVirtualItems 真源）：
 * 全部项先按 estimatedItemHeight 估算，未测量的下标（sizes 数组对应位
 * undefined / 非正）由 share 内核回退默认值；返回项表供后续测量回写。
 */
export function buildMeasuredVirtualItems(
  count: number,
  estimatedItemHeight: number,
): LhVirtualItem[] {
  return buildVirtualItems(count, [], estimatedItemHeight).items
}

/**
 * 批量回写实测项高（share patchMeasuredSize 真源，就地顺移后续偏移）。
 * 越界 / 非有限高度被跳过（share 内核同样有守卫，此处过滤脏测量）。
 */
export function patchMeasuredHeights(
  virtualItems: LhVirtualItem[],
  measurements: Array<{ index: number; height: number }>,
  estimatedItemHeight: number,
): void {
  for (const measurement of measurements) {
    if (!Number.isInteger(measurement.index) || measurement.index < 0) continue
    if (measurement.index >= virtualItems.length) continue
    if (!Number.isFinite(measurement.height) || measurement.height <= 0) continue
    patchMeasuredSize(virtualItems, measurement.index, measurement.height, estimatedItemHeight)
  }
}

/**
 * 区间内仍未测量的下标（组件层据此决定是否需要补测，避免无谓的
 * SelectorQuery 发起——已测全的窗口滚动时不再测量）。
 */
export function findUnmeasuredIndices(
  virtualItems: LhVirtualItem[],
  estimatedItemHeight: number,
  range: { start: number; end: number },
): number[] {
  const indices: number[] = []
  for (let i = range.start; i < range.end && i < virtualItems.length; i++) {
    if (virtualItems[i].size !== estimatedItemHeight) continue
    // size 等于估算值视为未测量（真实测量恰好等于估算值属无损误判）
    indices.push(i)
  }
  return indices
}

/** 动态高度模式的渲染项（top = 项 offset − 区间起点 offset，相对窗口定位） */
function buildDynamicRenderItems(
  props: LhVirtualListProps,
  virtualItems: LhVirtualItem[],
  range: { start: number; end: number; offsetY: number },
): LhVirtualRenderItem[] {
  const labelField = props.labelField
  const keyField = props.keyField
  const itemRole = getVirtualListAriaFields().itemRole
  return props.items.slice(range.start, range.end).map((raw, i) => {
    const index = range.start + i
    const record = (raw ?? {}) as Record<string, unknown>
    const label = typeof record[labelField] === 'string' ? (record[labelField] as string) : String(record[labelField] ?? '')
    const rawKey = record[keyField]
    const measured = virtualItems[index]
    return {
      key: rawKey !== undefined && rawKey !== null ? String(rawKey) : String(index),
      index,
      label,
      classes: 'lh-virtual-list__item',
      // 缺项（脏数据）守卫：偏移退 0，避免 NaN 定位白屏
      top: measured ? measured.offset - range.offsetY : 0,
      ariaRole: itemRole,
    }
  })
}

/**
 * 动态高度完整渲染视图（share findVirtualRange 真源算窗口）：
 * 首屏及未测部分按 estimatedItemHeight 估算渲染；组件层测量回写后
 * 再调本函数即按测量值重算窗口（totalHeight / 区间 / 定位同步更新）。
 */
export function buildDynamicViewState(
  props: LhVirtualListProps,
  scrollTop: number,
  virtualItems: LhVirtualItem[],
): {
  range: { start: number; end: number; offsetY: number; totalHeight: number }
  renderItems: LhVirtualRenderItem[]
  unmeasured: number[]
  phantomStyle: string
  windowStyle: string
} {
  const range = findVirtualRange(
    virtualItems,
    scrollTop,
    resolveViewportHeight(props),
    props.overscan,
  )
  return {
    range,
    renderItems: buildDynamicRenderItems(props, virtualItems, range),
    unmeasured: findUnmeasuredIndices(virtualItems, props.estimatedItemHeight, range),
    phantomStyle: getPhantomStyleText(range.totalHeight),
    windowStyle: getWindowStyleText(range.offsetY),
  }
}
