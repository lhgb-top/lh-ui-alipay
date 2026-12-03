/**
 * lh-highlight 组件类型（消费 share core/highlight 的换算语义）
 *
 * 平台差异（登记）：本端无平台特化——axml 无法调函数，切分段
 * （segments）在 logic 层预算好再 a:for 渲染；命中段为带 lh-highlight__mark
 * 类名的 text 节点（web 三端用 <mark>，小程序端用 text 段循环，视觉零分叉）。
 */

/** Highlight Props（与 plus / uniapp 同构；alipay props 可选即未传） */
export interface LhHighlightProps {
  /** 文本内容 */
  content?: string
  /** 高亮关键词（字符串或数组；数组支持多关键词） */
  keywords?: string | string[]
  /** 大小写敏感（默认 false：大小写归一匹配，命中段原样输出） */
  caseSensitive?: boolean
  /** 命中段自定义类名（追加到 lh-highlight__mark 之后） */
  highlightClass?: string
  /** 命中段自定义内联样式 */
  highlightStyle?: string
  /** 内容最大长度（>0 时截断至该长度并追加省略号，再切分） */
  maxLength?: number
  /** 无障碍标签（未传取内容前 40 字摘要） */
  highlightLabel?: string
}

export const LH_HIGHLIGHT_DEFAULTS: Required<Pick<LhHighlightProps, 'caseSensitive'>> = {
  caseSensitive: false,
}
