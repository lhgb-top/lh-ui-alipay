/**
 * lh-navbar —— 支付宝小程序原生 Navbar 顶部导航栏组件
 * （新组件族批次 4）
 *
 * 【契约】props 与六端对齐：title / left-text / left-icon / right-text /
 * right-icon / bordered（默认 true）/ fixed / placeholder（默认跟随
 * fixed）。事件：left-click（detail 无）/ right-click。
 *
 * 【形态】应用级导航语义条：标题居中（_share styles 的 lh-navbar 为
 * 44px 高 flex 条，title flex:1 居中省略号），左右区按文字 / 图标存在性
 * 渲染（share hasNavbarLeft / hasNavbarRight 真源），fixed 形态挂
 * --fixed 修饰（position:fixed + z-index 1000，低于 floating-panel 与
 * 弹层栈）+ `__placeholder` 44px 占位块防塌陷。
 *
 * 【平台差异登记】
 * - **placeholder 三态编码**：Boolean property 无 undefined 形态，
 *   placeholder 声明 `type: null`；未传（undefined）→ share
 *   resolveNavbarProps 兜底为 fixed；显式 false 关闭占位（types 头注释
 *   同款登记，registry 扫描的未设置哨兵口径）。
 * - 图标走 iconfont 语义类（`lh-navbar__icon lh-iconfont
 *   lh-iconfont--{{name}}`），与 lh-alert 同款纪律；share styles 的
 *   __btn / __icon 承载尺寸与颜色令牌。
 * - 事件 left-click / right-click：AXML 绑定形 onLeftClick /
 *   onRightClick（连字符事件名 → 驼峰绑定，本仓既有登记同款）；
 *   左右区未渲染（无文字无图标）时点击不抛事件（hasLeft / hasRight
 *   守卫，语义不靠模板 a:if 兜底）。
 * - 支付宝无 virtualHost，宿主为真实节点；根外层包一层无类名 view
 *   承载「fixed 条 + 占位块」两个兄弟节点（AGENTS 五.3）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { createLhNavbarViewState, type LhNavbarViewState } from './logic'
import type { LhNavbarProps } from './logic'
import { LH_NAVBAR_DEFAULTS } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhNavbarInstance extends AlipayComponentInstance {
  readProps(): LhNavbarProps
  updateViewState(): void
  onLeftTap(): void
  onRightTap(): void
}

export function createLhNavbarOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_NAVBAR_DEFAULTS.title },
      'left-text': { type: String, value: LH_NAVBAR_DEFAULTS.leftText },
      'left-icon': { type: String, value: LH_NAVBAR_DEFAULTS.leftIcon },
      'right-text': { type: String, value: LH_NAVBAR_DEFAULTS.rightText },
      'right-icon': { type: String, value: LH_NAVBAR_DEFAULTS.rightIcon },
      bordered: { type: Boolean, value: LH_NAVBAR_DEFAULTS.bordered },
      fixed: { type: Boolean, value: LH_NAVBAR_DEFAULTS.fixed },
      // type: null = 任意类型：未传（undefined）由 share 兜底为 fixed；
      // 显式 false 才关闭占位（三态语义，见组件头注释）
      placeholder: { type: null, value: LH_NAVBAR_DEFAULTS.placeholder },
    },

    data: {
      classes: [] as string[],
      hasLeft: false,
      hasRight: false,
      showPlaceholder: false,
      ariaRole: 'nav',
      ariaLabel: '',
      leftAriaLabel: '',
    } as LhNavbarViewState,

    observers: {
      'title, left-text, left-icon, right-text, right-icon, bordered, fixed, placeholder':
        function (this: LhNavbarInstance) {
          this.updateViewState()
        },
    },

    lifetimes: {
      attached(this: LhNavbarInstance) {
        this.updateViewState()
      },
    },

    methods: {
      readProps(this: LhNavbarInstance): LhNavbarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          title: (props.title as string) ?? '',
          leftText: (props.leftText as string) ?? '',
          leftIcon: (props.leftIcon as string) ?? '',
          rightText: (props.rightText as string) ?? '',
          rightIcon: (props.rightIcon as string) ?? '',
          bordered: (props.bordered as boolean) ?? LH_NAVBAR_DEFAULTS.bordered,
          fixed: (props.fixed as boolean) ?? LH_NAVBAR_DEFAULTS.fixed,
          placeholder: props.placeholder as boolean | undefined,
        }
      },

      updateViewState(this: LhNavbarInstance): void {
        const view = createLhNavbarViewState(this.readProps())
        this.setData(view)
      },

      onLeftTap(this: LhNavbarInstance) {
        // 左右区未渲染时不抛事件（share hasNavbarLeft 守卫，语义兜底）
        if (!this.data.hasLeft) return
        this.triggerEvent('left-click')
      },

      onRightTap(this: LhNavbarInstance) {
        if (!this.data.hasRight) return
        this.triggerEvent('right-click')
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNavbarOptions())
}
