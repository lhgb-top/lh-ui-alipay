/**
 * lh-floating-panel 组件类型（消费 share core/floating-panel 契约）
 *
 * 平台差异（登记）：
 * - **锚点默认值形态**：share 的 LH_FLOATING_PANEL_DEFAULTS.anchors 为
 *   `[60, '40%']`（内容默认值）；本端 properties 的 anchors 默认为 `[]`
 *   （小程序 Array 型 property 不宜给非空前馈值，且使用方通常是动态
 *   传入），空列表经 share `normalizeAnchors` 回退到同一份默认锚点
 *   （端层 LH_FLOATING_PANEL_DEFAULTS.anchors 固定 `[]` 表达「未设置」，
 *   registry 默认值扫描按端层表对齐）。
 * - **事件命名**：`update:modelValue` 带冒号 + 驼峰，AXML 无法以
 *   `on` + 驼峰形绑定（本仓既有登记，见 lh-autocomplete / lh-color-picker
 *   等头注释），组件层仍然 triggerEvent('update:modelValue') 保证六端
 *   事件名契约，同时并存抛 `change`（detail { index }）作为 AXML 可绑定
 *   的等价回写通道（使用方二选一，文档登记）。
 */

/** 锚点高度：数值 = px；字符串形如 '40%' = 视口高度百分比（与 share 同名类型对齐） */
export type LhFloatingPanelAnchor = number | string

/** FloatingPanel Props（与 plus / uniapp / wxapp 同构） */
export interface LhFloatingPanelProps {
  /** 吸附高度数组（数值 px 或 '百分比' 字符串；未传 / 空数组回退 share 默认） */
  anchors?: LhFloatingPanelAnchor[]
  /** 当前吸附档位下标（受控） */
  modelValue?: number
  /** 内容区可拖拽（默认 true；false 时仅头部拖拽） */
  contentDraggable?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
  /** 禁用拖拽 */
  disabled?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * anchors 为端上「未设置」哨兵 `[]`（回退语义走 share normalizeAnchors，
 * spec 反向断言 share 默认锚点为 [60, '40%']）；contentDraggable /
 * safeAreaInsetBottom / disabled 与 share LH_FLOATING_PANEL_DEFAULTS
 * 逐键同值；modelValue 默认 0（首个锚点档位）。
 */
export const LH_FLOATING_PANEL_DEFAULTS: Required<LhFloatingPanelProps> = {
  anchors: [],
  modelValue: 0,
  contentDraggable: true,
  safeAreaInsetBottom: true,
  disabled: false,
}

/** 拖拽手势的内部状态（start / move 换算用） */
export interface LhFloatingPanelDragState {
  /** 拖拽起点指针 y（page 坐标） */
  startY: number
  /** 拖拽开始时的面板高度 px（吸附档位所在高度） */
  startHeight: number
  /** 拖拽开始时的吸附档位下标 */
  startIndex: number
}
