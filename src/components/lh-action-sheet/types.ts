/**
 * lh-action-sheet 组件类型（消费 share core/action-sheet 契约）
 *
 * 移动端底部动作菜单：列表型 items（分组 / 禁用 / 取消语义），显隐走
 * 受控 modelValue（同 dialog 口径），遮罩与弹层栈由端上 overlay 形态
 * 承载（share action-sheet 样式只画面板本体，登记见 logic 头注释）。
 */

/** 单个动作项（与 share LhActionSheetItem 同构） */
export interface LhActionSheetItem {
  /** 展示名称 */
  name: string
  /** 二级说明（次行灰字） */
  subname?: string
  /** 禁用该项（置灰不可点） */
  disabled?: boolean
  /** 文字色（'danger' 走危险色修饰类；其他非空值按内联色落地） */
  color?: string
  /** 分组 key：同 key 相邻划分为一组（组间分隔线；不传为默认组） */
  group?: string
}

/** ActionSheet Props（与 plus / uniapp / wxapp 同构） */
export interface LhActionSheetProps {
  /** 显隐（受控） */
  modelValue?: boolean
  /** 动作项列表 */
  items?: LhActionSheetItem[]
  /** 顶部标题 */
  title?: string
  /** 取消按钮文案（空串隐藏；未传取 locales 的取消文案） */
  cancelText?: string
  /** 点遮罩关闭（默认 true） */
  closeOnClickMask?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * closeOnClickMask / safeAreaInsetBottom 与 share 的
 * LH_ACTION_SHEET_DEFAULTS 逐键同值（spec 反向断言）；cancelText 为
 * 三态键（未传 = locales 兜底 / 空串 = 隐藏），端侧常量恒 undefined，
 * registry 扫描按「未设置哨兵」跳过比较（见组件头注释登记）。
 */
export const LH_ACTION_SHEET_DEFAULTS: Required<
  Pick<LhActionSheetProps, 'modelValue' | 'closeOnClickMask' | 'safeAreaInsetBottom'>
> &
  Pick<LhActionSheetProps, 'items' | 'title' | 'cancelText'> = {
  modelValue: false,
  items: [] as LhActionSheetItem[],
  title: '',
  cancelText: undefined,
  closeOnClickMask: true,
  safeAreaInsetBottom: true,
}
