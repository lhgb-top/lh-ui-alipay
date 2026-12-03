/**
 * lh-navbar 组件逻辑胶水（引 share core/navbar 纯函数）
 *
 * 【契约】与各端 Navbar props 对齐：title / leftText / leftIcon /
 * rightText / rightIcon / bordered / fixed / placeholder；事件
 * left-click / right-click。share 的 resolveNavbarProps（默认值补齐 +
 * placeholder 跟随 fixed）、hasNavbarLeft / hasNavbarRight（左右区渲染
 * 判定）、getNavbarClassNames（根类名）、getNavbarAria（无障碍标签）
 * 是行为与样式真源。
 *
 * 【平台差异登记】
 * - **placeholder 三态**：小程序 Boolean property 不宜用 undefined 编码
 *   「未传」，placeholder 声明 `type: null`，readProps 原样透传 undefined
 *   给 share resolveNavbarProps（`?? fixed` 兜底）；显式传 false 关闭占位。
 * - 图标节点用 iconfont 语义类（`lh-iconfont lh-iconfont--{{name}}`，
 *   与 lh-alert 同款纪律），纯图标左侧按钮的无障碍名称走 share locales
 *   的 ariaLabels.back 兜底（读屏不能只得到「图标」）。
 * - fixed 几何完全由 share styles 的 --fixed 修饰 + `__placeholder` 44px
 *   占位块承载，端上只算「是否渲染占位块」一个布尔。
 */
import {
  getNavbarAria,
  getNavbarClassNames,
  hasNavbarLeft,
  hasNavbarRight,
  resolveNavbarProps,
} from '@lh-ui/share/lib/core/navbar/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhNavbarProps } from './types'

export type { LhNavbarProps } from './types'

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhNavbarViewState {
  [key: string]: unknown
  /** 根类名（lh-navbar + --fixed / --borderless 修饰） */
  classes: string[]
  /** 左侧区是否渲染（文字 / 图标任一） */
  hasLeft: boolean
  /** 右侧区是否渲染 */
  hasRight: boolean
  /** 是否渲染 44px 占位块（fixed 且 placeholder 未关） */
  showPlaceholder: boolean
  /** 无障碍角色（恒 nav） */
  ariaRole: string
  /** 根可达名称（title 优先，否则 share 兜底标识） */
  ariaLabel: string
  /** 纯图标左侧按钮的可达名称（leftText 优先，否则 locales 返回兜底） */
  leftAriaLabel: string
}

/** 纯图标左侧按钮的读屏兜底文案（share locales ariaLabels.back 真源） */
export function getNavbarLeftAriaLabel(props: LhNavbarProps): string {
  return props.leftText || lhlocale.t('ariaLabels.back', '返回')
}

/**
 * 构建根视图状态：根类名 / 左右区渲染判定 / 占位布尔 / aria。
 *
 * 占位：share resolveNavbarProps 的 placeholder 为 `props.placeholder
 * ?? fixed`（显式 false 才关），占位块仅在 fixed 时有意义。
 */
export function createLhNavbarViewState(props: LhNavbarProps): LhNavbarViewState {
  const resolved = resolveNavbarProps(props)
  return {
    classes: getNavbarClassNames({ fixed: resolved.fixed, bordered: resolved.bordered }),
    hasLeft: hasNavbarLeft(props),
    hasRight: hasNavbarRight(props),
    showPlaceholder: !!(resolved.fixed && resolved.placeholder),
    ariaRole: 'nav',
    ariaLabel: getNavbarAria(props.title),
    leftAriaLabel: getNavbarLeftAriaLabel(props),
  }
}
