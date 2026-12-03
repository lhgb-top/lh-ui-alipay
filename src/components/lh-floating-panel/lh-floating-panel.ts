/**
 * lh-floating-panel —— 支付宝小程序原生 FloatingPanel 悬浮面板组件
 * （新组件族批次 3）
 *
 * 【契约】props 与六端对齐：anchors / model-value / content-draggable /
 * safe-area-inset-bottom / disabled。事件：update:modelValue（受控回写，
 * detail { index }）/ change（detail { index }，AXML 可绑定的等价通道）/
 * heightChange（detail { height }，拖拽跟手与吸附的高度变化）。Slots：
 * default（面板内容）+ header（头部，默认渲染 __handle 把手）。
 *
 * 【形态】fixed 底部面板（share styles/floating-panel 真源：根类
 * lh-floating-panel 为 position:fixed 底贴，高度由内联 style 承载吸附
 * 档位 px，--dragging 修饰关闭高度过渡实现跟手）。头部恒可拖，内容区
 * 按 content-draggable 决定是否接管拖拽（dataset.zone 区分来源）；
 * 拖拽高度走 share computeDragHeight 跟手，松手 resolveSnapIndex 吸附
 * 最近锚点。视口高度取 `my.getSystemInfoSync().windowHeight`（回退
 * LH_FLOATING_PANEL_FALLBACK_VIEWPORT）。
 *
 * 【平台差异登记】
 * - **update:modelValue 绑定限制**：AXML 无法以 `on` + 驼峰形绑定带冒号
 *   事件名（本仓既有登记，见 lh-autocomplete / lh-color-picker 头注释），
 *   组件层仍 triggerEvent('update:modelValue') 保证六端事件名契约，
 *   并同时抛 `change`（detail { index }）作为 AXML 可绑定的等价回写
 *   通道（使用方二选一，docs / changeset 登记）。
 * - 受控优先：model-value 变化（observer）即时重算面板高度与 aria；
 *   拖拽为乐观 UI——松手吸附后先按吸附档位渲染，再等使用方回写。
 * - 支付宝无 virtualHost，宿主为真实节点；根类 fixed 定位不受影响
 *   （AGENTS 五.3）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  createLhFloatingPanelViewState,
  getViewportHeight,
  resolveFloatingPanelPxAnchors,
  type LhFloatingPanelViewState,
} from './logic'
import type { LhFloatingPanelDragState, LhFloatingPanelProps } from './logic'
import { LH_FLOATING_PANEL_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'
import {
  anchorHeightAt,
  computeDragHeight,
  resolveSnapIndex,
} from '@lh-ui/share/lib/core/floating-panel/logic'

/** 支付宝触摸事件形态（touches / changedTouches 带 clientY；currentTarget 带 dataset） */
interface AlipayTouchEvent {
  touches?: Array<{ clientY: number }>
  changedTouches?: Array<{ clientY: number }>
  currentTarget?: { dataset?: Record<string, unknown> }
}

/** 组件实例（非响应式字段 + 本组件方法） */
interface LhFloatingPanelInstance extends AlipayComponentInstance {
  /** 视口高度（attached 时确定一次，锚点百分比换算基准） */
  viewportHeight: number
  /** 像素锚点（升序去重；拖拽换算基准） */
  pxAnchors: number[]
  /** 拖拽手势状态（touchstart 置位，touchend 清空） */
  dragState: LhFloatingPanelDragState | null
  /** 拖拽中最近一帧的面板高度（heightChange 去重 + 松手吸附基准） */
  dragHeight: number
  readProps(): LhFloatingPanelProps
  updateViewState(): void
  onTouchStart(e: AlipayTouchEvent): void
  onTouchMove(e: AlipayTouchEvent): void
  onTouchEnd(e: AlipayTouchEvent): void
}

/** 触控来源区（dataset.zone）：头部恒可拖，内容区按 content-draggable */
type LhTouchZone = 'header' | 'content'

function firstTouch(e: AlipayTouchEvent): { clientY: number } | undefined {
  return e.touches?.[0] ?? e.changedTouches?.[0]
}

export function createLhFloatingPanelOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null 为支付宝 properties 的「任意类型」声明（kebab 声明，observers
      // 监听键同形）；anchors 默认 [] 表「未设置」，空列表经 share
      // normalizeAnchors 回退默认锚点（types 头注释登记）
      anchors: { type: Array, value: LH_FLOATING_PANEL_DEFAULTS.anchors },
      'model-value': { type: null, value: LH_FLOATING_PANEL_DEFAULTS.modelValue },
      'content-draggable': {
        type: Boolean,
        value: LH_FLOATING_PANEL_DEFAULTS.contentDraggable,
      },
      'safe-area-inset-bottom': {
        type: Boolean,
        value: LH_FLOATING_PANEL_DEFAULTS.safeAreaInsetBottom,
      },
      disabled: { type: Boolean, value: LH_FLOATING_PANEL_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      panelHeight: 0,
      ariaRole: 'region',
      ariaLabel: '',
      anchorCount: 0,
    } as LhFloatingPanelViewState,

    observers: {
      'anchors, model-value, content-draggable, safe-area-inset-bottom, disabled':
        function (this: LhFloatingPanelInstance) {
          this.updateViewState()
        },
    },

    lifetimes: {
      attached(this: LhFloatingPanelInstance) {
        this.viewportHeight = getViewportHeight()
        this.pxAnchors = []
        this.dragState = null
        this.dragHeight = 0
        this.updateViewState()
      },
      detached(this: LhFloatingPanelInstance) {
        this.dragState = null
      },
    },

    methods: {
      readProps(this: LhFloatingPanelInstance): LhFloatingPanelProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          anchors: (props.anchors as LhFloatingPanelProps['anchors']) ??
            LH_FLOATING_PANEL_DEFAULTS.anchors,
          modelValue: (props.modelValue as number) ?? LH_FLOATING_PANEL_DEFAULTS.modelValue,
          contentDraggable:
            (props.contentDraggable as boolean) ?? LH_FLOATING_PANEL_DEFAULTS.contentDraggable,
          safeAreaInsetBottom:
            (props.safeAreaInsetBottom as boolean) ??
            LH_FLOATING_PANEL_DEFAULTS.safeAreaInsetBottom,
          disabled: (props.disabled as boolean) ?? LH_FLOATING_PANEL_DEFAULTS.disabled,
        }
      },

      updateViewState(this: LhFloatingPanelInstance): void {
        const props = this.readProps()
        this.pxAnchors = resolveFloatingPanelPxAnchors(props, this.viewportHeight)
        const view: LhFloatingPanelViewState = createLhFloatingPanelViewState(
          props,
          this.pxAnchors,
          this.dragState !== null,
        )
        this.setData(view)
      },

      onTouchStart(this: LhFloatingPanelInstance, e: AlipayTouchEvent): void {
        const props = this.readProps()
        if (props.disabled) return
        // 内容区拖拽按 content-draggable 门控（头部恒可拖）
        const zone = (e.currentTarget?.dataset?.zone ?? 'header') as LhTouchZone
        if (zone === 'content' && !props.contentDraggable) return
        const touch = firstTouch(e)
        if (!touch) return
        // 拖拽起点：指针 y + 起始高度（当前吸附档位高度；非拖拽态时 data
        // 的 panelHeight 即受控档位高度）
        this.dragState = {
          startY: touch.clientY,
          startHeight: (this.data.panelHeight as number) || anchorHeightAt(0, this.pxAnchors),
          startIndex: props.modelValue ?? LH_FLOATING_PANEL_DEFAULTS.modelValue,
        }
        this.dragHeight = this.dragState.startHeight
        // 拖拽中：叠加 --dragging（关闭高度过渡，跟手渲染）
        const view: LhFloatingPanelViewState = createLhFloatingPanelViewState(
          props,
          this.pxAnchors,
          true,
        )
        this.setData(view)
      },

      onTouchMove(this: LhFloatingPanelInstance, e: AlipayTouchEvent): void {
        if (!this.dragState) return
        const touch = firstTouch(e)
        if (!touch) return
        // 跟手高度：起点高度 + 指针位移（share computeDragHeight 真源，
        // 含锚点区间钳制）
        const height = computeDragHeight(
          this.dragState.startHeight,
          this.dragState.startY,
          touch.clientY,
          this.pxAnchors,
        )
        this.dragHeight = height
        if (height !== (this.data.panelHeight as number)) {
          this.setData({ panelHeight: height })
          this.triggerEvent('heightChange', { height })
        }
      },

      onTouchEnd(this: LhFloatingPanelInstance, e: AlipayTouchEvent): void {
        if (!this.dragState) return
        const dragState = this.dragState
        this.dragState = null
        const props = this.readProps()
        // 收笔指针 y 落点参与吸附换算（若无 changedTouches，以最近一帧跟手高度）
        const touch = firstTouch(e)
        const dragHeight =
          touch != null
            ? computeDragHeight(dragState.startHeight, dragState.startY, touch.clientY, this.pxAnchors)
            : this.dragHeight
        // 吸附：拖拽高度 → 最近锚点（share resolveSnapIndex 真源）
        const snapIndex = resolveSnapIndex(dragHeight, this.pxAnchors)
        const snappedHeight = anchorHeightAt(snapIndex, this.pxAnchors)
        // 乐观回写：先按吸附档位渲染（高度回跟手末值对齐），再抛事件等回写
        const next: LhFloatingPanelProps = { ...props, modelValue: snapIndex }
        this.pxAnchors = resolveFloatingPanelPxAnchors(next, this.viewportHeight)
        const view: LhFloatingPanelViewState = createLhFloatingPanelViewState(
          next,
          this.pxAnchors,
          false,
        )
        this.setData(view)
        if (snappedHeight !== dragHeight) {
          this.triggerEvent('heightChange', { height: snappedHeight })
        }
        if (snapIndex !== dragState.startIndex) {
          // 受控回写：update:modelValue 保六端事件名契约 + change 为 AXML
          // 可绑定的等价通道（平台差异登记见组件头注释）
          this.triggerEvent('update:modelValue', { index: snapIndex })
          this.triggerEvent('change', { index: snapIndex })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFloatingPanelOptions())
}
