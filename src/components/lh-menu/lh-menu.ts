/**
 * lh-menu —— 支付宝小程序原生 Menu 菜单组件
 *
 * 【契约】props 与各端对齐：items（数据驱动）/ mode / collapse / active /
 * open-keys / unique-opened / z-index；事件 select / open-change。
 * 类名、手风琴切换、aria 属性包全部走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 数据驱动 items（label / key / disabled / children），替代 plus / uniapp 的
 *   MenuItem / SubMenu 插槽子组件（原生端无 provide/inject 注册面，同 lh-tabs /
 *   lh-dropdown 先例）；分组（lh-menu-item-group*）不落图。
 * - 键盘导航不实现（小程序无键盘事件）：share 已 @deprecated 的 moveMenuFocus
 *   外壳及其 getNextListIndex 链路不引入（详见 logic.ts 登记表）。
 * - 子菜单无 hover 语义，统一 onTap：
 *   垂直内联模式走手风琴 / 常规展开（share toggleMenuOpen 真源）；
 *   水平 / 折叠模式复用 B1 浮层模式，顶层子菜单单开（.lh-sub-menu__popper 面板 +
 *   内联 fixed 层外拦截层），选叶子或点拦截层后收起。
 * - open-keys 传入（!== undefined）即受控，点击子菜单标题只发 open-change；
 *   未传时组件自持内部展开状态并同步发事件（同 lh-collapse 双模式先例）。
 * - active 为受控契约：点击叶子只发 select，由外层回写 active。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_MENU_DEFAULTS,
  buildMenuViewState,
  closeMenuPopper,
  locateMenuItem,
  resolveMenuOpenKeys,
  toggleMenuPopper,
  toggleSubMenu,
} from './logic'
import type { LhMenuProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhMenuInstance extends AlipayComponentInstance {
  buildViewState(props: LhMenuProps): Record<string, unknown>
  handleRowTap(row: { kind: string; key: string; path: number[]; disabled: boolean }, behavior: 'inline' | 'popper'): void
  applyOpenKeys(props: LhMenuProps, openKeys: string[], key: string, opened: boolean): void
}

export function createLhMenuOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_MENU_DEFAULTS.items },
      mode: { type: String, value: LH_MENU_DEFAULTS.mode },
      collapse: { type: Boolean, value: LH_MENU_DEFAULTS.collapse },
      // 混合类型（string | number）用 type: null（同 lh-dropdown 的 z-index 先例）
      active: { type: null, value: LH_MENU_DEFAULTS.active },
      'open-keys': { type: Array, value: LH_MENU_DEFAULTS.openKeys },
      'unique-opened': { type: Boolean, value: LH_MENU_DEFAULTS.uniqueOpened },
      'z-index': { type: null, value: LH_MENU_DEFAULTS.zIndex },
    },

    data: {
      menuRole: 'menu',
      classes: [] as string[],
      inline: true,
      rows: [] as Array<Record<string, unknown>>,
      popperVisible: false,
      popperRows: [] as Array<Record<string, unknown>>,
      popperStyle: '',
      // 非受控模式的内部展开状态（受控时始终被 props 覆盖，仅作 observers 兜底）
      innerOpenKeys: [] as string[],
    },

    observers: {
      'items, mode, collapse, active, open-keys, unique-opened, z-index': function (this: LhMenuInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMenuProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhMenuInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMenuProps))
      },
    },

    methods: {
      buildViewState(this: LhMenuInstance, props: LhMenuProps) {
        return buildMenuViewState(
          props,
          this.data.innerOpenKeys as string[],
        )
      },
      onRowTap(this: LhMenuInstance, e: AlipayBaseEvent) {
        const index = Number(e.currentTarget?.dataset?.index)
        const rows = this.data.rows as Array<{ kind: string; key: string; path: number[]; disabled: boolean }>
        // 主条行：内联模式为全树扁平行，弹层模式为顶层条目（behavior='popper'）
        this.handleRowTap(rows[index], this.data.inline ? 'inline' : 'popper')
      },
      onPopperRowTap(this: LhMenuInstance, e: AlipayBaseEvent) {
        const index = Number(e.currentTarget?.dataset?.index)
        // 浮层面板内的子菜单标题仍走内联手风琴语义（嵌套展开）
        const popperRows = this.data.popperRows as Array<{
          kind: string
          key: string
          path: number[]
          disabled: boolean
        }>
        this.handleRowTap(popperRows[index], 'inline')
      },
      handleRowTap(this: LhMenuInstance, row, behavior) {
        if (!row || row.disabled) return
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        const openKeys = resolveMenuOpenKeys(props, this.data.innerOpenKeys as string[])

        if (row.kind === 'item') {
          const item = locateMenuItem(props.items, row.path)
          this.triggerEvent('select', { key: row.key, item, path: row.path })
          // 弹层模式下选叶子后收起浮层（openKeys 中移除顶层键）
          if (!this.data.inline) {
            this.applyOpenKeys(props, closeMenuPopper(openKeys, props.items), row.key, false)
          }
          return
        }

        const next =
          behavior === 'inline'
            ? toggleSubMenu(props, this.data.innerOpenKeys as string[], row.key).openKeys
            : toggleMenuPopper(openKeys, row.key)
        this.applyOpenKeys(props, next, row.key, next.includes(row.key))
      },
      applyOpenKeys(this: LhMenuInstance, props: LhMenuProps, openKeys: string[], key: string, opened: boolean) {
        if (props.openKeys !== undefined) {
          // 受控：仅抛事件，由外层决定是否回写 open-keys
          this.triggerEvent('open-change', { openKeys, key, opened })
          return
        }
        // 非受控：落内部状态并重渲染，同步发 open-change
        this.setData(buildMenuViewState(props, openKeys))
        this.triggerEvent('open-change', { openKeys, key, opened })
      },
      onMaskTap(this: LhMenuInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMenuProps
        const openKeys = resolveMenuOpenKeys(props, this.data.innerOpenKeys as string[])
        this.applyOpenKeys(props, closeMenuPopper(openKeys, props.items), '', false)
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMenuOptions())
}
