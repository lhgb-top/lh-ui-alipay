/**
 * lh-sub-menu 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 SubMenu props 对齐：index / title / disabled；
 * 支付宝端独立使用追加 active / expanded（wxapp 由容器 relations 下发，
 * 见 ts 层头注释）。事件 toggle。share 的 getSubMenuClassNames 是真源。
 */
import { getSubMenuAria, getSubMenuClassNames } from '@lh-ui/share/lib/core/menu/logic'

/** sub-menu 组件的属性 */
export interface LhSubMenuProps {
  /** 唯一标识（toggle 事件回参） */
  index: string
  /** 标题 */
  title: string
  /** 禁用 */
  disabled: boolean
  /** 活跃态（下级 item 激活时由使用方下发） */
  active: boolean
  /** 展开态（纵向内联面板显隐；受控，点标题发 toggle 交使用方回写） */
  expanded: boolean
}

/** 默认值与 wxapp 的 LH_SUB_MENU_DEFAULTS + active / expanded 追加对齐 */
export const LH_SUB_MENU_DEFAULTS: LhSubMenuProps = {
  index: '',
  title: '',
  disabled: false,
  active: false,
  expanded: false,
}

/** 项 class 列表（share getSubMenuClassNames 真源，opened 即 expanded） */
export function getSubMenuClasses(props: LhSubMenuProps): string[] {
  return getSubMenuClassNames({
    active: props.active,
    disabled: props.disabled,
    opened: props.expanded,
  })
}

/**
 * 子菜单的 aria 属性（share getSubMenuAria 真源，端侧展平）：
 * role=menuitem + aria-expanded + aria-disabled。
 */
export interface LhSubMenuAria {
  role: string
  expanded: boolean
  disabled: boolean
}

export function getSubMenuAriaFields(props: LhSubMenuProps): LhSubMenuAria {
  const attrs = getSubMenuAria({ opened: props.expanded, disabled: props.disabled })
  return {
    role: String(attrs.role ?? ''),
    expanded: attrs['aria-expanded'] === true,
    disabled: attrs['aria-disabled'] === true,
  }
}
