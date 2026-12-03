/**
 * lh-action-sheet 组件逻辑胶水（引 share core/action-sheet 纯函数）
 *
 * 【契约】与各端 ActionSheet props 对齐：modelValue（显隐，受控） /
 * items（分组 / 禁用 / color）/ title / cancelText / closeOnClickMask /
 * safeAreaInsetBottom；事件 select（detail { index, name }）/ cancel /
 * update:modelValue（detail { visible }，AXML 可绑定的等价回写通道，
 * 见组件头注释）。share 的 groupActionSheetItems（相邻同 group 划组）、
 * isActionSheetItemEnabled、canCloseActionSheet、showActionSheetCancel、
 * 类名与 aria 函数是行为真源。
 *
 * 【平台差异登记】
 * - **遮罩层无 share 类**：share 的 action-sheet 样式只画面板本体
 *  （「遮罩与 z-index 由各端 overlay 体系承载」，同 dialog 口径），
 *   遮罩为结构性元素用内联 fixed style + `--lh-bg-color-overlay`
 *   令牌实现（AGENTS 五：不得自造 class；与 lh-dropdown / lh-popover
 *   的层外拦截层同款纪律），z-index 取面板令牌 - 1（1149 < 1150）。
 * - **cancelText 三态**：'' = 显式隐藏取消按钮（share
 *   showActionSheetCancel 契约），未传 = locales 兜底文案——小程序
 *   String property 的 '' 哨兵无法区分二者，cancelText 声明
 *   `type: null`（任意类型，未传 = undefined）。
 * - 项级 color：'danger' 走 share --danger 修饰类；其他非空值按内联
 *   style 落地（share 样式的 color 契约收口在修饰类）。
 * - update:modelValue 的 detail 为 { visible }（modelValue 为布尔显隐），
 *   与 floating-panel 的 { index } 同款「detail 键 = 受控值语义」。
 */
import {
  getActionSheetAria,
  getActionSheetClassNames,
  getActionSheetItemClassNames,
  groupActionSheetItems,
  normalizeActionSheetItems,
  resolveActionSheetProps,
  showActionSheetCancel,
} from '@lh-ui/share/lib/core/action-sheet/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhActionSheetItem, LhActionSheetProps } from './types'
import { LH_ACTION_SHEET_DEFAULTS } from './types'

export type { LhActionSheetItem, LhActionSheetProps } from './types'

/** 视图项（直接喂 setData：模板零计算渲染） */
export interface LhActionSheetViewItem {
  /** 稳定键（原始下标，供 a:key + select 回传） */
  key: string
  /** 原始下标（select 事件回传使用方） */
  index: number
  /** 展示名称 */
  name: string
  /** 二级说明 */
  subname: string
  /** 禁用 */
  disabled: boolean
  /** 项级类名（share getActionSheetItemClassNames 真源） */
  classes: string
  /** 自定义文字色内联样式（'danger' 与空值不产） */
  itemStyle: string
}

/** 视图组（share groupActionSheetItems 的二维组渲染形态） */
export interface LhActionSheetViewGroup {
  /** 组内项（含原始下标） */
  items: LhActionSheetViewItem[]
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhActionSheetViewState {
  [key: string]: unknown
  /** 当前显隐（modelValue 解析后；遮罩 nodes 的渲染门控） */
  visible: boolean
  /** 根类名（lh-action-sheet + --visible / --safe-area 修饰） */
  classes: string[]
  /** 分组视图（组间分隔线由 share styles 的 `__group + __group` 承载） */
  groups: LhActionSheetViewGroup[]
  /** 取消按钮是否渲染（share showActionSheetCancel 真源） */
  showCancel: boolean
  /** 取消按钮文案（props.cancelText 未传时 locales 兜底） */
  cancelLabel: string
  /** 无障碍角色（恒 dialog） */
  ariaRole: string
  /** 根可达名称（标题优先，否则 share 兜底标识） */
  ariaLabel: string
}

/**
 * 预计算分组视图（直接喂 setData）：
 * share groupActionSheetItems 按相邻 group 划二维组，组内项回填原始
 * 下标（select 事件契约回传 index）；color='danger' 走修饰类，其他
 * 非空色值走内联 style。
 */
export function buildActionSheetGroups(props: LhActionSheetProps): LhActionSheetViewGroup[] {
  const items = normalizeActionSheetItems(props.items)
  const groups = groupActionSheetItems(items)
  let cursor = 0
  return groups.map((group: LhActionSheetItem[]) => {
    const viewItems = group.map((item: LhActionSheetItem) => {
      const index = cursor
      cursor += 1
      const color = item.color ?? ''
      return {
        key: `item-${index}`,
        index,
        name: String(item.name ?? ''),
        subname: String(item.subname ?? ''),
        disabled: item.disabled === true,
        classes: getActionSheetItemClassNames(item).join(' '),
        itemStyle: color && color !== 'danger' ? `color: ${color};` : '',
      }
    })
    return { items: viewItems }
  })
}

/** 取消按钮文案：显式传值优先，未传走 share locales 兜底（空串隐藏） */
export function getActionSheetCancelLabel(cancelText: string | undefined): string {
  return cancelText || lhlocale.t('ariaLabels.cancel', '取消')
}

/**
 * 构建根视图状态：根类名 / 分组视图 / 取消按钮 / aria。
 *
 * 根类名的 --visible 修饰由 share resolveActionSheetProps 后的
 * modelValue 驱动（面板 translateY 进出动画由样式承载）。
 */
export function createLhActionSheetViewState(props: LhActionSheetProps): LhActionSheetViewState {
  const resolved = resolveActionSheetProps(props)
  const visible = resolved.modelValue ?? LH_ACTION_SHEET_DEFAULTS.modelValue
  return {
    visible,
    classes: getActionSheetClassNames({ visible, safeAreaInsetBottom: resolved.safeAreaInsetBottom }),
    groups: buildActionSheetGroups(props),
    showCancel: showActionSheetCancel(resolved.cancelText),
    cancelLabel: getActionSheetCancelLabel(resolved.cancelText),
    ariaRole: 'dialog',
    ariaLabel: getActionSheetAria(resolved.title),
  }
}
