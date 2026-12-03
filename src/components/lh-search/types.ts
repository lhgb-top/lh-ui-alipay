/**
 * lh-search 组件类型（消费 share core/search 的搜索语义）
 *
 * 平台差异（登记）：输入为原生 input（confirm-type="search"，onConfirm
 * 映射到 search 事件）；onInput 经防抖合并回写 modelValue；清除按钮由
 * 纯函数派生（clearable + 有值 + 可交互）。
 */

/** 搜索框 Props（与 plus / uniapp 同构） */
export interface LhSearchProps {
  /** 搜索词（受控，v-model） */
  modelValue: string
  /** 占位文案 */
  placeholder: string
  /** 形状：round 圆角胶囊（默认）/ square 方角 */
  shape: 'round' | 'square'
  /** 有值时显示清除按钮（默认 true） */
  clearable: boolean
  /** 禁用 */
  disabled: boolean
  /** 只读（可聚焦不可输入） */
  readonly: boolean
  /** 最大输入长度 */
  maxLength: number
  /** 取消按钮文案（未传 / 空串 = 不渲染取消按钮） */
  cancelText: string
  /** 无障碍名称 */
  ariaLabel: string
}

export const LH_SEARCH_DEFAULTS: LhSearchProps = {
  modelValue: '',
  placeholder: '',
  shape: 'round',
  clearable: true,
  disabled: false,
  readonly: false,
  maxLength: 0,
  cancelText: '',
  ariaLabel: '',
}
