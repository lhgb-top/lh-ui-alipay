/**
 * lh-ellipsis 组件逻辑胶水（引 share core/ellipsis 纯函数）
 *
 * 截断 / 类名 / CSS 变量 / 无障碍标签全部消费 share core；本层只做
 * 视图状态映射与点击切换（triggerEvent change / clickaction）。
 * 展开态：expanded 属性受控（未传时内部 data 承载，与 switch 同款
 * setData 回写 + change 事件语义）。action 文案走 share 语言包
 * （lhlocale 通路，config-provider 的 locale 注入联动）。
 */
import {
  clampEllipsisRows,
  getEllipsisAria,
  getEllipsisClassNames,
  getEllipsisClampStyle,
  normalizeEllipsisPosition,
  resolveEllipsisExpanded,
  truncateMiddle,
} from '@lh-ui/share/lib/core/ellipsis/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { styleToString } from '../../utils/props'
import type { LhEllipsisProps } from './types'

export type { LhEllipsisProps } from './types'

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhEllipsisViewState {
  [key: string]: unknown
  /** 根类名（lh-ellipsis [--middle / --expanded]） */
  classes: string[]
  /** 文本节点内联样式（--lh-ellipsis-rows CSS 变量；middle 位置为空串） */
  textStyle: string
  /** 展示文本（middle 折叠态为截断结果） */
  displayText: string
  /** 展开态（aria-expanded 绑定） */
  isExpanded: boolean
  /** action 文案（展开 / 收起） */
  actionLabel: string
  /** 无障碍标签（自定义优先 / 内容前 40 字摘要兜底） */
  ariaLabel: string
}

/**
 * 构建根视图状态：类名 / 截断文本 / action 文案 / 无障碍标签。
 *
 * 受控优先：expanded 属性传入（非 null）由使用方控制；否则读 data 的
 * 内部展开态（调用方传入）。
 */
export function createLhEllipsisViewState(
  props: LhEllipsisProps,
  internalExpanded: boolean,
): LhEllipsisViewState {
  const position = normalizeEllipsisPosition(props.position ?? 'end')
  const isExpanded = resolveEllipsisExpanded(props.expanded, internalExpanded)

  const displayText =
    position !== 'middle' || isExpanded
      ? props.content ?? ''
      : truncateMiddle(props.content ?? '', 8, 8)

  const actionLabel =
    props.actionText ??
    (isExpanded
      ? lhlocale.t('ellipsis.collapse', '收起')
      : lhlocale.t('ellipsis.expand', '展开'))

  const clampStyle = getEllipsisClampStyle({ position, rows: props.rows ?? 1 })

  return {
    classes: getEllipsisClassNames({ position, expanded: isExpanded }),
    textStyle: styleToString(clampStyle),
    displayText,
    isExpanded,
    actionLabel,
    ariaLabel: getEllipsisAria(props.ellipsisLabel, props.content),
  }
}

/** rows 规范化导出（properties 默认值对齐用） */
export function clampRows(rows: number | undefined): number {
  return clampEllipsisRows(rows ?? 1)
}
