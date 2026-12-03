/**
 * lh-search 组件逻辑胶水（引 share core/search 纯函数）
 *
 * 防抖触发（窗口内多次输入合并为一次 modelValue 回写）、类名与清除 / 取消
 * 显隐全部消费 share core/search；搜索键由原生 input 的 confirm-type=
 * "search" 的 onConfirm 承接（映射到 search 事件）。
 */
import {
  clampSearchValue,
  createSearchThrottle,
  getSearchAria,
  getSearchClassNames,
  shouldShowSearchCancel,
  shouldShowSearchClear,
} from '@lh-ui/share/lib/core/search/logic'
import type { LhSearchProps } from './types'

export type { LhSearchProps } from './types'

/** search 视图状态（axml 绑定） */
export interface LhSearchViewState {
  classes: string[]
  innerValue: string
  ariaLabel: string
  cancelText: string
  showClear: boolean
  showCancel: boolean
}

export function createLhSearchViewState(props: LhSearchProps, innerValue: string): LhSearchViewState {
  const aria = getSearchAria({
    label: props.ariaLabel || undefined,
    value: innerValue,
    placeholder: props.placeholder || undefined,
  })
  return {
    classes: getSearchClassNames({
      shape: props.shape,
      focused: false,
      disabled: props.disabled,
      readonly: props.readonly,
    }),
    innerValue,
    ariaLabel: aria['aria-label'] ?? '',
    cancelText: props.cancelText,
    showClear: shouldShowSearchClear({
      value: innerValue,
      clearable: props.clearable,
      disabled: props.disabled,
      readonly: props.readonly,
    }),
    showCancel: shouldShowSearchCancel(props.cancelText || undefined),
  }
}

/** 防抖触发器工厂（实例 attached 时创建，detached 时 cancel） */
export function createLhSearchThrottle(onEmit: (value: string) => void) {
  return createSearchThrottle(onEmit)
}

/** 输入值截断（maxLength 0 = 不截断） */
export function clampSearchInput(value: string, maxLength: number): string {
  return maxLength > 0 ? clampSearchValue(value, maxLength) : value
}

/** 取消按钮渲染判定（复用纯函数） */
export function shouldRenderCancel(cancelText: string): boolean {
  return shouldShowSearchCancel(cancelText || undefined)
}
