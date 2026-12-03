/**
 * lh-dropdown —— 支付宝小程序原生 Dropdown 组件
 *
 * 【契约】props 与各端对齐：visible / placement / trigger / disabled /
 * hideOnClick / popperClass / maxHeight；事件 visible-change / command / close。
 * 显隐受控：组件本身不持有 visible，点按触发器 / 遮罩 / 菜单项后只发事件，
 * 由外层决定 visible。
 *
 * 【平台差异登记】
 * - 定位为 SelectorQuery 测量 + share popper 纯数学：visible 翻转 true 时
 *   链式量触发器 rect（#lh-dropdown-trigger）与菜单 rect（#lh-dropdown-popper），
 *   配合 my.getSystemInfoSync() 视口喂 resolveDropdownPosition 算 position:fixed
 *   + left/top（内联 style 覆盖预设 class 的 top/left，class 保留 flip 后方位
 *   修饰）；测量失败（exec 抛错 / res 为空 / rect 非有限 / 视口缺失）时回退
 *   现有 CSS 预设类定位（logic 层头注释同款登记）。与 popover/tooltip 的差异：
 *   菜单面板无箭头，不输出 --lh-arrow-offset。测量在 observer 内发起、exec
 *   回调异步于渲染 flush 之后执行，菜单节点可测性以支付宝开发者工具实测为准
 *   （R3 风险登记同源）。
 * - 触发方式无 hover / contextmenu 语义，trigger prop 保留契约对齐，
 *   端上统一为 onTap 受控切换（getNextVisible 计算目标值并发 visible-change）。
 * - 菜单数据走 items prop（数据驱动数组），替代 uniapp 的 dropdown-item 插槽子组件。
 * - 菜单展开时渲染透明遮罩拦截层外点按（发 close + visible-change false）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_DROPDOWN_DEFAULTS,
  buildDropdownItems,
  getDropdownMenuClasses,
  getDropdownMenuClassesFor,
  getDropdownMenuRole,
  getDropdownMenuStyleText,
  getDropdownTriggerAriaFields,
  getNextVisible,
  resolveDropdownPosition,
} from './logic'
import type { LhDropdownItem, LhDropdownItemView, LhDropdownProps } from './logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。
 * 全局声明在 src/types/global.d.ts（只含 previewImage），此处按本组件所需
 * 窄化声明，模块作用域内遮蔽；vitest / node 环境无 my 全局，消费侧以
 * typeof 守卫降级。零依赖约束：不引入小程序类型包。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触发器 / 菜单节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-dropdown-trigger'
const POPPER_SELECTOR = '#lh-dropdown-popper'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhDropdownInstance extends AlipayComponentInstance {
  buildViewState(props: LhDropdownProps): Record<string, unknown>
  /** 测量触发器 / 菜单 rect 后用 share popper 纯数学算定位并 setData */
  measureAndPosition(): void
}

/** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight） */
function getViewportSize(): { width: number; height: number } | undefined {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    if (!api) return undefined
    const sys = api.getSystemInfoSync()
    const width = Number(sys?.windowWidth)
    const height = Number(sys?.windowHeight)
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return undefined
    return { width, height }
  } catch {
    return undefined
  }
}

/** boundingClientRect 结果归一为 LhDOMRectLike（非有限或零尺寸触发器视为测量失败） */
function asTriggerRect(raw: unknown): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite) || width <= 0 || height <= 0) return undefined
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

/** 菜单 rect 归一（允许缺省 / 非有限字段兜底，尺寸 0 也接受——待复测补正） */
function asPopperRect(raw: unknown): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite)) return undefined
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

export function createLhDropdownOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_DROPDOWN_DEFAULTS.visible },
      items: { type: Array, value: LH_DROPDOWN_DEFAULTS.items },
      placement: { type: String, value: LH_DROPDOWN_DEFAULTS.placement },
      trigger: { type: String, value: LH_DROPDOWN_DEFAULTS.trigger },
      disabled: { type: Boolean, value: LH_DROPDOWN_DEFAULTS.disabled },
      'hide-on-click': { type: Boolean, value: LH_DROPDOWN_DEFAULTS.hideOnClick },
      'max-height': { type: null, value: LH_DROPDOWN_DEFAULTS.maxHeight },
      'popper-class': { type: String, value: LH_DROPDOWN_DEFAULTS.popperClass },
      'z-index': { type: null, value: LH_DROPDOWN_DEFAULTS.zIndex },
    },

    data: {
      menuClasses: [] as string[],
      menuStyle: '',
      menuItems: [] as LhDropdownItemView[],
      // 无障碍（getDropdownTriggerAriaFields / getDropdownMenuRole 真源）
      ariaExpanded: false,
      ariaHaspopup: 'menu',
      ariaControls: '',
      ariaDisabled: false,
      menuRole: 'menu',
    },

    observers: {
      'visible, items, placement, trigger, disabled, hide-on-click, max-height, popper-class, z-index':
        function (this: LhDropdownInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
          this.setData(this.buildViewState(props))
          if (props.visible) this.measureAndPosition()
        },
    },

    lifetimes: {
      attached(this: LhDropdownInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhDropdownProps))
      },
    },

    methods: {
      buildViewState(props: LhDropdownProps) {
        const triggerAria = getDropdownTriggerAriaFields(props)
        return {
          menuClasses: getDropdownMenuClasses(props),
          menuStyle: getDropdownMenuStyleText(props),
          menuItems: buildDropdownItems(props),
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          menuRole: getDropdownMenuRole(),
        }
      },
      /**
       * 测量触发器 / 菜单 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败（视口缺失、query 不可用、rect 非有限、resolve 返回
       * undefined）即静默保留 buildViewState 的 CSS 预设定位（降级路径）。
       * 测量在 observer 内发起，exec 回调异步于渲染 flush 之后——首次打开菜单
       * 可能尚未渲染（popperRect 缺省按 0 尺寸估计），复测补正以实测为准。
       */
      measureAndPosition(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        const viewport = getViewportSize()
        if (!viewport) return
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        query
          .select(TRIGGER_SELECTOR)
          .boundingClientRect()
          .select(POPPER_SELECTOR)
          .boundingClientRect()
          .exec((res) => {
            try {
              const triggerRect = asTriggerRect(res?.[0])
              if (!triggerRect) return
              const result = resolveDropdownPosition(props, {
                triggerRect,
                popperRect: asPopperRect(res?.[1]),
                viewport,
              })
              if (!result) return
              this.setData({
                menuStyle: result.style,
                menuClasses: getDropdownMenuClassesFor(props, result.placement),
              })
            } catch {
              // 测量 / 计算异常：保留 CSS 预设定位（降级路径）
            }
          })
      },
      onTriggerTap(this: LhDropdownInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        const next = getNextVisible(props)
        if (next === undefined) return
        this.triggerEvent('visible-change', { visible: next })
      },
      onItemTap(this: LhDropdownInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhDropdownProps
        const index = Number(e.currentTarget?.dataset?.index)
        const item: LhDropdownItem | undefined = props.items[index]
        if (!item || item.disabled) return
        const command = item.command ?? index
        this.triggerEvent('command', { command, item, index })
        if (props.hideOnClick) {
          this.triggerEvent('visible-change', { visible: false })
          this.triggerEvent('close', {})
        }
      },
      onMaskTap(this: LhDropdownInstance) {
        this.triggerEvent('close', {})
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhDropdownOptions())
}
