/**
 * lh-tabbar 组件类型（消费 share core/tabbar 契约）
 *
 * 应用级底部导航：激活项下标（受控 modelValue）、角标（数字溢出 99+ /
 * 圆点）。不集成路由（按 DEV-F1 先例，只抛 select + 文档给导航写法）。
 */

/** 单个标签项（与 share LhTabbarItem 同构） */
export interface LhTabbarItem {
  /** 标签文案 */
  text: string
  /** 图标名 */
  icon?: string
  /** 激活态图标名（不传则用 icon） */
  activeIcon?: string
  /** 圆点提示（与 badge 互斥：badge 优先） */
  dot?: boolean
  /** 数字角标（>99 显示 99+；dot 为 true 时 badge 优先） */
  badge?: number | true
  /** 禁用该项 */
  disabled?: boolean
}

/** Tabbar Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhTabbarProps {
  /** 激活项下标（受控） */
  modelValue?: number
  /** 标签项列表 */
  items?: LhTabbarItem[]
  /** 固定底部（默认 true） */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认 true） */
  placeholder?: boolean
  /** 底部安全区留白（默认 true，同 floating-panel 口径） */
  safeAreaInsetBottom?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * fixed / placeholder / safeAreaInsetBottom 与 share 的
 * LH_TABBAR_DEFAULTS 逐键同值（spec 反向断言）；modelValue 为受控三态
 * 键（undefined = 未传，share clampTabbarIndex 归零），端侧常量恒
 * undefined，registry 扫描按「未设置哨兵」跳过比较。
 */
export const LH_TABBAR_DEFAULTS: Required<
  Pick<LhTabbarProps, 'fixed' | 'placeholder' | 'safeAreaInsetBottom'>
> &
  Pick<LhTabbarProps, 'modelValue' | 'items'> = {
  modelValue: undefined,
  items: [] as LhTabbarItem[],
  fixed: true,
  placeholder: true,
  safeAreaInsetBottom: true,
}
