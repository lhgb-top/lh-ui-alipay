/**
 * lh-collapse-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 CollapseItem props 对齐：title / disabled /
 * name；支付宝端独立使用追加 expanded 展开态与 index 序号（wxapp 由
 * 容器 relations 下发 / 序号回退，见 ts 层头注释）。事件 toggle。
 * share 的 getCollapseItemClassNames 是类名真源。
 *
 * 【端内降级登记】高度过渡不接入（a:if 直接开合，箭头旋转类仍落地，
 * 同 wxapp 登记）。
 */
import { getCollapseItemClassNames } from '@lh-ui/share/lib/core/collapse/logic'

/** collapse-item 组件的属性 */
export interface LhCollapseItemProps {
  /** 标题（title 插槽的回退文案） */
  title: string
  /** 禁用（不可切换） */
  disabled: boolean
  /** 唯一键（未传时回退 index 序号） */
  name: string | number | undefined
  /** 展开态（受控；点头部发 toggle 交使用方回写） */
  expanded: boolean
  /** 序号（name 未传时作为键回退，与 plus 的 index 默认 name 口径一致） */
  index: number
}

/** 默认值与 wxapp 的 LH_COLLAPSE_ITEM_DEFAULTS + expanded / index 追加对齐 */
export const LH_COLLAPSE_ITEM_DEFAULTS: LhCollapseItemProps = {
  title: '',
  disabled: false,
  name: undefined,
  expanded: false,
  index: -1,
}

/** 项 class 列表（share getCollapseItemClassNames 真源） */
export function getCollapseItemClasses(active: boolean, disabled: boolean): string[] {
  return getCollapseItemClassNames({ active, disabled })
}

/** 有效键：name 优先，回退序号（string 形态；负数序号回退 0） */
export function getCollapseItemKey(
  name: string | number | undefined,
  index: number,
): string | number {
  return name !== undefined && name !== null && name !== ''
    ? name
    : String(index >= 0 ? index : 0)
}

/**
 * 项头部的 aria 属性包（share core 无 collapse 专属 aria，端侧轻量纯函数）：
 * role=button + aria-expanded + aria-disabled。
 */
export interface LhCollapseItemAria {
  role: string
  expanded: boolean
  disabled: boolean
}

export function getCollapseItemAriaFields(
  props: Pick<LhCollapseItemProps, 'expanded' | 'disabled'>,
): LhCollapseItemAria {
  return {
    role: 'button',
    expanded: props.expanded,
    disabled: props.disabled,
  }
}
