/**
 * lh-step 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 Step props 对齐：title / description / icon；
 * 支付宝端独立使用追加持位参数 status / index / clickable / lineLast
 * （wxapp 由容器 relations 下发，本端为声明式 props，见 ts 层头注释）。
 * 事件 select。share 的 getStepClassNames 是类名真源。
 * 图标回退链：icon prop > finish ✓ / error ✕ > 序号（index + 1）。
 */
import { getStepClassNames } from '@lh-ui/share/lib/core/steps/logic'
import type { LhStepStatus } from '@lh-ui/share/lib/core/steps/types'

/** step 组件的属性（独立声明式位置参数，见 ts 层头注释登记） */
export interface LhStepProps {
  /** 标题 */
  title: string
  /** 描述文案 */
  description: string
  /** 自定义图标（文本字形/iconfont 名暂用文本占位，无 lh-icon 组件内嵌） */
  icon: string
  /** 步骤序号（从 0 起；图标回退序号与 select 事件回参用） */
  index: number
  /** 步骤状态（wait / process / finish / error） */
  status: LhStepStatus
  /** 可点击（点击发 select 事件） */
  clickable: boolean
  /** 行末项（连接线由 --line-last 类摘除） */
  lineLast: boolean
}

/** 默认值与 wxapp 的 LH_STEP_DEFAULTS + LH_STEP_POSITION_DEFAULTS 合并对齐 */
export const LH_STEP_DEFAULTS: LhStepProps = {
  title: '',
  description: '',
  icon: '',
  index: -1,
  status: 'wait',
  clickable: false,
  lineLast: false,
}

/** 项 class 列表（share getStepClassNames 真源） */
export function getStepItemClasses(props: Pick<LhStepProps, 'status' | 'clickable' | 'lineLast'>): string[] {
  return getStepClassNames({
    status: props.status,
    clickable: props.clickable,
    lineLast: props.lineLast,
  })
}

/** 项展示文本（图标回退链） */
export function getStepDisplayText(index: number, status: string, icon: string): string {
  if (icon) return icon
  if (status === 'finish') return '✓'
  if (status === 'error') return '✕'
  return String(index + 1)
}
