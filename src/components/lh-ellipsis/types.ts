/**
 * lh-ellipsis 组件类型（消费 share core/ellipsis 的换算语义）
 *
 * 平台差异（登记）：本端无平台特化——end 位置走 -webkit-line-clamp
 * （支付宝小程序 ACSS 支持），middle 位置走 share core 的 truncateMiddle
 * JS 截断；截断与状态换算全部复用 share core 纯函数。
 */

/** Ellipsis Props（与 plus / uniapp 同构；alipay props 可选即未传） */
export interface LhEllipsisProps {
  /** 文本内容 */
  content?: string
  /** 折叠时可见行数（>= 1；非法值归一为 1） */
  rows?: number
  /** 渲染展开 / 收起 action */
  expandable?: boolean
  /** 展开态（受控；不传则内部自管） */
  expanded?: boolean
  /** action 文案（未传走 i18n ellipsis.expand / collapse） */
  actionText?: string
  /** 截断位置：end 走 CSS line-clamp；middle 走单行 JS 截断 */
  position?: 'end' | 'middle'
  /** 无障碍标签（未传取内容前 40 字摘要） */
  ellipsisLabel?: string
}

export const LH_ELLIPSIS_DEFAULTS: Required<
  Pick<LhEllipsisProps, 'rows' | 'expandable' | 'position'>
> = {
  rows: 1,
  expandable: false,
  position: 'end',
}
