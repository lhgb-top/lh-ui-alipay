/**
 * lh-highlight 组件逻辑胶水（引 share core/highlight 纯函数）
 *
 * 切分 / 类名 / 无障碍标签真源在 share core/highlight（core 单测唯一一份在
 * share 仓）；本层只做视图状态映射：splitByKeywords 的 Segment[] → axml
 * 可直接 a:for 绑定的段视图数组（axml 无法调函数，命中类名 / 自定义类名 /
 * 自定义样式必须在此预算好）。
 */
import {
  countHighlightHits,
  getHighlightAria,
  getHighlightClassNames,
  splitByKeywords,
} from '@lh-ui/share/lib/core/highlight/logic'
import type { LhHighlightProps } from './types'

export type { LhHighlightProps } from './types'

/** 单段视图（a:for 绑定单元；key 供 a:key 稳定渲染） */
export interface LhHighlightSegmentView {
  /** 段唯一键（索引位） */
  key: string
  /** 段文本 */
  text: string
  /** 是否命中关键词 */
  hit: boolean
  /** 命中段类名（lh-highlight__mark [+ 自定义类名]；普通段空串） */
  markClass: string
  /** 命中段内联样式（自定义 highlight-style；普通段空串） */
  markStyle: string
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhHighlightViewState {
  [key: string]: unknown
  /** 分段视图数组（普通段与命中段交替） */
  segments: LhHighlightSegmentView[]
  /** 根类名（lh-highlight [--plain]） */
  classes: string[]
  /** 无障碍标签（自定义优先 / 内容前 40 字摘要兜底） */
  ariaLabel: string
}

/**
 * 构建根视图状态：分段 / 类名 / 无障碍标签。
 *
 * 命中段拼接 markClass = 'lh-highlight__mark' + 使用方传入的高亮类名；
 * 普通段 markClass / markStyle 均为空串（模板纯 text 节点直显）。
 */
export function createLhHighlightViewState(props: LhHighlightProps): LhHighlightViewState {
  const content = props.content ?? ''
  const segments = splitByKeywords(content, props.keywords, {
    caseSensitive: props.caseSensitive ?? false,
    maxLength: props.maxLength,
  })

  const extraClass = props.highlightClass ?? ''
  const extraStyle = props.highlightStyle ?? ''
  const views: LhHighlightSegmentView[] = segments.map((seg, i) =>
    seg.hit
      ? {
          key: `seg-${i}`,
          text: seg.text,
          hit: true,
          markClass: extraClass ? `lh-highlight__mark ${extraClass}` : 'lh-highlight__mark',
          markStyle: extraStyle,
        }
      : {
          key: `seg-${i}`,
          text: seg.text,
          hit: false,
          markClass: '',
          markStyle: '',
        },
  )

  const hasHits = countHighlightHits(segments) > 0

  return {
    segments: views,
    classes: getHighlightClassNames({ hasHits }),
    ariaLabel: getHighlightAria(props.highlightLabel, content),
  }
}
