/**
 * lh-tag 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Tag props 对齐：type / size / closable / disabled / round / hit；
 * 事件 close。
 */
import { getTagClassNames } from '@lh-ui/share/lib/core/tag/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import type { LhTagType } from '@lh-ui/share/lib/core/tag/types'
import { getLhConfig } from '../../config-provider/config'

export interface LhTagProps {
  type: string
  size: string | undefined
  closable: boolean
  disabled: boolean
  round: boolean
  hit: boolean
}

export const LH_TAG_DEFAULTS: LhTagProps = {
  type: 'default',
  size: undefined,
  closable: false,
  disabled: false,
  round: false,
  hit: false,
}

export function getTagClasses(props: LhTagProps): string[] {
  return getTagClassNames({
    type: props.type as LhTagType,
    size: (props.size || getLhConfig().size || 'medium') as LhComponentSize,
    closable: props.closable,
    disabled: props.disabled,
    round: props.round,
    hit: props.hit,
  })
}
