/**
 * lh-tabbar 组件逻辑胶水（引 share core/tabbar 纯函数）
 *
 * 【契约】与各端 Tabbar props 对齐：modelValue（激活下标，受控） /
 * items（数据驱动）/ fixed / placeholder / safeAreaInsetBottom；
 * 事件 select（detail { index }，AXML 可绑定的切换通道）+
 * update:modelValue（受控回写，AXML 不可绑定，见组件头注释）。
 * share 的 clampTabbarIndex（越界钳制）、formatTabbarBadge（角标
 * 99+ / 圆点格式化）、normalizeTabbarItems、类名与 aria 函数是行为真源。
 *
 * 【平台差异登记】
 * - **update:modelValue 绑定限制**：AXML 无法以 `on` + 驼峰形绑定带冒号
 *   事件名（本仓既有登记，见 lh-floating-panel / lh-autocomplete 头注释），
 *   组件层仍 triggerEvent('update:modelValue') 保证六端事件名契约，
 *   并同时抛 `select`（detail { index }）作为 AXML 可绑定的等价回写
 *   通道——**本端使用方推荐绑定 onSelect** 回写 model-value。
 * - 角标 / 圆点为 view 自绘节点（share styles 的 `__badge` /
 *   `__dot` 绝对定位形态），share formatTabbarBadge 的 'dot' 标记
 *   映射为圆点节点（showDot），数字串映射为角标节点（showBadge）。
 * - 图标走 iconfont 语义类，激活态图标优先 activeIcon（回退 icon）。
 */
import {
  clampTabbarIndex,
  formatTabbarBadge,
  getTabbarClassNames,
  getTabbarItemAria,
  getTabbarItemClassNames,
  normalizeTabbarItems,
  resolveTabbarProps,
} from '@lh-ui/share/lib/core/tabbar/logic'
import type { LhTabbarItem, LhTabbarProps } from './types'

export type { LhTabbarItem, LhTabbarProps } from './types'

/** 视图项（直接喂 setData：模板零计算渲染） */
export interface LhTabbarViewItem {
  /** 稳定键（下标本轮渲染，供 a:key） */
  key: string
  /** 标签文案 */
  text: string
  /** 当前态图标名（激活取 activeIcon 回退 icon） */
  icon: string
  /** 角标格式化结果（'' | 'dot' | '99+' | 数字串） */
  badge: string
  /** 是否渲染数字角标节点 */
  showBadge: boolean
  /** 是否渲染圆点节点 */
  showDot: boolean
  /** 禁用 */
  disabled: boolean
  /** 激活态 */
  active: boolean
  /** 项级类名（share getTabbarItemClassNames 真源） */
  classes: string
  /** 项级无障碍标签（share getTabbarItemAria 真源） */
  aria: string
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhTabbarViewState {
  [key: string]: unknown
  /** 根类名（lh-tabbar + --fixed / --safe-area 修饰） */
  classes: string[]
  /** 视图项（预计算，直接喂 a:for） */
  items: LhTabbarViewItem[]
  /** 钳制后的激活下标 */
  activeIndex: number
  /** 是否渲染 50px 占位块 */
  showPlaceholder: boolean
  /** 无障碍角色（恒 tablist） */
  ariaRole: string
}

/**
 * 预计算视图项（直接喂 setData）：
 * 激活下标走 share clampTabbarIndex 钳制（越界 / 负值 / 非整数归零），
 * 角标走 share formatTabbarBadge（'dot' 标记拆为圆点节点，数字串为
 * 角标节点），图标激活态优先 activeIcon。
 */
export function buildTabbarViewItems(props: LhTabbarProps): LhTabbarViewItem[] {
  const items = normalizeTabbarItems(props.items)
  const activeIndex = clampTabbarIndex(props.modelValue, items.length)
  return items.map((item: LhTabbarItem, index: number) => {
    const active = index === activeIndex
    const badge = formatTabbarBadge(item.badge, item.dot)
    return {
      key: `tab-${index}`,
      text: String(item.text ?? ''),
      icon: active
        ? String(item.activeIcon || item.icon || '')
        : String(item.icon || ''),
      badge,
      showBadge: badge !== '' && badge !== 'dot',
      showDot: badge === 'dot',
      disabled: item.disabled === true,
      active,
      classes: getTabbarItemClassNames({ active, disabled: item.disabled === true }).join(' '),
      aria: getTabbarItemAria(item, index, active),
    }
  })
}

/**
 * 构建根视图状态：根类名 / 视图项 / 激活下标 / 占位布尔。
 *
 * 占位：share resolveTabbarProps 的 fixed / placeholder 默认均 true，
 * 占位块 = fixed && placeholder（share styles 的 `__placeholder` 50px）。
 */
export function createLhTabbarViewState(props: LhTabbarProps): LhTabbarViewState {
  const resolved = resolveTabbarProps(props)
  return {
    classes: getTabbarClassNames({
      fixed: resolved.fixed,
      safeAreaInsetBottom: resolved.safeAreaInsetBottom,
    }),
    items: buildTabbarViewItems(props),
    activeIndex: clampTabbarIndex(props.modelValue, normalizeTabbarItems(props.items).length),
    showPlaceholder: resolved.fixed && resolved.placeholder,
    ariaRole: 'tablist',
  }
}
