/**
 * lh-menu 组件逻辑胶水（引 share core menu 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Menu 对齐：mode（horizontal / vertical）、collapse、
 * active（激活项）、open-keys（受控展开键集合）、unique-opened（手风琴）；
 * 事件 select / open-change。share 的 getMenuClassNames（根类名 + 模式修饰）、
 * getMenuItemClassNames（叶子项）、getSubMenuClassNames（子菜单）、toggleMenuOpen /
 * isMenuOpen（手风琴 / 常规切换）与 get*Aria 属性包是真源。
 *
 * 【平台差异登记】（与 wxapp / uniapp 翻译后的端上简化）
 * - **键盘导航不实现**（小程序无键盘事件）：share 的 moveMenuFocus(items, el, dir)
 *   是操作 DOM tabIndex 的外壳且已标 @deprecated，端上**弃用该函数、不落图**；
 *   由此 getNextListIndex 链路（core/shared/keyboard）同样不引入。
 * - 子菜单展开无 hover 语义，统一 onTap **手风琴 / 常规切换**（share toggleMenuOpen
 *   真源）：常规模式点击增删键、unique-opened 时至多一个子级展开。
 * - 垂直内联模式（mode=vertical 且非 collapse）把整棵树**扁平化成行视图**
 *   （AXML 无递归模板，DOM 嵌套的缩进由 share styles 的
 *   `.lh-sub-menu__inline-content .lh-sub-menu__title` 后代选择器承载；
 *   扁平后该选择器不匹配，改用行级内联 padding-left 补偿，padding-left 是
 *   物理属性，规避内联样式里 padding-inline-start 的端上兼容风险）。
 *   share 的 `.lh-sub-menu__inline` grid-template-rows 0fr/1fr 展开动画依赖
 *   嵌套 DOM，扁平渲染下退化为行级显隐（最终态正确，动画不保留）。
 * - 水平 / 折叠模式复用 B1 浮层模式：顶层子菜单点击后渲染 `.lh-sub-menu__popper`
 *   面板（share 类，自带 z-index），浮层内子孙行继续扁平化渲染；层外拦截层是
 *   share 无对应 BEM 的结构性元素，用内联 fixed 定位实现（同 lh-dropdown 先例）。
 *   该模式下顶层子菜单**单开**（再点收起，切换到另一个顶层子菜单自动收起旧的）。
 * - 数据驱动 items（label / key / disabled / children）：替代 plus / uniapp 的
 *   MenuItem / SubMenu / MenuItemGroup 插槽子组件（原生端无 provide/inject 注册面，
 *   同 lh-tabs / lh-dropdown 先例）；share 的分组类（lh-menu-item-group*）端上
 *   不落图（数据驱动形态下无分组语义）。
 * - 受控 / 非受控双模式：open-keys 传入（!== undefined）即受控——点击子菜单标题
 *   只发 open-change 事件、不落内部状态；未传时组件自持 innerOpenKeys。
 * - dragOver / hover / focus-visible 等 H5 语义端上不存在，不实现。
 */
import {
  getMenuAria,
  getMenuClassNames,
  getMenuItemAria,
  getMenuItemClassNames,
  getSubMenuAria,
  getSubMenuClassNames,
  isMenuOpen,
  toggleMenuOpen,
} from '@lh-ui/share/lib/core/menu/logic'
import type { LhMenuMode } from '@lh-ui/share/lib/core/menu/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'

/** 菜单项（数据驱动形态：label 必填，key 缺省回退索引路径） */
export interface LhMenuItem {
  /** 唯一标识（string | number；未传时回退索引路径，如 '0-1'） */
  key?: string | number
  /** 菜单文案 */
  label: string
  /** 是否禁用 */
  disabled?: boolean
  /** 子菜单（非空数组即为子菜单） */
  children?: LhMenuItem[]
}

/** 菜单组件的属性 */
export interface LhMenuProps {
  /** 菜单数据（数据驱动形态） */
  items: LhMenuItem[]
  /** 布局模式（horizontal：水平栏 + 浮层面板；vertical：垂直内联手风琴） */
  mode: LhMenuMode
  /** 是否折叠（垂直时变窄条，子菜单改浮层面板） */
  collapse: boolean
  /** 激活项 key（受控：点击只发 select，由外层回写） */
  active: string | number | undefined
  /** 展开的子菜单键集合（受控；undefined 时进入非受控模式） */
  openKeys: string[] | undefined
  /** 手风琴：同时只展开一个子菜单（允许全收起） */
  uniqueOpened: boolean
  /** 浮层面板层级（未设置走全局配置兜底） */
  zIndex: number | undefined
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_MENU_DEFAULTS: LhMenuProps = {
  items: [] as LhMenuItem[],
  mode: 'vertical',
  collapse: false,
  active: undefined,
  openKeys: undefined,
  uniqueOpened: false,
  zIndex: undefined,
}

/** 扁平化后每缩进一层补偿的内联 padding（px，对齐 share 内联嵌套 +16px 口径） */
const INDENT_STEP_PX = 16

/** 条目的稳定键：显式 key 优先，否则回退索引路径（如 '0-1'） */
export function resolveMenuKey(item: LhMenuItem, indexPath: number[]): string {
  const key = item.key
  return key !== undefined && key !== null && key !== '' ? String(key) : indexPath.join('-')
}

/**
 * 生效的展开键集合：
 * 受控（openKeys !== undefined）取 props 值，非受控取组件内部状态。
 */
export function resolveMenuOpenKeys(props: LhMenuProps, innerOpenKeys: string[] = []): string[] {
  return props.openKeys !== undefined ? props.openKeys : innerOpenKeys
}

/** 菜单容器 class 列表（share getMenuClassNames 真源：模式 + collapse 修饰） */
export function getMenuClasses(props: LhMenuProps): string[] {
  return getMenuClassNames({ mode: props.mode, collapse: props.collapse })
}

/** 菜单容器的 role（share getMenuAria 真源） */
export function getMenuAriaRole(): string {
  return String(getMenuAria().role)
}

/** 行级缩进内联样式（level 0 无缩进；物理属性 padding-left，规避内联逻辑属性风险） */
export function indentStyleOf(level: number): string {
  if (level <= 0) return ''
  return `padding-left: calc(var(--lh-menu-item-padding, 20px) + ${level * INDENT_STEP_PX}px);`
}

/** 子树中是否含激活叶子（submenu 标题的 --active 修饰依据，plus 同款语义） */
function containsActiveKey(items: LhMenuItem[], activeKey: string, indexPath: number[]): boolean {
  return items.some((item, index) => {
    const path = [...indexPath, index]
    const key = resolveMenuKey(item, path)
    const children = item.children ?? []
    return key === activeKey || (children.length > 0 && containsActiveKey(children, activeKey, path))
  })
}

/**
 * setData-ready 的菜单行视图（直接喂 a:for）：
 * 叶子项与子菜单标题统一成行，子菜单展开时子孙行按 level 递归拼接（不可见时整枝剪除）。
 * 类名真源为 share getMenuItemClassNames / getSubMenuClassNames，子菜单标题行
 * 补 `lh-sub-menu__title`（share styles 存在的类，标题样式载体）。
 */
export interface LhMenuRowView {
  /** a:key 用：索引路径拼接，保证同批渲染唯一 */
  rowKey: string
  /** 'item' 叶子项 / 'submenu' 子菜单标题 */
  kind: 'item' | 'submenu'
  /** 业务键（选择 / 展开标识，resolveMenuKey 产出） */
  key: string
  /** 菜单文案 */
  label: string
  /** 缩进层级 */
  level: number
  /** 索引路径（回查原始 item 用） */
  path: number[]
  /** 缩进内联样式 */
  indentStyle: string
  /** 是否禁用 */
  disabled: boolean
  /** 是否激活（叶子=自身命中 active；子菜单=子孙命中 active） */
  active: boolean
  /** 子菜单是否展开 */
  opened: boolean
  /** 类名字符串 */
  classes: string
  /** aria role（share get*Aria 真源） */
  role: string
  /** aria-expanded（仅子菜单） */
  ariaExpanded: boolean
  /** aria-disabled */
  ariaDisabled: boolean
  /** aria-label（share locale 的 menu.submenuLabel，仅子菜单） */
  ariaLabel: string
}

/** 把 items 树扁平化成行视图（openKeys 控制剪枝，activeKey 控制激活态） */
export function buildMenuRows(
  items: LhMenuItem[],
  openKeys: string[],
  activeKey: string | undefined,
  indexPath: number[] = [],
  level: number = 0,
): LhMenuRowView[] {
  const rows: LhMenuRowView[] = []
  items.forEach((item, index) => {
    const path = [...indexPath, index]
    const key = resolveMenuKey(item, path)
    const disabled = item.disabled === true
    const children = item.children ?? []
    const label = String(item.label ?? '')

    if (children.length === 0) {
      const isActive = activeKey !== undefined && key === activeKey
      const aria = getMenuItemAria({ disabled })
      rows.push({
        rowKey: path.join('-'),
        kind: 'item',
        key,
        label,
        level,
        path,
        indentStyle: indentStyleOf(level),
        disabled,
        active: isActive,
        opened: false,
        classes: getMenuItemClassNames({ active: isActive, disabled }).join(' '),
        role: String(aria.role ?? 'menuitem'),
        ariaExpanded: false,
        ariaDisabled: aria['aria-disabled'] === true,
        ariaLabel: '',
      })
      return
    }

    const opened = isMenuOpen(openKeys, key) && !disabled
    const active = containsActiveKey(children, activeKey ?? '', path)
    const aria = getSubMenuAria({ opened, disabled })
    rows.push({
      rowKey: path.join('-'),
      kind: 'submenu',
      key,
      label,
      level,
      path,
      indentStyle: indentStyleOf(level),
      disabled,
      active,
      opened,
      // share styles 的标题样式在 .lh-sub-menu__title 上，子菜单行需同时携带两个类
      classes: [...getSubMenuClassNames({ active, disabled, opened }), 'lh-sub-menu__title'].join(' '),
      role: String(aria.role ?? 'menuitem'),
      ariaExpanded: aria['aria-expanded'] === true,
      ariaDisabled: aria['aria-disabled'] === true,
      ariaLabel: lhlocale.t('menu.submenuLabel', { title: label }),
    })
    if (opened) {
      rows.push(...buildMenuRows(children, openKeys, activeKey, path, level + 1))
    }
  })
  return rows
}

/** 弹层模式（horizontal / collapse）的主条行：仅顶层条目（叶子 + 子菜单标题） */
export function buildMenuBarRows(
  items: LhMenuItem[],
  openKeys: string[],
  activeKey: string | undefined,
): LhMenuRowView[] {
  return buildMenuRows(items, openKeys, activeKey).filter((row) => row.level === 0)
}

/**
 * 弹层模式下当前打开的顶层子菜单的子孙树（未开返回 null）。
 * 浮层模式顶层单开，至多一个命中。
 */
export function getPopperPanelItems(items: LhMenuItem[], openKeys: string[]): LhMenuItem[] | null {
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index]
    const children = item.children ?? []
    if (children.length > 0 && isMenuOpen(openKeys, resolveMenuKey(item, [index]))) {
      return children
    }
  }
  return null
}

/** 弹层模式顶层子菜单切换：单开（再次点击收起） */
export function toggleMenuPopper(openKeys: string[], key: string): string[] {
  return openKeys.includes(key) ? [] : [key]
}

/** 关闭弹层：从展开键集合中移除全部顶层键（嵌套子菜单的展开记忆保留） */
export function closeMenuPopper(openKeys: string[], items: LhMenuItem[]): string[] {
  const topLevelKeys = items.map((item, index) => resolveMenuKey(item, [index]))
  return openKeys.filter((key) => !topLevelKeys.includes(key))
}

/** 内联模式子菜单切换结果（share toggleMenuOpen 真源） */
export interface LhMenuToggleResult {
  /** 切换后的展开键集合 */
  openKeys: string[]
  /** 被切换子菜单的新展开态 */
  opened: boolean
}

/**
 * 内联模式子菜单切换（share toggleMenuOpen 真源）：
 * 手风琴：再次点击收起，至多展开一个；常规：数组增删。
 * 受控 / 非受控都走此计算，是否落内部状态由 lh-menu.ts 按受控模式决定。
 */
export function toggleSubMenu(
  props: LhMenuProps,
  innerOpenKeys: string[],
  key: string,
): LhMenuToggleResult {
  const openKeys = toggleMenuOpen(resolveMenuOpenKeys(props, innerOpenKeys), key, props.uniqueOpened)
  return { openKeys, opened: openKeys.includes(key) }
}

/**
 * 浮层面板内联样式：
 * - z-index 优先级 props > 全局配置（getLhConfig().zIndex）
 * - 方位为 CSS 预设（无 DOM 测量，平台差异登记 R8）：水平栏下面板贴顶 56px
 *   （--lh-menu-height 默认值口径）；折叠条模式贴左 64px（--lh-menu-collapse-width
 *   默认值口径）再下移 8px。精确 rect 定位留待 SelectorQuery 增强。
 */
export function getPopperStyleText(props: LhMenuProps): string {
  const zIndex = props.zIndex !== undefined ? props.zIndex : getLhConfig().zIndex
  const position = props.collapse ? 'left: 64px; top: 8px;' : 'top: 56px;'
  return `${position}${zIndex === undefined ? '' : `z-index: ${zIndex};`}`
}

/** 按索引路径回查原始菜单项（事件回传原 item 用） */
export function locateMenuItem(items: LhMenuItem[], path: number[]): LhMenuItem | undefined {
  let level: LhMenuItem[] | undefined = items
  let item: LhMenuItem | undefined
  for (const index of path) {
    if (!level || index < 0 || index >= level.length) return undefined
    item = level[index]
    level = item.children
  }
  return item
}

/** buildViewState：setData-ready 的完整视图状态（内联 / 弹层两种渲染形态） */
export function buildMenuViewState(props: LhMenuProps, innerOpenKeys: string[] = []) {
  const items = props.items ?? []
  const openKeys = resolveMenuOpenKeys(props, innerOpenKeys)
  const activeKey =
    props.active !== undefined && props.active !== null && props.active !== '' ? String(props.active) : undefined
  const inline = props.mode === 'vertical' && !props.collapse
  const panelItems = inline ? null : getPopperPanelItems(items, openKeys)

  return {
    menuRole: getMenuAriaRole(),
    classes: getMenuClasses(props),
    /** true=垂直内联扁平行；false=水平栏 / 折叠条 + 浮层面板 */
    inline,
    rows: inline ? buildMenuRows(items, openKeys, activeKey) : buildMenuBarRows(items, openKeys, activeKey),
    popperVisible: panelItems !== null,
    popperRows: panelItems ? buildMenuRows(panelItems, openKeys, activeKey) : [],
    popperStyle: getPopperStyleText(props),
    innerOpenKeys: openKeys,
  }
}
