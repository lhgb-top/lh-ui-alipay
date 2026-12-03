/**
 * lh-tabs 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tabs props 对齐：modelValue / type / closable /
 * addable / tabPosition；事件 input（v-model 通路）/ tab-change / tab-remove /
 * tab-add。share 的 getTabsClassNames（根类名）、resolveActiveName（默认激活页
 * 解析）、getNameAfterRemove（移除页签后的建议激活页）是真源。
 *
 * 【平台差异登记】
 * - 页签数据走 items prop（数据驱动数组）：plus / uniapp 的 tab-pane 插槽子组件
 *   在原生小程序需 relations 联动，端上简化为数据驱动（同 lh-dropdown 先例）；
 *   面板内容仍由默认插槽承载，使用方按 activeName 自行条件渲染。
 * - 键盘导航（方向键 / Home / End / Delete 的 roving tabindex）端上无键盘事件，
 *   不实现（uniapp 也仅 H5 启用，MP 端守卫不进入导航分支）。
 * - share 样式的页签禁用外观走 `:disabled` 伪类（view 无此伪类，ACSS 产物里该
 *   规则不匹配节点）；端上不补自造类名，禁用仅拦截点击（红线 2：不自造类名）。
 */
import {
  getNameAfterRemove,
  getTabAria,
  getTablistAria,
  getTabsClassNames,
  resolveActiveName,
} from '@lh-ui/share/lib/core/tabs/logic'
import type {
  LhTabRecord,
  LhTabsPosition,
  LhTabsType,
} from '@lh-ui/share/lib/core/tabs/types'

/** 页签记录（数据驱动形态：name 必填，label / disabled 可选） */
export interface LhTabsItem {
  /** 页签唯一标识（稳定键） */
  name: string
  /** 页签标题 */
  label: string
  /** 是否禁用 */
  disabled?: boolean
}

/** 标签页组件的属性 */
export interface LhTabsProps {
  /** 当前激活页签的 name（受控 v-model） */
  modelValue: string | undefined
  /** 页签数据（数据驱动形态，替代插槽子组件） */
  items: LhTabsItem[]
  /** 外观：line 线条 / card 卡片 */
  type: LhTabsType
  /** 页签是否可关闭 */
  closable: boolean
  /** 是否显示新增按钮 */
  addable: boolean
  /** 页签位置：top / bottom */
  tabPosition: LhTabsPosition
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_TABS_DEFAULTS: LhTabsProps = {
  modelValue: undefined,
  items: [] as LhTabsItem[],
  type: 'line',
  closable: false,
  addable: false,
  tabPosition: 'top',
}

/** 端侧 items → share LhTabRecord（补齐 disabled 布尔形态） */
function toTabRecords(items: LhTabsItem[]): LhTabRecord[] {
  return items.map((item) => ({
    name: String(item.name ?? ''),
    label: String(item.label ?? ''),
    disabled: item.disabled === true,
  }))
}

/** 根 class 列表（share getTabsClassNames 真源：外观 + 位置修饰） */
export function getTabsClasses(props: LhTabsProps): string[] {
  return getTabsClassNames({ type: props.type, position: props.tabPosition })
}

/** 当前激活页签名（share resolveActiveName 真源：modelValue 无效或禁用时回退首个可用页签） */
export function getActiveTabName(props: LhTabsProps): string | null {
  return resolveActiveName(toTabRecords(props.items), props.modelValue ?? null)
}

/** 内容面板节点 id（AXML 静态 id，兼作页签 aria-controls 关联键） */
const TABS_CONTENT_ID = 'lh-tabs-content'

/** 页签导航的 aria（share getTablistAria 真源，端侧展平）：role=tablist */
export function getTabsNavRole(): string {
  return String(getTablistAria(TABS_CONTENT_ID).role ?? '')
}

/**
 * 预计算页签导航视图（直接喂 setData）：
 * 每项含原始 name / label / disabled / active 与拼接好的 class 字符串与
 * aria 展平字段，模板零计算渲染。lh-tabs__tab--active 为 share styles 的
 * 激活修饰类。页签 aria（share getTabAria 真源）：role=tab +
 * aria-selected + aria-disabled + aria-controls 指向内容面板。
 */
export interface LhTabsNavItem {
  key: string
  name: string
  label: string
  disabled: boolean
  active: boolean
  classes: string
  /** 页签 aria（share getTabAria 真源展平） */
  ariaRole: string
  ariaSelected: boolean
  ariaDisabled: boolean
  ariaControls: string
}

export function buildTabsNav(props: LhTabsProps): LhTabsNavItem[] {
  const activeName = getActiveTabName(props)
  return toTabRecords(props.items).map((record) => {
    const active = record.name === activeName
    const attrs = getTabAria({
      active,
      disabled: record.disabled,
      panelId: TABS_CONTENT_ID,
    })
    return {
      key: record.name,
      name: record.name,
      label: record.label,
      disabled: record.disabled,
      active,
      classes: ['lh-tabs__tab', active && 'lh-tabs__tab--active'].filter(Boolean).join(' '),
      ariaRole: String(attrs.role ?? ''),
      ariaSelected: attrs['aria-selected'] === true,
      ariaDisabled: attrs['aria-disabled'] === true,
      ariaControls: String(attrs['aria-controls'] ?? ''),
    }
  })
}

/**
 * 移除页签后的建议激活页（share getNameAfterRemove 真源）
 * 契约：内部以移除前列表计算（被移除项激活时，优先其右侧最近可用项，否则左侧）
 */
export function getTabNameAfterRemove(props: LhTabsProps, removedName: string): string | null {
  return getNameAfterRemove(toTabRecords(props.items), removedName, getActiveTabName(props) ?? '')
}
