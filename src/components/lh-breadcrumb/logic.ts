/**
 * lh-breadcrumb 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Breadcrumb props 对齐：separator / maxItems；
 * 事件 item-click。share 的 getBreadcrumbItemClassNames（项类名）、
 * getEllipsisBeforeIndex（省略号插入位置）、getCollapsedHiddenIndexes
 * （折叠时隐藏项集合）是真源。
 *
 * 【平台差异登记】
 * - 面包屑数据走 items prop（数据驱动数组），替代 plus / uniapp 的
 *   breadcrumb-item 插槽子组件（原生小程序无 provide/inject + token 注册，
 *   端上简化为数据驱动，同 lh-dropdown 先例）。
 * - 链接跳转为**事件驱动**：点击带 to 的项发 item-click { index, item, to }，
 *   由使用方自行执行 my.navigateTo（uniapp 直接调 uni.navigateTo；端上不
 *   耦合导航 API，保持组件纯展示 + 受控语义）。
 * - 省略号展开为内部状态（点按 ••• 展开全部，同 uniapp 的 expand 语义），
 *   展开后 maxItems 失效。
 */
import {
  getBreadcrumbItemClassNames,
  getCollapsedHiddenIndexes,
  getEllipsisBeforeIndex,
} from '@lh-ui/share/lib/core/breadcrumb/logic'

/** 面包屑项（数据驱动形态） */
export interface LhBreadcrumbItem {
  /** 项文案 */
  label: string
  /** 跳转地址；存在且非末项时渲染为链接样式 */
  to?: string
}

/** 面包屑组件的属性 */
export interface LhBreadcrumbProps {
  /** 面包屑项数据（数据驱动形态，替代插槽子组件） */
  items: LhBreadcrumbItem[]
  /** 分隔符字符 */
  separator: string
  /** 最大可见项数（首项 + 省略号 + 末尾 maxItems-1 项）；小于 2 表示不折叠 */
  maxItems: number
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_BREADCRUMB_DEFAULTS: LhBreadcrumbProps = {
  items: [] as LhBreadcrumbItem[],
  separator: '/',
  maxItems: 0,
}

/** 项 class 列表（share getBreadcrumbItemClassNames 真源：链接 / 末项修饰） */
export function getBreadcrumbItemClasses(state: {
  isLast: boolean
  isLink: boolean
}): string[] {
  return getBreadcrumbItemClassNames(state)
}

/** 折叠时应隐藏的项索引集合（share getCollapsedHiddenIndexes 真源） */
export function getBreadcrumbHiddenIndexes(props: LhBreadcrumbProps, expanded: boolean): number[] {
  return getCollapsedHiddenIndexes({
    total: props.items.length,
    maxItems: expanded ? 0 : props.maxItems,
  })
}

/** 省略号应插在哪个项之前（share getEllipsisBeforeIndex 真源；不折叠返回 -1） */
export function getBreadcrumbEllipsisBeforeIndex(props: LhBreadcrumbProps, expanded: boolean): number {
  return getEllipsisBeforeIndex({
    total: props.items.length,
    maxItems: expanded ? 0 : props.maxItems,
  })
}

/**
 * 预计算面包屑项视图（直接喂 setData）：
 * 每项含 label / to / hidden / showEllipsisBefore / isLink / isLast /
 * 拼接好的 class 与分隔符，模板零计算渲染（hidden 项由模板 a:if 跳过）。
 */
export function buildBreadcrumbItems(
  props: LhBreadcrumbProps,
  expanded: boolean,
): Array<{
  key: string
  label: string
  to: string
  isLink: boolean
  isLast: boolean
  hidden: boolean
  showEllipsisBefore: boolean
  classes: string
  separator: string
  ariaCurrent: string
}> {
  const hiddenSet = new Set(getBreadcrumbHiddenIndexes(props, expanded))
  const ellipsisBefore = getBreadcrumbEllipsisBeforeIndex(props, expanded)
  const last = props.items.length - 1
  return props.items.map((item, index) => {
    const isLast = index === last
    const isLink = Boolean(item.to) && !isLast
    return {
      key: String(index),
      label: item.label,
      to: item.to ?? '',
      isLink,
      isLast,
      hidden: hiddenSet.has(index),
      showEllipsisBefore: index === ellipsisBefore,
      classes: getBreadcrumbItemClassNames({ isLast, isLink }).join(' '),
      separator: isLast ? '' : props.separator,
      ariaCurrent: isLast ? 'page' : '',
    }
  })
}

/** 点击的期望动作：仅非末项且带 to 的项需要响应（末项为当前位置） */
export function shouldHandleItemClick(item: { isLink: boolean; to: string }): boolean {
  return item.isLink && item.to !== ''
}
