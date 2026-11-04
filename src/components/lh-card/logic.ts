/**
 * lh-card 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Card props 对齐：title / shadow / clickable /
 * loading；事件 click。
 * share 的 getCardClassNames 是类名计算真源。键盘语义（getCardInteractivity）
 * 为 H5 形态，小程序端不适用（无 tabindex/键盘），不接入。
 */
import { getCardClassNames } from '@lh-ui/share/lib/core/card/logic'
import type { LhCardShadow } from '@lh-ui/share/lib/core/card/types'

/** card 组件的属性 */
export interface LhCardProps {
  /** 卡片标题（也可用 header 具名插槽拼接） */
  title: string
  /** 阴影显示时机（小程序无 hover，hover 档渲染为 always） */
  shadow: LhCardShadow
  /** 整卡可点击 */
  clickable: boolean
  /** 加载态：内容区以骨架占位 */
  loading: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_CARD_DEFAULTS: LhCardProps = {
  title: '',
  shadow: 'always',
  clickable: false,
  loading: false,
}

/** 计算 class 列表（hover 档在小程序渲染为 always——无 hover 语义） */
export function getCardClasses(props: LhCardProps): string[] {
  return getCardClassNames({
    shadow: props.shadow === 'hover' ? 'always' : props.shadow,
    clickable: props.clickable,
    loading: props.loading,
  })
}
