/**
 * lh-menu-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 MenuItem props 对齐：index / disabled；
 * 支付宝端独立使用追加 active 活跃态 prop（wxapp 由容器 relations 下发，
 * 见 ts 层头注释）。事件 click。share 的 getMenuItemClassNames 是真源。
 */
import { getMenuItemAria, getMenuItemClassNames } from '@lh-ui/share/lib/core/menu/logic'

/** menu-item 组件的属性 */
export interface LhMenuItemProps {
  /** 唯一标识（click 事件回参；空串不可点击） */
  index: string
  /** 禁用 */
  disabled: boolean
  /** 活跃态（index === 容器 active 时由使用方下发） */
  active: boolean
}

/** 默认值与 wxapp 的 LH_MENU_ITEM_DEFAULTS + active 追加对齐 */
export const LH_MENU_ITEM_DEFAULTS: LhMenuItemProps = {
  index: '',
  disabled: false,
  active: false,
}

/** 项 class 列表（share getMenuItemClassNames 真源） */
export function getMenuItemClasses(props: LhMenuItemProps): string[] {
  return getMenuItemClassNames({ active: props.active, disabled: props.disabled })
}

/**
 * 项的 aria 属性（share getMenuItemAria 真源，端侧展平）：
 * role=menuitem + aria-disabled。
 */
export interface LhMenuItemAria {
  role: string
  disabled: boolean
}

export function getMenuItemAriaFields(props: LhMenuItemProps): LhMenuItemAria {
  const attrs = getMenuItemAria({ disabled: props.disabled })
  return {
    role: String(attrs.role ?? ''),
    disabled: attrs['aria-disabled'] === true,
  }
}
