/**
 * lh-dropdown-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 DropdownItem props 对齐：command / disabled /
 * divided；事件 click。share 的 getDropdownItemClass 是真源。
 */
import { getDropdownItemAria, getDropdownItemClass } from '@lh-ui/share/lib/core/dropdown/logic'

/** dropdown-item 组件的属性 */
export interface LhDropdownItemProps {
  /** 指令值（点击时经 click 事件上抛） */
  command: string | number | undefined
  /** 禁用 */
  disabled: boolean
  /** 显示分隔线 */
  divided: boolean
}

/** 默认值与 wxapp 的 LH_DROPDOWN_ITEM_DEFAULTS 一致 */
export const LH_DROPDOWN_ITEM_DEFAULTS: LhDropdownItemProps = {
  command: undefined,
  disabled: false,
  divided: false,
}

/** 项 class 列表（share getDropdownItemClass 真源） */
export function getDropdownItemClasses(props: LhDropdownItemProps): string[] {
  return getDropdownItemClass({
    ...(props.disabled ? { disabled: true } : {}),
    ...(props.divided ? { divided: true } : {}),
  })
}

/**
 * 项的 aria 属性（share getDropdownItemAria 真源，端侧展平）：
 * role=menuitem + aria-disabled。
 */
export interface LhDropdownItemAria {
  role: string
  disabled: boolean
}

export function getDropdownItemAriaFields(props: LhDropdownItemProps): LhDropdownItemAria {
  const attrs = getDropdownItemAria({ disabled: props.disabled })
  return {
    role: String(attrs.role ?? ''),
    disabled: attrs['aria-disabled'] === true,
  }
}
