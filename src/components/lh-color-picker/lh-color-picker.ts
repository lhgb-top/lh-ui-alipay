/**
 * lh-color-picker —— 支付宝小程序原生颜色选择器
 *
 * 【契约】props 与各端对齐（端内可行子集）：model-value / format /
 * show-alpha / predefine / size / disabled / clearable / placeholder；
 * 事件 change { value } / clear / visible-change { visible }。颜色换算 /
 * 类名全部走 share core 纯函数（logic 层包装）；拖拽与 wxapp / uniapp MP
 * 分支同构（touch 三事件 + 度量缓存换算）。
 *
 * 【平台差异登记】移植自 wxapp lh-color-picker（2026-11-14），差异：
 * - 面板不经 lh-root-portal：与本仓 dropdown / select 等浮层先例一致，
 *   面板在组件树内以内联 fixed style 定位（配合透明遮罩拦截层外点按）。
 * - 定位为 SelectorQuery 测量 + share popper 纯数学（AGENTS 五.8 浮层
 *   口径）：面板打开时链式量触发器（#lh-color-picker-trigger）与面板
 *   rect，喂 computePosition 算 position:fixed + left/top（内联 style）；
 *   测量失败时收起面板（不悬空占位）。
 * - 拖拽度量：面板在组件树内，组件作用域 SelectorQuery 即可量到
 *   （wxapp 因 root-portal 需页面级兜底）；touch 三事件名驼峰
 *   （onTouchStart / onTouchMove / onTouchEnd）。
 * - z-index 由 utils/overlay 的 nextLhZIndex 分配（自管显隐浮层的端内
 *   口径；wxapp 同款）。
 * - 事件命名：wxapp 的 update:model-value 端上以 change 承载（连字符 +
 *   冒号无法在 AXML 绑定，同 autocomplete 登记）。
 * - 饱和度板背景为当前色相的 hsl 纯色（wxapp / uniapp MP 分支同款；
 *   「横向白→纯色、纵向透明→黑」双层渐变 share styles 无此规则，端上
 *   不私自补视觉，留 share 侧统一补）。
 * - 键盘微调（APG slider pattern）不接入：MP 无键盘事件；aria 属性按
 *   端侧轻量纯函数落图（触发器 role=button + 面板 role=dialog + 滑杆
 *   role=slider，见 logic.ts）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  applyPointerToHsv,
  buildMaskStyle,
  buildPointerStyle,
  buildPopperStyle,
  buildPredefineSwatches,
  buildSaturationStyle,
  buildThumbStyle,
  formatFromHsv,
  getColorPickerClasses,
  getColorPickerPanelRole,
  getColorPickerSliderAria,
  getColorPickerTriggerAriaFields,
  getInitialPopperStyle,
  hsvFromModelValue,
  LH_COLOR_PICKER_DEFAULTS,
  parseToHsv,
} from './logic'
import type { LhColorDragAxis, LhColorPickerProps } from './logic'
import type { LhColorHsv } from '@lh-ui/share/lib/core/color-picker/types'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触发器 / 面板节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-color-picker-trigger'
const PANEL_SELECTOR = '#lh-color-picker-panel'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法与拖拽会话状态） */
interface LhColorPickerInstance extends AlipayComponentInstance {
  dragging: LhColorDragAxis | null
  dragRect: { left: number; top: number; width: number; height: number } | null
  buildViewState(props: LhColorPickerProps): Record<string, unknown>
  openPanel(): void
  closePanel(): void
  /** 测量触发器 / 面板 rect 后用 share popper 纯数学算定位并 setData */
  positionPanel(): void
  /** 组件作用域节点度量（Promise 形态；失败 resolve null，由调用方降级） */
  measureRect(selector: string): Promise<LhDOMRectLike | null>
  applyDrag(axis: LhColorDragAxis, point: { x: number; y: number } | null): void
  /** 度量就绪后的换算提交（拖拽实时口径） */
  commitDragPoint(axis: LhColorDragAxis, point: { x: number; y: number }): void
  emitColor(): void
  commitDraft(): void
}

/** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight） */
function getViewportSize(): { top: number; left: number; width: number; height: number; right: number; bottom: number } | undefined {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    if (!api) return undefined
    const sys = api.getSystemInfoSync()
    const width = Number(sys?.windowWidth)
    const height = Number(sys?.windowHeight)
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return undefined
    return { top: 0, left: 0, width, height, right: width, bottom: height }
  } catch {
    return undefined
  }
}

/** boundingClientRect 结果归一为 LhDOMRectLike（触发器要求非零尺寸） */
function asRect(raw: unknown, allowEmptySize: boolean): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite)) return undefined
  if (!allowEmptySize && (width <= 0 || height <= 0)) return undefined
  const right = Number(r.right)
  const bottom = Number(r.bottom)
  return {
    left,
    top,
    width,
    height,
    right: Number.isFinite(right) ? right : left + width,
    bottom: Number.isFinite(bottom) ? bottom : top + height,
  }
}

export function createLhColorPickerOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_COLOR_PICKER_DEFAULTS.modelValue },
      format: { type: String, value: LH_COLOR_PICKER_DEFAULTS.format },
      'show-alpha': { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.showAlpha },
      predefine: { type: Array, value: LH_COLOR_PICKER_DEFAULTS.predefine },
      size: { type: String, value: LH_COLOR_PICKER_DEFAULTS.size },
      disabled: { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.disabled },
      clearable: { type: Boolean, value: LH_COLOR_PICKER_DEFAULTS.clearable },
      placeholder: { type: String, value: LH_COLOR_PICKER_DEFAULTS.placeholder },
    },

    data: {
      classes: [] as string[],
      displayValue: '',
      hsv: { h: 0, s: 1, v: 1, a: 1 } as LhColorHsv,
      showAlpha: false,
      panelVisible: false,
      saturationStyle: '',
      pointerStyle: '',
      hueThumbStyle: '',
      alphaThumbStyle: '',
      predefineSwatches: [] as Array<{ color: string }>,
      inputDraft: '',
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      // 面板层级（遮罩 +1，openPanel 时分配、positionPanel 消费）
      panelZIndex: 0,
      // 无障碍（getColorPickerTriggerAriaFields 等端侧轻量纯函数）
      ariaRole: 'button',
      ariaExpanded: false,
      ariaDisabled: false,
      ariaLabel: '',
      panelRole: 'dialog',
      saturationAria: { role: 'slider', label: '', valueNow: 0, valueMin: 0, valueMax: 100 },
      hueAria: { role: 'slider', label: '', valueNow: 0, valueMin: 0, valueMax: 360 },
      alphaAria: { role: 'slider', label: '', valueNow: 0, valueMin: 0, valueMax: 100 },
    },

    observers: {
      'model-value, format, size, disabled, clearable, placeholder, show-alpha, predefine':
        function (this: LhColorPickerInstance) {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhColorPickerProps),
          )
        },
    },

    lifetimes: {
      attached(this: LhColorPickerInstance) {
        this.dragging = null
        this.dragRect = null
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhColorPickerProps),
        )
      },
      detached(this: LhColorPickerInstance) {
        this.dragging = null
        this.dragRect = null
      },
    },

    methods: {
      buildViewState(
        this: LhColorPickerInstance,
        props: LhColorPickerProps,
      ): Record<string, unknown> {
        const hsv = this.data.panelVisible
          ? (this.data.hsv as LhColorHsv)
          : hsvFromModelValue(props.modelValue)
        const visible = Boolean(this.data.panelVisible)
        const triggerAria = getColorPickerTriggerAriaFields(props, visible)
        return {
          classes: getColorPickerClasses(
            props,
            visible,
            !!props.modelValue,
          ),
          displayValue: props.modelValue,
          hsv,
          showAlpha: props.showAlpha,
          saturationStyle: buildSaturationStyle(hsv),
          pointerStyle: buildPointerStyle(hsv),
          hueThumbStyle: buildThumbStyle(hsv.h / 360),
          alphaThumbStyle: buildThumbStyle(hsv.a),
          predefineSwatches: buildPredefineSwatches(props.predefine),
          inputDraft: props.modelValue,
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaDisabled: triggerAria.disabled,
          ariaLabel: triggerAria.label,
          panelRole: getColorPickerPanelRole(),
          saturationAria: getColorPickerSliderAria('saturation', hsv),
          hueAria: getColorPickerSliderAria('hue', hsv),
          alphaAria: getColorPickerSliderAria('alpha', hsv),
        }
      },
      onTriggerTap(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        if (this.data.panelVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhColorPickerInstance) {
        if (this.data.panelVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        const zIndex = nextLhZIndex()
        this.setData(
          {
            panelVisible: true,
            hsv: hsvFromModelValue(props.modelValue),
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            panelZIndex: zIndex + 1,
          },
          () => {
            this.setData(
              this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhColorPickerProps),
            )
            this.positionPanel()
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhColorPickerInstance) {
        if (!this.data.panelVisible) return
        this.setData({ panelVisible: false, popperStyle: getInitialPopperStyle() })
        this.triggerEvent('visible-change', { visible: false })
      },
      /**
       * 测量触发器 / 面板 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败即收起面板（不悬空占位，同 wxapp 降级口径）。
       */
      positionPanel(this: LhColorPickerInstance) {
        const viewport = getViewportSize()
        if (!viewport) return
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        query
          .select(TRIGGER_SELECTOR)
          .boundingClientRect()
          .select(PANEL_SELECTOR)
          .boundingClientRect()
          .exec((res) => {
            try {
              const trigger = asRect(res?.[0], false)
              const panel = asRect(res?.[1], true)
              if (!trigger || !panel) {
                this.closePanel()
                return
              }
              const position = computePosition(trigger, panel, viewport, {
                placement: 'bottom-start',
              })
              this.setData({
                popperStyle: buildPopperStyle(
                  position.top,
                  position.left,
                  Number(this.data.panelZIndex),
                ),
              })
            } catch {
              // 测量 / 计算异常：收起面板（降级路径）
              this.closePanel()
            }
          })
      },
      onMaskTap(this: LhColorPickerInstance) {
        this.closePanel()
      },
      noop() {},
      /** ── 拖拽（wxapp / uniapp MP 分支同构）──────────────────── */
      onDragStart(
        this: LhColorPickerInstance,
        event: { currentTarget?: { dataset?: { axis?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const axis = event.currentTarget?.dataset?.axis as LhColorDragAxis | undefined
        if (axis !== 'saturation' && axis !== 'hue' && axis !== 'alpha') return
        this.dragging = axis
        this.dragRect = null
        this.applyDrag(axis, null)
      },
      onDragMove(
        this: LhColorPickerInstance,
        event: { touches?: Array<{ clientX?: number; clientY?: number }> },
      ) {
        if (!this.dragging) return
        const touch = event.touches?.[0]
        if (!touch || typeof touch.clientX !== 'number') return
        this.applyDrag(this.dragging, { x: touch.clientX, y: touch.clientY ?? 0 })
      },
      onDragEnd(this: LhColorPickerInstance) {
        this.dragging = null
        this.dragRect = null
      },
      /** 度量缓存 + 换算提交（point 为 null 时仅预热度量） */
      applyDrag(
        this: LhColorPickerInstance,
        axis: LhColorDragAxis,
        point: { x: number; y: number } | null,
      ) {
        if (this.dragRect) {
          if (!point) return
          this.commitDragPoint(axis, point)
          return
        }
        const selector =
          axis === 'saturation'
            ? '#lh-color-picker-saturation'
            : axis === 'hue'
              ? '#lh-color-picker-hue'
              : '#lh-color-picker-alpha'
        // 面板在组件树内：组件作用域 SelectorQuery 即可量到（头注释登记）
        void this.measureRect(selector).then((rect) => {
          if (!rect || rect.width <= 0) return
          this.dragRect = rect
          if (point) this.commitDragPoint(axis, point)
        })
      },
      /** 度量就绪后的换算提交（拖拽实时口径） */
      commitDragPoint(
        this: LhColorPickerInstance,
        axis: LhColorDragAxis,
        point: { x: number; y: number },
      ) {
        const rect = this.dragRect
        if (!rect) return
        const hsv = applyPointerToHsv(
          this.data.hsv as LhColorHsv,
          axis,
          point,
          rect,
        )
        this.setData({ hsv }, () => this.emitColor())
      },
      /** 组件作用域节点度量（Promise 形态；失败 resolve null，不抛错） */
      measureRect(
        this: LhColorPickerInstance,
        selector: string,
      ): Promise<LhDOMRectLike | null> {
        return new Promise((resolve) => {
          try {
            const query = this.createSelectorQuery() as SelectorQueryLike | undefined
            if (!query || typeof query.select !== 'function') {
              resolve(null)
              return
            }
            query
              .select(selector)
              .boundingClientRect()
              .exec((res) => {
                resolve(asRect(res?.[0], true) ?? null)
              })
          } catch {
            resolve(null)
          }
        })
      },
      /** ── 提交（拖拽实时 / 输入两步 / 色块直选）──────────────── */
      emitColor(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        const value = formatFromHsv(this.data.hsv as LhColorHsv, props.format)
        this.setData({
          saturationStyle: buildSaturationStyle(this.data.hsv as LhColorHsv),
          pointerStyle: buildPointerStyle(this.data.hsv as LhColorHsv),
          hueThumbStyle: buildThumbStyle((this.data.hsv as LhColorHsv).h / 360),
          alphaThumbStyle: buildThumbStyle((this.data.hsv as LhColorHsv).a),
          displayValue: value,
          inputDraft: value,
        })
        this.triggerEvent('change', { value })
      },
      onInput(this: LhColorPickerInstance, event: { detail?: { value?: string } }) {
        this.setData({ inputDraft: event.detail?.value ?? '' })
      },
      onConfirm(this: LhColorPickerInstance) {
        this.commitDraft()
      },
      onBlur(this: LhColorPickerInstance) {
        this.commitDraft()
      },
      commitDraft(this: LhColorPickerInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const hsv = parseToHsv(String(this.data.inputDraft ?? ''))
        if (!hsv) {
          // 非法输入回退当前值（输入草稿两步提交口径）
          this.setData({ inputDraft: this.data.displayValue })
          return
        }
        this.setData({ hsv }, () => this.emitColor())
      },
      onPredefineTap(
        this: LhColorPickerInstance,
        event: { currentTarget?: { dataset?: { color?: string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhColorPickerProps
        if (props.disabled) return
        const color = event.currentTarget?.dataset?.color
        if (!color) return
        const hsv = parseToHsv(color)
        if (!hsv) return
        this.setData({ hsv }, () => this.emitColor())
      },
      onClearTap(this: LhColorPickerInstance) {
        this.triggerEvent('change', { value: '' })
        this.triggerEvent('clear', {})
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhColorPickerProps),
        )
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhColorPickerOptions())
}
