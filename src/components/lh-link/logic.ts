/**
 * lh-link 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Link props 对齐（端内可行子集）：
 * type / underline / disabled；点击事件交业务层（端内无 href 导航语义）。
 * share 的 getLinkClassNames 是类名真源。
 *
 * 【端内机制】view 承载布局与语义类，文案节点为 `<text>`（view 无文本
 * 装饰渲染能力，下划线形态经 logic 层内联 style 落到 text 节点）。
 *
 * 【端内降级登记】
 * - href / target 不接入：MP 无 a 标签到导航语义，点击统一走 click
 *   事件交业务层（同 uniapp MP 口径）
 * - hover 下划线形态端上不生效（无悬停语义）：默认 hover 形态渲染为
 *   无下划线，always / none 修饰类仍落地
 * - aria 属性不接入（MP 无障碍属性通道）
 */
import { getLinkClassNames } from '@lh-ui/share/lib/core/link/logic'
import type { LhLinkType, LhLinkUnderline } from '@lh-ui/share/lib/core/link/types'
import { styleToString } from '../../utils/props'

/** link 组件的属性（端内可行子集） */
export interface LhLinkProps {
  /** 语义类型 */
  type: string
  /** 下划线形态：always 常驻 / hover（端上无悬停，渲染为无）/ none 无 */
  underline: string
  /** 禁用 */
  disabled: boolean
}

/** 默认值与 plus / wxapp 的默认值一致 */
export const LH_LINK_DEFAULTS: LhLinkProps = {
  type: 'default',
  underline: 'hover',
  disabled: false,
}

/** 容器 class 列表（share getLinkClassNames 真源） */
export function getLinkClasses(props: LhLinkProps): string[] {
  return getLinkClassNames({
    type: props.type as LhLinkType,
    underline: props.underline as LhLinkUnderline,
    disabled: props.disabled,
  })
}

/**
 * 内容 text 节点内联样式（view 无文本装饰渲染能力的端内适配）：
 * always 常驻下划线 / none 显式无；hover 形态端上无悬停语义，不产出。
 */
export function getLinkTextContentStyle(props: LhLinkProps): string {
  if (props.underline === 'always') {
    return styleToString({
      'text-decoration-line': 'underline',
      'text-underline-offset': '2px',
    })
  }
  if (props.underline === 'none') {
    return styleToString({ 'text-decoration-line': 'none' })
  }
  return ''
}
