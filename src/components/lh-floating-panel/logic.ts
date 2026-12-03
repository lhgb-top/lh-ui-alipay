/**
 * lh-floating-panel 组件逻辑胶水（引 share core/floating-panel 纯函数）
 *
 * 锚点几何真源全部在 share core/floating-panel（core 单测唯一一份在
 * share 仓）：百分比锚点换算 px（anchorToPx）、锚点归一升序去重
 * （normalizeAnchors）、高度 → 最近锚点吸附（nearestAnchorIndex /
 * resolveSnapIndex）、拖拽高度钳制（clampPanelHeight / computeDragHeight）、
 * 档位取高（anchorHeightAt）；本层只做端侧视图状态映射：根类名（BEM 与
 * share styles/floating-panel 逐一对齐，含 dragging / safe-area 修饰）、
 * 面板高度内联样式值、aria 可达名称（share getFloatingPanelAria 真源）。
 *
 * 【视口高度】百分比锚点换算依赖视口高度，端侧由
 * `my.getSystemInfoSync().windowHeight` 提供（非小程序运行时回退
 * LH_FLOATING_PANEL_FALLBACK_VIEWPORT，逻辑层消费方一致）。
 */
import {
  anchorHeightAt,
  getFloatingPanelAria,
  getFloatingPanelClassNames,
  normalizeAnchors,
  resolveFloatingPanelProps,
} from '@lh-ui/share/lib/core/floating-panel/logic'
import type { LhFloatingPanelAnchor } from '@lh-ui/share/lib/core/floating-panel/types'
import type { LhFloatingPanelProps } from './types'
import { LH_FLOATING_PANEL_DEFAULTS } from './types'

export type { LhFloatingPanelProps, LhFloatingPanelDragState } from './types'

/**
 * 非小程序运行时的视口高度回退（vitest / node 环境无 my 全局）。
 * 取 667（常见竖屏手机视口），仅影响百分比锚点的换算基准，不影响
 * 纯函数语义。
 */
export const LH_FLOATING_PANEL_FALLBACK_VIEWPORT = 667

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhFloatingPanelViewState {
  [key: string]: unknown
  /** 根类名（lh-floating-panel + 禁用 / 可拖内容 / 安全区 / 拖拽中修饰） */
  classes: string[]
  /** 面板高度 px（根节点内联 style 绑定） */
  panelHeight: number
  /** 无障碍角色（恒 region） */
  ariaRole: string
  /** 无障碍可达名称（share getFloatingPanelAria：第 i / N 档兜底语义） */
  ariaLabel: string
  /** 锚点档位总数（aria 语义与 demo 调试用） */
  anchorCount: number
}

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my:
  | { getSystemInfoSync(): { windowHeight?: unknown } }
  | undefined

/** 视口高度（my.getSystemInfoSync().windowHeight；取不到回退 667） */
export function getViewportHeight(): number {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    const h = Number(api?.getSystemInfoSync?.().windowHeight)
    return Number.isFinite(h) && h > 0 ? h : LH_FLOATING_PANEL_FALLBACK_VIEWPORT
  } catch {
    return LH_FLOATING_PANEL_FALLBACK_VIEWPORT
  }
}

/**
 * 像素锚点（拖拽换算基准）：share normalizeAnchors 真源归一
 * （百分比换算 + 升序 + 去重，空列表回退默认 [60, viewport * 0.4]）。
 */
export function resolveFloatingPanelPxAnchors(
  props: LhFloatingPanelProps,
  viewportHeight: number,
): number[] {
  const anchors = props.anchors ?? LH_FLOATING_PANEL_DEFAULTS.anchors
  return normalizeAnchors(anchors as LhFloatingPanelAnchor[], viewportHeight).px
}

/**
 * 根类名：share getFloatingPanelClassNames（基类 + 禁用）+ 端侧修饰
 * （--content-draggable / --safe-area / --dragging，均为 share styles
 * 已登记的 BEM 修饰，端上不自造 class）。
 */
export function buildFloatingPanelClasses(opts: {
  disabled: boolean
  contentDraggable: boolean
  safeAreaInsetBottom: boolean
  dragging: boolean
}): string[] {
  const classes = getFloatingPanelClassNames({ disabled: opts.disabled })
  if (opts.contentDraggable) classes.push('lh-floating-panel--content-draggable')
  if (opts.safeAreaInsetBottom) classes.push('lh-floating-panel--safe-area')
  if (opts.dragging) classes.push('lh-floating-panel--dragging')
  return classes
}

/**
 * 构建根视图状态：类名 / 面板高度 / aria（pxAnchors 由组件方法层缓存，
 * 拖拽换算专用，不进 axml 绑定）。
 *
 * 受控优先：面板高度由 modelValue 所在档位决定（anchorHeightAt 自带
 * 下标钳制）；dragging 为拖拽中的临时态标记（跟手高度由组件方法层
 * setData 临时覆盖本值，松手吸附后回到受控口径）。
 */
export function createLhFloatingPanelViewState(
  props: LhFloatingPanelProps,
  pxAnchors: number[],
  dragging = false,
): LhFloatingPanelViewState {
  const resolved = resolveFloatingPanelProps({
    contentDraggable: props.contentDraggable,
    safeAreaInsetBottom: props.safeAreaInsetBottom,
    disabled: props.disabled,
  })
  const index = props.modelValue ?? LH_FLOATING_PANEL_DEFAULTS.modelValue
  const height = anchorHeightAt(index, pxAnchors)
  return {
    classes: buildFloatingPanelClasses({
      disabled: resolved.disabled,
      contentDraggable: resolved.contentDraggable,
      safeAreaInsetBottom: resolved.safeAreaInsetBottom,
      dragging,
    }),
    panelHeight: height,
    ariaRole: 'region',
    ariaLabel: getFloatingPanelAria(undefined, index, pxAnchors.length),
    anchorCount: pxAnchors.length,
  }
}
