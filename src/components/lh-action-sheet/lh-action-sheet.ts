/**
 * lh-action-sheet —— 支付宝小程序原生 ActionSheet 动作面板组件
 * （新组件族批次 4）
 *
 * 【契约】props 与六端对齐：model-value（显隐，受控）/ items /
 * title / cancel-text（空串隐藏，未传取 locales 取消文案）/
 * close-on-click-mask（默认 true）/ safe-area-inset-bottom（默认 true）。
 * 事件：select（detail { index, name }）/ cancel / update:modelValue
 * （detail { visible }，AXML 可绑定的等价回写通道）。
 *
 * 【形态】底部圆角卡片（share styles 的 lh-action-sheet 为 fixed 底贴
 * 圆角卡片，--visible 驱动 translateY 进出，--safe-area 挂 env 安全区）；
 * 分组由 share groupActionSheetItems 划二维组（组间分隔线走样式的
 * `__group + __group` 规则）；取消按钮为底部独立项。
 *
 * 【平台差异登记】
 * - **遮罩层**：share 样式不含遮罩类（面板 z-index 1150 由样式承载，
 *   遮罩归各端 overlay 体系），遮罩为结构性元素 → 内联 fixed style
 *   + `--lh-bg-color-overlay` 令牌（AGENTS 五：不得自造 class，与
 *   lh-dropdown / lh-popover 层外拦截层同款），z-index 1149。
 * - **update:modelValue 绑定限制**：AXML 无法绑定带冒号事件名（本仓
 *   既有登记），组件层 triggerEvent('update:modelValue') 保六端契约；
 *   select / cancel 为 AXML 可绑定通道，使用方在其回调里受控回写
 *   model-value 即可（docs 示例）；遮罩关闭仅走 update:modelValue，
 *   需遮罩可关时按 close-on-click-mask 受控（见 docs）。
 * - **cancel-text 三态编码**：Boolean/String property 无 undefined
 *   形态，cancel-text 声明 `type: null`：未传（undefined）→ locales
 *   兜底『取消』并渲染；显式空串 → 隐藏（share showActionSheetCancel
 *   契约），registry 扫描按「未设置哨兵」跳过比较。
 * - catchTouchMove 拦截滚动穿透（无 DOM 解法时的端惯例，同 dialog）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  canCloseActionSheet,
  isActionSheetItemEnabled,
  resolveActionSheetProps,
} from '@lh-ui/share/lib/core/action-sheet/logic'
import { createLhActionSheetViewState, type LhActionSheetViewState } from './logic'
import type { LhActionSheetProps } from './logic'
import { LH_ACTION_SHEET_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhActionSheetInstance extends AlipayComponentInstance {
  readProps(): LhActionSheetProps
  updateViewState(): void
  onItemTap(e: AlipayBaseEvent): void
  onCancelTap(): void
  onMaskTap(): void
  noop(): void
}

export function createLhActionSheetOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Boolean, value: LH_ACTION_SHEET_DEFAULTS.modelValue },
      items: { type: Array, value: LH_ACTION_SHEET_DEFAULTS.items },
      title: { type: String, value: LH_ACTION_SHEET_DEFAULTS.title },
      // type: null = 任意类型：'' = 显式隐藏取消按钮（share 契约），
      // 未传（undefined）= locales 兜底『取消』并渲染（三态语义）
      'cancel-text': { type: null, value: LH_ACTION_SHEET_DEFAULTS.cancelText },
      'close-on-click-mask': {
        type: Boolean,
        value: LH_ACTION_SHEET_DEFAULTS.closeOnClickMask,
      },
      'safe-area-inset-bottom': {
        type: Boolean,
        value: LH_ACTION_SHEET_DEFAULTS.safeAreaInsetBottom,
      },
    },

    data: {
      visible: false,
      classes: [] as string[],
      groups: [] as LhActionSheetViewState['groups'],
      showCancel: true,
      cancelLabel: '取消',
      ariaRole: 'dialog',
      ariaLabel: '',
    } as LhActionSheetViewState,

    observers: {
      'model-value, items, title, cancel-text, close-on-click-mask, safe-area-inset-bottom':
        function (this: LhActionSheetInstance) {
          this.updateViewState()
        },
    },

    lifetimes: {
      attached(this: LhActionSheetInstance) {
        this.updateViewState()
      },
    },

    methods: {
      readProps(this: LhActionSheetInstance): LhActionSheetProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: (props.modelValue as boolean) ?? LH_ACTION_SHEET_DEFAULTS.modelValue,
          items: (props.items as LhActionSheetProps['items']) ?? LH_ACTION_SHEET_DEFAULTS.items,
          title: (props.title as string) ?? '',
          cancelText: props.cancelText as string | undefined,
          closeOnClickMask:
            (props.closeOnClickMask as boolean) ?? LH_ACTION_SHEET_DEFAULTS.closeOnClickMask,
          safeAreaInsetBottom:
            (props.safeAreaInsetBottom as boolean) ?? LH_ACTION_SHEET_DEFAULTS.safeAreaInsetBottom,
        }
      },

      updateViewState(this: LhActionSheetInstance): void {
        const view = createLhActionSheetViewState(this.readProps())
        this.setData(view)
      },

      onItemTap(this: LhActionSheetInstance, e: AlipayBaseEvent) {
        const index = Number(e.currentTarget?.dataset?.index)
        if (!Number.isFinite(index)) return
        const props = this.readProps()
        const item = (props.items ?? [])[index]
        // 禁用项不抛事件（share isActionSheetItemEnabled 真源守卫）
        if (!item || !isActionSheetItemEnabled(item)) return
        this.triggerEvent('select', { index, name: item.name })
        // 受控回写：面板选择后关闭（update:modelValue 保六端契约）
        this.triggerEvent('update:modelValue', { visible: false })
      },

      onCancelTap(this: LhActionSheetInstance) {
        this.triggerEvent('cancel')
        this.triggerEvent('update:modelValue', { visible: false })
      },

      onMaskTap(this: LhActionSheetInstance) {
        // 遮罩关闭判定（share canCloseActionSheet 真源，对齐 dialog 口径）
        const props = this.readProps()
        if (!canCloseActionSheet(resolveActionSheetProps(props), 'maskClick')) return
        this.triggerEvent('update:modelValue', { visible: false })
      },

      // catchtouchmove 拦截滚动穿透（无 DOM 解法时的端惯例，同 dialog）
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhActionSheetOptions())
}
