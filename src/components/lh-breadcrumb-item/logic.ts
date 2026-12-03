/**
 * lh-breadcrumb-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 BreadcrumbItem props 对齐：to；支付宝端
 * 独立使用追加 label 与位置参数 separator / index / isLast / isHidden /
 * ellipsisBefore（wxapp 由容器 relations 下发，本端为声明式 props，
 * 见 ts 层头注释）。share 的 getBreadcrumbItemClassNames 是类名计算真源。
 */
import {
  getBreadcrumbItemAria,
  getBreadcrumbItemClassNames,
} from '@lh-ui/share/lib/core/breadcrumb/logic'

/** breadcrumb-item 组件的属性 */
export interface LhBreadcrumbItemProps {
  /** 项文案（默认插槽的回退文案） */
  label: string
  /** 跳转地址（非末项且非空时渲染为链接） */
  to: string
  /** 分隔符（容器默认 '/';非末项渲染） */
  separator: string
  /** 项序号（click 事件回参用） */
  index: number
  /** 是否末项（当前页，渲染为文本） */
  isLast: boolean
  /** 折叠时隐藏（a:if 跳过渲染） */
  isHidden: boolean
  /** 折叠省略号渲染于本项之前 */
  ellipsisBefore: boolean
}

/** 默认值与 wxapp 的 LH_BREADCRUMB_ITEM_DEFAULTS + LH_BREADCRUMB_ITEM_POSITION_DEFAULTS 合并对齐 */
export const LH_BREADCRUMB_ITEM_DEFAULTS: LhBreadcrumbItemProps = {
  label: '',
  to: '',
  separator: '/',
  index: -1,
  isLast: true,
  isHidden: false,
  ellipsisBefore: false,
}

/** 是否渲染为链接（to 非空且非末项） */
export function isBreadcrumbLink(props: Pick<LhBreadcrumbItemProps, 'to' | 'isLast'>): boolean {
  return Boolean(props.to) && !props.isLast
}

/** 项 class 列表（share getBreadcrumbItemClassNames 真源） */
export function getBreadcrumbItemClasses(
  props: Pick<LhBreadcrumbItemProps, 'to' | 'isLast'>,
): string[] {
  return getBreadcrumbItemClassNames({
    isLast: props.isLast,
    isLink: isBreadcrumbLink(props),
  })
}

/**
 * 项的 aria 属性包（share getBreadcrumbItemAria 真源，端侧展平）：
 * 末项（当前页）输出 aria-current=page，其余输出空串。
 *
 * 【登记】share 约定仅末项输出 aria-current（'false' 会被读屏忽略，
 * 端上空值落图，同其他组件登记）。
 */
export interface LhBreadcrumbItemAria {
  current: string
}

export function getBreadcrumbItemAriaFields(
  props: Pick<LhBreadcrumbItemProps, 'isLast'>,
): LhBreadcrumbItemAria {
  const attrs = getBreadcrumbItemAria(props.isLast)
  return { current: String(attrs['aria-current'] ?? '') }
}
