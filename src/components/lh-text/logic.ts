/**
 * lh-text 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Text props 对齐（端内可行子集）：
 * level / type / strong / italic / underline / mark / code / ellipsis /
 * copyable / copy-label / copy-text / disabled。share 的 getTextClassNames
 * 与 getEllipsisStyle 是真源。
 *
 * 【端内机制】view 根承载修饰类（排版 / 颜色 / 字重），文案节点为
 * `<text class="lh-text__content">`（view 无文本装饰与省略渲染能力）。
 * 多行省略内联样式由 share getEllipsisStyle 产出（-webkit-line-clamp）。
 *
 * 【端内降级登记】
 * - underline 修饰落到内容 text 节点的内联 style（share styles 的
 *   --underline 规则在 view 容器上对 MP 文本节点不生效；wxapp 为
 *   COMPONENT_WXSS_PATCHES 类规则，本仓按 AGENTS「AXML 类名纪律」用
 *   logic 层内联 style 等价实现，不引补丁机制）
 * - copy-text 未传时回退空串并告警：MP 无插槽文本探测能力（默认插槽的
 *   文案量不到逻辑层），copy-text 为端内复制内容的唯一可靠来源
 * - expand / 折叠交互不接入（无 slot 内容测量能力）
 * - aria 属性不接入（MP 无障碍属性通道）
 */
import {
  getEllipsisStyle,
  getTextClassNames,
} from '@lh-ui/share/lib/core/text/logic'
import type { LhTextLevel, LhTextType } from '@lh-ui/share/lib/core/text/types'
import { styleToString } from '../../utils/props'

/** text 组件的属性（端内可行子集） */
export interface LhTextProps {
  /** 排版级别（h1~h6 / p / caption，样式侧按令牌实现各自规格） */
  level: string
  /** 语义颜色 */
  type: string
  /** 加粗 */
  strong: boolean
  /** 斜体 */
  italic: boolean
  /** 下划线 */
  underline: boolean
  /** 高亮标记 */
  mark: boolean
  /** 代码形态 */
  code: boolean
  /** 省略：true 单行省略，数值为多行省略行数（上限 10） */
  ellipsis: boolean | number
  /** 可复制（端内 copy-text 为复制内容来源） */
  copyable: boolean
  /** 复制按钮文案 */
  copyLabel: string
  /** 复制内容（端内未传时回退空串并告警） */
  copyText: string
  /** 禁用（复制按钮不渲染） */
  disabled: boolean
}

/** 默认值与 plus / wxapp 的默认值一致（端内可行子集） */
export const LH_TEXT_DEFAULTS: LhTextProps = {
  level: 'p',
  type: 'default',
  strong: false,
  italic: false,
  underline: false,
  mark: false,
  code: false,
  ellipsis: false,
  copyable: false,
  copyLabel: '复制',
  copyText: '',
  disabled: false,
}

/** 容器 class 列表（share getTextClassNames 真源） */
export function getTextClasses(props: LhTextProps): string[] {
  return getTextClassNames({
    level: props.level as LhTextLevel,
    type: props.type as LhTextType,
    strong: props.strong,
    italic: props.italic,
    underline: props.underline,
    mark: props.mark,
    code: props.code,
    ellipsis: props.ellipsis,
    disabled: props.disabled,
  })
}

/** 多行省略内联样式（share getEllipsisStyle 真源，单行省略由类名承接） */
export function getEllipsisStyleString(props: LhTextProps): string {
  return styleToString(
    getEllipsisStyle(props.ellipsis) as Record<string, string>,
  )
}

/**
 * 内容 text 节点内联样式（view 无文本装饰渲染能力的端内适配）：
 * underline 修饰落到 text 节点（text-decoration 系列在 view 容器上对
 * MP 内联文本不生效，见 logic 头注释登记）。
 */
export function getTextContentStyle(props: LhTextProps): string {
  if (!props.underline) return ''
  return styleToString({
    'text-decoration-line': 'underline',
    'text-underline-offset': '2px',
  })
}

/** 复制内容归一：copy-text 为端内唯一可靠来源，未传告警回退空串 */
export function getCopyText(props: LhTextProps): string {
  if (props.copyable && !props.copyText) {
    console.warn('[lh-text] copyable 开启时 copy-text 为复制内容来源（MP 无法探测插槽文本），当前为空')
  }
  return props.copyText
}
