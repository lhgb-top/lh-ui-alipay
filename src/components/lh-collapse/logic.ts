/**
 * lh-collapse 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Collapse 契约对齐：activeNames（受控 v-model，
 * 单值或数组）/ accordion；事件 change。share 的 normalizeActiveKeys
 * （激活键归一）、toggleCollapseKey（手风琴 / 常规切换）、getCollapseItemClassNames
 * （面板项类名）是真源。
 *
 * 【平台差异登记】
 * - share / plus / uniapp 是 Collapse + CollapseItem 双组件（provide/inject 联动），
 *   支付宝原生端无 provide/inject 注册面（同 lh-tabs / lh-dropdown 先例），端上改为
 *   **items 数据驱动单组件**：面板项 { name, title, disabled, content }。
 * - 受控 / 非受控双模式：active-names 由外层持有（!== undefined）即受控——点击头部
 *   只发 change 事件、不落内部状态；未传 active-names 时组件自持 innerActiveKeys，
 *   点击即 setData 更新视图并同步发 change。
 * - 面板内容仅支持纯文本（item.content）；富内容由使用方在组件外按展开态自行
 *   条件渲染（同 lh-tabs 面板内容走默认插槽的端上简化先例）。
 * - 展开动画为 share styles 的 grid-template-rows 0fr/1fr 过渡（--active 类驱动），
 *   无 JS 测高；端上不支持过渡时最终态仍正确。
 * - 键盘 / focus-visible 语义端上无，不实现。
 */
import {
  getCollapseItemClassNames,
  normalizeActiveKeys,
  toggleCollapseKey,
} from '@lh-ui/share/lib/core/collapse/logic'
import type { LhCollapseKey } from '@lh-ui/share/lib/core/collapse/types'

/** 面板项（数据驱动形态：name 必填，title / disabled / content 可选） */
export interface LhCollapseItem {
  /** 面板唯一标识（稳定键，string | number） */
  name: LhCollapseKey
  /** 面板标题 */
  title?: string
  /** 是否禁用（点击守卫 + share --disabled 类） */
  disabled?: boolean
  /** 面板内容（纯文本；复杂内容请在组件外按展开态渲染） */
  content?: string
}

/** 折叠面板组件的属性 */
export interface LhCollapseProps {
  /** 当前展开的面板（受控：单值或数组；undefined 时进入非受控模式） */
  activeNames: LhCollapseKey | LhCollapseKey[] | undefined
  /** 面板数据（数据驱动形态，替代 CollapseItem 插槽子组件） */
  items: LhCollapseItem[]
  /** 手风琴模式：同时只展开一个（允许全收起） */
  accordion: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐（modelValue 端上易名 active-names） */
export const LH_COLLAPSE_DEFAULTS: LhCollapseProps = {
  activeNames: undefined,
  items: [] as LhCollapseItem[],
  accordion: false,
}

/**
 * 生效的展开键集合：
 * 受控（activeNames !== undefined）取 props 归一值（share normalizeActiveKeys 真源），
 * 非受控取组件内部状态。
 */
export function getActiveKeys(
  props: LhCollapseProps,
  innerActiveKeys: LhCollapseKey[] = [],
): LhCollapseKey[] {
  return props.activeNames !== undefined
    ? normalizeActiveKeys(props.activeNames)
    : innerActiveKeys
}

/** 根 class 列表（share styles 仅 lh-collapse 根类，accordion 无对应 BEM 类，不自造） */
export function getCollapseClasses(): string[] {
  return ['lh-collapse']
}

/** setData-ready 的面板项视图（share getCollapseItemClassNames 真源） */
export interface LhCollapseItemView {
  /** a:key 用稳定字符串键（name 可能是 number） */
  key: string
  /** 原始面板标识（事件回传用） */
  name: LhCollapseKey
  /** 面板标题 */
  title: string
  /** 是否禁用 */
  disabled: boolean
  /** 是否展开 */
  expanded: boolean
  /** 面板类名字符串（lh-collapse__item + --active / --disabled） */
  classes: string
  /** 面板内容（纯文本，null/undefined 归一为空串） */
  content: string
  /** 头部 aria（端侧轻量纯函数：role=button + aria-expanded/aria-disabled） */
  ariaRole: string
  ariaExpanded: boolean
  ariaDisabled: boolean
}

/**
 * 预计算面板项视图（直接喂 setData）：
 * 展开态由 getActiveKeys 解析，类名由 share getCollapseItemClassNames 产出，
 * 模板零计算渲染。
 */
export function buildCollapseItems(
  props: LhCollapseProps,
  innerActiveKeys: LhCollapseKey[] = [],
): LhCollapseItemView[] {
  const activeKeys = getActiveKeys(props, innerActiveKeys)
  return props.items.map((item) => {
    const disabled = item.disabled === true
    const expanded = activeKeys.includes(item.name)
    return {
      key: String(item.name),
      name: item.name,
      title: String(item.title ?? ''),
      disabled,
      expanded,
      classes: getCollapseItemClassNames({ active: expanded, disabled }).join(' '),
      content: item.content === undefined || item.content === null ? '' : String(item.content),
      ariaRole: 'button',
      ariaExpanded: expanded,
      ariaDisabled: disabled,
    }
  })
}

/** 切换面板的结果（share toggleCollapseKey 真源） */
export interface LhCollapseToggleResult {
  /** 切换后的展开键集合 */
  activeKeys: LhCollapseKey[]
  /** 被切换面板的新展开态 */
  expanded: boolean
}

/**
 * 切换指定面板（share toggleCollapseKey 真源）：
 * 手风琴：再次点击收起，至多展开一个；常规：数组增删。
 * 受控 / 非受控都走此计算，是否落内部状态由 lh-collapse.ts 按受控模式决定。
 */
export function toggleCollapseItem(
  props: LhCollapseProps,
  innerActiveKeys: LhCollapseKey[] | undefined,
  name: LhCollapseKey,
): LhCollapseToggleResult {
  const activeKeys = toggleCollapseKey(getActiveKeys(props, innerActiveKeys ?? []), name, props.accordion)
  return { activeKeys, expanded: activeKeys.includes(name) }
}

/** buildViewState：setData-ready 的完整视图状态（类名 + 面板项 + 内部键快照） */
export function buildCollapseViewState(
  props: LhCollapseProps,
  innerActiveKeys: LhCollapseKey[] = [],
) {
  return {
    classes: getCollapseClasses(),
    panels: buildCollapseItems(props, innerActiveKeys),
    innerActiveKeys: getActiveKeys(props, innerActiveKeys),
  }
}
