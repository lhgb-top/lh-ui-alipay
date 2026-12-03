/**
 * lh-tabbar —— 支付宝小程序原生 Tabbar 底部标签栏组件
 * （新组件族批次 4）
 *
 * 【契约】props 与六端对齐：model-value（激活下标，受控）/ items /
 * fixed（默认 true）/ placeholder（默认 true）/ safe-area-inset-bottom
 * （默认 true）。事件：select（detail { index }，AXML 可绑定的切换通道）+
 * update:modelValue（受控回写，AXML 不可绑定，见下方登记）。
 *
 * 【形态】底部导航条（share styles 的 lh-tabbar 为 50px 高 flex 条，
 * --fixed 底贴 z-index 1050，--safe-area 挂 env 安全区留白）；
 * 项级 `__item` 均分，图标 iconfont 类 + 角标 / 圆点绝对定位节点。
 *
 * 【平台差异登记】
 * - **update:modelValue 绑定限制**：AXML 无法绑定带冒号事件名（本仓既有
 *   登记），组件层 triggerEvent('update:modelValue') 保六端契约 +
 *   `select` 为 AXML 可绑定的等价回写通道（使用方二选一，docs / changeset
 *   登记）。**本端使用方推荐绑定 onSelect 回写 model-value**。
 * - model-value 为受控三态键（undefined = 未传）：声明 `type: null`，
 *   未传时 share clampTabbarIndex 归零（首个可用项激活）。
 * - 禁用项仅拦截点击（share styles 的 --disabled 外观 + 不抛事件），
 *   不补自造类名（红线 2）。
 * - 支付宝无 virtualHost，宿主为真实节点；外层无类名 view 承载
 *   「fixed 条 + 占位块」两个兄弟节点（AGENTS 五.3）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import { createLhTabbarViewState, type LhTabbarViewState } from './logic'
import type { LhTabbarProps } from './logic'
import { LH_TABBAR_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTabbarInstance extends AlipayComponentInstance {
  readProps(): LhTabbarProps
  updateViewState(): void
  onItemTap(e: AlipayBaseEvent): void
}

export function createLhTabbarOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null = 任意类型：model-value 未传（undefined）时 share
      // clampTabbarIndex 归零（首个可用项激活），受控回写走 select 通道
      'model-value': { type: null, value: LH_TABBAR_DEFAULTS.modelValue },
      items: { type: Array, value: LH_TABBAR_DEFAULTS.items },
      fixed: { type: Boolean, value: LH_TABBAR_DEFAULTS.fixed },
      placeholder: { type: Boolean, value: LH_TABBAR_DEFAULTS.placeholder },
      'safe-area-inset-bottom': {
        type: Boolean,
        value: LH_TABBAR_DEFAULTS.safeAreaInsetBottom,
      },
    },

    data: {
      classes: [] as string[],
      items: [] as LhTabbarViewState['items'],
      activeIndex: 0,
      showPlaceholder: true,
      ariaRole: 'tablist',
    } as LhTabbarViewState,

    observers: {
      'model-value, items, fixed, placeholder, safe-area-inset-bottom':
        function (this: LhTabbarInstance) {
          this.updateViewState()
        },
    },

    lifetimes: {
      attached(this: LhTabbarInstance) {
        this.updateViewState()
      },
    },

    methods: {
      readProps(this: LhTabbarInstance): LhTabbarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: props.modelValue as number | undefined,
          items: (props.items as LhTabbarProps['items']) ?? LH_TABBAR_DEFAULTS.items,
          fixed: (props.fixed as boolean) ?? LH_TABBAR_DEFAULTS.fixed,
          placeholder: (props.placeholder as boolean) ?? LH_TABBAR_DEFAULTS.placeholder,
          safeAreaInsetBottom:
            (props.safeAreaInsetBottom as boolean) ?? LH_TABBAR_DEFAULTS.safeAreaInsetBottom,
        }
      },

      updateViewState(this: LhTabbarInstance): void {
        const view = createLhTabbarViewState(this.readProps())
        this.setData(view)
      },

      onItemTap(this: LhTabbarInstance, e: AlipayBaseEvent) {
        const index = Number(e.currentTarget?.dataset?.index)
        if (!Number.isFinite(index)) return
        const props = this.readProps()
        const view = createLhTabbarViewState(props)
        const item = view.items[index]
        // 禁用项不抛事件（share --disabled 外观 + 点击拦截）
        if (!item || item.disabled) return
        // 受控回写：update:modelValue 保六端事件名契约（AXML 不可绑定）+
        // select 为 AXML 可绑定的等价通道（平台差异登记见组件头注释）
        this.triggerEvent('update:modelValue', { index })
        this.triggerEvent('select', { index })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTabbarOptions())
}
