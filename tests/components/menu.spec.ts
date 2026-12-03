/**
 * lh-menu 逻辑层单测（share core menu 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_MENU_DEFAULTS,
  buildMenuBarRows,
  buildMenuRows,
  buildMenuViewState,
  closeMenuPopper,
  getMenuAriaRole,
  getMenuClasses,
  getPopperPanelItems,
  getPopperStyleText,
  indentStyleOf,
  locateMenuItem,
  resolveMenuKey,
  resolveMenuOpenKeys,
  toggleMenuPopper,
  toggleSubMenu,
} from '../../src/components/lh-menu/logic'
import type { LhMenuItem, LhMenuProps, LhMenuRowView } from '../../src/components/lh-menu/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const items: LhMenuItem[] = [
  { key: 'new', label: '新增' },
  { key: 'edit', label: '编辑', disabled: true },
  {
    key: 'more',
    label: '更多',
    children: [
      { key: 'import', label: '导入' },
      { key: 'export', label: '导出', children: [{ key: 'pdf', label: '导出 PDF' }] },
    ],
  },
  { label: '末项无 key' },
]

const base: LhMenuProps = { ...LH_MENU_DEFAULTS, items }

describe('lh-menu logic', () => {
  it('默认值与 LH_MENU_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_MENU_DEFAULTS.mode).toBe('vertical')
    expect(LH_MENU_DEFAULTS.collapse).toBe(false)
    expect(LH_MENU_DEFAULTS.active).toBeUndefined()
    expect(LH_MENU_DEFAULTS.openKeys).toBeUndefined()
    expect(LH_MENU_DEFAULTS.uniqueOpened).toBe(false)
    expect(LH_MENU_DEFAULTS.items).toEqual([])
  })

  it('根类名挂模式与 collapse 修饰（share getMenuClassNames 真源）', () => {
    expect(getMenuClasses({ ...base, mode: 'vertical' })).toEqual(['lh-menu', 'lh-menu--vertical'])
    expect(getMenuClasses({ ...base, mode: 'horizontal' })).toContain('lh-menu--horizontal')
    expect(getMenuClasses({ ...base, collapse: true })).toContain('lh-menu--collapse')
  })

  it('容器 role 来自 share getMenuAria（getMenuAriaRole 真源）', () => {
    expect(getMenuAriaRole()).toBe('menu')
  })

  it('resolveMenuKey：显式 key 优先，缺省回退索引路径', () => {
    expect(resolveMenuKey({ label: 'a' }, [2])).toBe('2')
    expect(resolveMenuKey({ label: 'a' }, [1, 0])).toBe('1-0')
    expect(resolveMenuKey({ label: 'a', key: 'x' }, [1, 0])).toBe('x')
    expect(resolveMenuKey({ label: 'a', key: 7 }, [1])).toBe('7')
  })

  it('内联模式：收起态只有顶层行，展开后子孙行递归拼接（扁平行视图）', () => {
    const rows = buildMenuRows(items, [], undefined)
    expect(rows.map((row) => row.key)).toEqual(['new', 'edit', 'more', '3'])
    expect(rows.every((row) => row.indentStyle === '')).toBe(true)

    // 展开 more（其下还有未展开的 export）
    const opened = buildMenuRows(items, ['more'], undefined)
    expect(opened.map((row) => row.key)).toEqual(['new', 'edit', 'more', 'import', 'export', '3'])
    expect(opened[3].indentStyle).toContain('16px')

    // 二级子菜单 export 展开后 pdf 行出现
    const deep = buildMenuRows(items, ['more', 'export'], undefined)
    expect(deep.map((row) => row.key)).toEqual(['new', 'edit', 'more', 'import', 'export', 'pdf', '3'])
    expect(deep[5].indentStyle).toContain('32px')
    expect(indentStyleOf(0)).toBe('')
  })

  it('行类型与类名（share getMenuItemClassNames / getSubMenuClassNames 真源）', () => {
    const rows = buildMenuRows(items, ['more'], undefined)
    expect(rows[0].kind).toBe('item')
    expect(rows[0].classes).toBe('lh-menu-item')
    expect(rows[1].classes).toBe('lh-menu-item lh-menu-item--disabled')
    // 子菜单标题行携带 lh-sub-menu__title（share styles 的标题样式载体）
    expect(rows[2].kind).toBe('submenu')
    expect(rows[2].classes).toContain('lh-sub-menu')
    expect(rows[2].classes).toContain('lh-sub-menu--opened')
    expect(rows[2].classes).toContain('lh-sub-menu__title')
    // 未展开的二级子菜单无 --opened
    expect(rows[4].classes).not.toContain('lh-sub-menu--opened')
  })

  it('aria 属性来自 share get*Aria（role / aria-expanded / aria-disabled）', () => {
    const rows = buildMenuRows(items, ['more'], undefined)
    expect(rows[0].role).toBe('menuitem')
    expect(rows[0].ariaExpanded).toBe(false)
    expect(rows[0].ariaLabel).toBe('')

    expect(rows[2].ariaExpanded).toBe(true)
    expect(rows[2].ariaDisabled).toBe(false)
    // aria-label 走 share locale 的 menu.submenuLabel
    expect(rows[2].ariaLabel).toContain('更多')

    const disabledRows = buildMenuRows([{ label: '禁用子菜单', disabled: true, children: [{ label: '子' }] }], ['k'], undefined)
    expect(disabledRows[0].ariaDisabled).toBe(true)
    expect(disabledRows[0].classes).toContain('lh-sub-menu--disabled')
  })

  it('禁用子菜单即便键在 openKeys 中也不展开（点击守卫同源）', () => {
    const rows = buildMenuRows(
      [{ label: '禁用', disabled: true, children: [{ label: '子' }] }],
      ['0'],
      undefined,
    )
    expect(rows).toHaveLength(1)
    expect(rows[0].opened).toBe(false)
  })

  it('active：叶子命中挂 --active；子菜单子孙命中挂 --active', () => {
    const rows = buildMenuRows(items, ['more'], 'import')
    expect(rows[0].classes).not.toContain('lh-menu-item--active')
    expect(rows[3].classes).toContain('lh-menu-item--active')
    expect(rows[2].active).toBe(true)
    expect(rows[2].classes).toContain('lh-sub-menu--active')
  })

  it('toggleSubMenu：常规增删 / 手风琴单开（share toggleMenuOpen 真源）', () => {
    expect(toggleSubMenu({ ...base }, [], 'more')).toEqual({ openKeys: ['more'], opened: true })
    expect(toggleSubMenu({ ...base }, ['more'], 'more').openKeys).toEqual([])
    expect(toggleSubMenu({ ...base, uniqueOpened: true }, ['more'], 'export').openKeys).toEqual(['export'])
    expect(toggleSubMenu({ ...base, uniqueOpened: true }, ['export'], 'export').openKeys).toEqual([])
  })

  it('受控模式：resolveMenuOpenKeys 取 props 值（内部状态不参与）', () => {
    expect(resolveMenuOpenKeys({ ...base, openKeys: ['more'] }, ['export'])).toEqual(['more'])
    expect(resolveMenuOpenKeys({ ...base }, ['export'])).toEqual(['export'])
  })

  it('弹层模式：buildMenuBarRows 只有顶层行', () => {
    const rows = buildMenuBarRows(items, ['more'], undefined)
    expect(rows.map((row) => row.key)).toEqual(['new', 'edit', 'more', '3'])
    // 弹层模式顶层子菜单标题无缩进（share --collapse/--horizontal 样式居中）
    expect(rows[2].indentStyle).toBe('')
  })

  it('弹层模式：toggleMenuPopper 单开（再点收起、切换顶层自动换开）', () => {
    expect(toggleMenuPopper([], 'more')).toEqual(['more'])
    expect(toggleMenuPopper(['more'], 'more')).toEqual([])
    // 嵌套展开键不影响顶层单开判定，切换顶层直接替换
    expect(toggleMenuPopper(['more', 'export'], 'del-x')).toEqual(['del-x'])
  })

  it('弹层模式：closeMenuPopper 移除顶层键、保留嵌套展开记忆', () => {
    const next = closeMenuPopper(['more', 'export'], items)
    expect(next).toEqual(['export'])
  })

  it('弹层模式：getPopperPanelItems 返回当前打开顶层子菜单的子孙树', () => {
    expect(getPopperPanelItems(items, ['more'])).toEqual(items[2].children)
    expect(getPopperPanelItems(items, ['new'])).toBeNull()
    expect(getPopperPanelItems(items, [])).toBeNull()
  })

  it('弹层 z-index：props > 全局配置（getPopperStyleText）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getPopperStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getPopperStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('locateMenuItem：按索引路径回查原始项（事件回传用）', () => {
    expect(locateMenuItem(items, [2, 1])).toEqual(items[2].children![1])
    expect(locateMenuItem(items, [2, 1, 0])).toEqual(items[2].children![1].children![0])
    expect(locateMenuItem(items, [9])).toBeUndefined()
    expect(locateMenuItem(items, [1, 0])).toBeUndefined()
  })

  it('buildMenuViewState：内联形态 / 弹层形态切面（setData-ready）', () => {
    const inline = buildMenuViewState({ ...base }, ['more'])
    expect(inline.inline).toBe(true)
    expect(inline.menuRole).toBe('menu')
    expect(inline.classes).toEqual(['lh-menu', 'lh-menu--vertical'])
    expect(inline.rows.map((row: { key: string }) => row.key)).toEqual([
      'new',
      'edit',
      'more',
      'import',
      'export',
      '3',
    ])
    expect(inline.popperVisible).toBe(false)
    expect(inline.innerOpenKeys).toEqual(['more'])

    const popper = buildMenuViewState({ ...base, mode: 'horizontal' }, ['more'])
    expect(popper.inline).toBe(false)
    expect(popper.popperVisible).toBe(true)
    expect(popper.rows).toHaveLength(4)
    expect(popper.popperRows.map((row: { key: string }) => row.key)).toEqual(['import', 'export'])
    expect(popper.innerOpenKeys).toEqual(['more'])

    // 受控 open-keys 时内部状态快照跟随 props
    expect(
      buildMenuViewState({ ...base, openKeys: ['more'] }, [])['innerOpenKeys'],
    ).toEqual(['more'])
  })

  it('纯数据形态：行视图可序列化喂 setData（无函数 / 无 Date）', () => {
    const rows = buildMenuViewState({ ...base }, ['more']).rows as LhMenuRowView[]
    rows.forEach((row) => {
      expect(typeof row.label).toBe('string')
      expect(typeof row.classes).toBe('string')
      expect(['string', 'number']).toContain(typeof row.key)
      expect(Array.isArray(row.path)).toBe(true)
      row.path.forEach((index) => expect(typeof index).toBe('number'))
    })
  })
})
