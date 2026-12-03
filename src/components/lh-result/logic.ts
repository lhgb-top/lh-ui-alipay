/**
 * lh-result 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Result props 对齐（端内可行子集）：
 * status / icon / icon-size / title / sub-title。share 的
 * getResultClassNames / getResultIconName 是真源。
 *
 * 【端内机制】结果图标走 iconfont（MP 模板不支持 svg），状态默认图标
 * 由 share getResultIconName 产出（check / warning / error / info 字形
 * 已确认存在于 icon-map）；title / sub-title 为声明式文案 props
 * （MP 无插槽文本探测，默认插槽承载额外操作区）。
 *
 * 【端内降级登记】
 * - 图标仅支持 iconfont 字形（share 图标集的子集），自定义 icon 须为
 *   icon-map 内字形名，否则渲染为空字形
 * - aria 属性不接入（MP 无障碍属性通道）
 */
import {
  getResultClassNames,
  getResultIconName,
} from '@lh-ui/share/lib/core/result/logic'
import type { LhResultStatus } from '@lh-ui/share/lib/core/result/types'

/** result 组件的属性（端内可行子集） */
export interface LhResultProps {
  /** 结果状态 */
  status: string
  /** 自定义图标名（icon-map 内字形；空串 = 状态默认图标） */
  icon: string | undefined
  /** 图标字号 */
  iconSize: number
  /** 标题 */
  title: string
  /** 副标题 */
  subTitle: string
}

/** 默认值与 plus / wxapp 的默认值一致 */
export const LH_RESULT_DEFAULTS: LhResultProps = {
  status: 'info',
  icon: undefined,
  iconSize: 64,
  title: '',
  subTitle: '',
}

/** 容器 class 列表（share getResultClassNames 真源） */
export function getResultClasses(props: LhResultProps): string[] {
  return getResultClassNames({
    status: props.status as LhResultStatus,
  })
}

/** 图标名（显式传 icon 优先，未传回退状态默认图标） */
export function getResultIcon(props: LhResultProps): string {
  const name = getResultIconName(
    props.status as LhResultStatus,
    props.icon,
  )
  return name || ''
}
