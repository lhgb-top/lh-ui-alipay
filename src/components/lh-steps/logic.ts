/**
 * lh-steps 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Steps props 对齐：current / direction /
 * clickable / status（整体覆盖状态）；事件 input（current 通路）/ change。
 * share 的 getStepStatus（步骤状态派生）、getStepsClassNames（根类名）、
 * getStepClassNames（步骤项类名）、getStepsLineLastIndices（横向折行行末项）
 * 是真源。
 *
 * 【平台差异登记】
 * - 步骤数据走 items prop（数据驱动数组），替代 plus / uniapp 的 step-item
 *   插槽子组件（原生小程序 relations 联动复杂，同 lh-dropdown 先例）。
 * - share 的 getStepClassNames 不输出「末项」类名（结构性 :last-child 承担），
 *   ACSS 不支持 :not()/结构性伪类，build-styles 已剥离：连接线对**所有**步骤
 *   项绘制，末项 / 行末项的隐藏全部交给 --line-last 类（与 uniapp 端同款）。
 * - 横向折行的 offsetTops 由端上 createSelectorQuery 批量测量各 item 的
 *   offsetTop 喂 share 的 getStepsLineLastIndices（组件 attached / ready 及
 *   items 变化后测量，见 lh-steps.ts）；测量失败 / 结果不合法时回退
 *   单行估算（折行不可检测，仅标记全局末项，见 buildEstimatedStepsOffsetTops）。
 *   纵向无折行，直接标记全局末项。
 */
import {
  getStepClassNames,
  getStepStatus,
  getStepsClassNames,
  getStepsLineLastIndices,
} from '@lh-ui/share/lib/core/steps/logic'
import type {
  LhStepStatus,
  LhStepsDirection,
} from '@lh-ui/share/lib/core/steps/types'

/** 步骤项（数据驱动形态） */
export interface LhStepsItem {
  /** 步骤标题 */
  title: string
  /** 步骤描述 */
  description?: string
  /** 自定义图标名（iconfont 字体类，未传时 finish/error 用勾叉，其余显示序号） */
  icon?: string
}

/** 步骤条组件的属性 */
export interface LhStepsProps {
  /** 当前步骤索引（0 起） */
  current: number
  /** 方向 */
  direction: LhStepsDirection
  /** 步骤是否可点击导航 */
  clickable: boolean
  /** 整体覆盖所有步骤的状态（未传时按 current 派生） */
  status: LhStepStatus | undefined
  /** 步骤数据（数据驱动形态，替代插槽子组件） */
  items: LhStepsItem[]
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_STEPS_DEFAULTS: LhStepsProps = {
  current: 0,
  direction: 'horizontal',
  clickable: false,
  status: undefined,
  items: [] as LhStepsItem[],
}

/**
 * 横向步骤项的估算行高（px）。
 * 测量回退分支的口径参考：以「圆圈 28px + 标题行高」估算单步行高。回退
 * 时按「未折行单行」估算（见 buildEstimatedStepsOffsetTops），行高本身不
 * 影响 share getStepsLineLastIndices 的输出（只比较相邻 top 是否相等），
 * 保留常量用于跨端口径登记与单测基线。
 */
export const LH_STEPS_ESTIMATED_ROW_HEIGHT = 44

/**
 * 单行估算的 offsetTops（测量回退分支专用，单测可直测）：
 * 横向折行不可检测时按「未折行单行」估算——全部项同一 top，喂 share
 * getStepsLineLastIndices 仅输出全局末项（连接线除末项外全部保留，
 * 与 uniapp 端未测量时 [total-1] 的默认口径一致；此前按行高递增的估算
 * 会让 share 真源把每项都判成行末、隐藏全部连接线，为注释与实现分歧，
 * 2026-11-05 修正为单行口径）。
 */
export function buildEstimatedStepsOffsetTops(itemCount: number): number[] {
  const offsetTops: number[] = []
  for (let i = 0; i < itemCount; i++) offsetTops.push(0)
  return offsetTops
}

/**
 * 校验 SelectorQuery 批量测量的 offsetTops 是否可喂纯函数：
 * 数组长度必须与 itemCount 一致（selectAll 顺序与 items 渲染序一致），
 * 每项为有限数字（老基础库 / 节点未渲染时会回 null / undefined）。
 */
export function isValidStepsOffsetTops(
  measuredTops: unknown,
  itemCount: number,
): measuredTops is number[] {
  if (!Array.isArray(measuredTops) || measuredTops.length !== itemCount) return false
  return measuredTops.every((top) => typeof top === 'number' && Number.isFinite(top))
}

/**
 * 不画连接线的步骤项索引（测量优先、估算兜底）：
 * - 纵向：无折行，只有全局末项（ACSS 剥离 :not(:last-child) 后末项连接线
 *   由 --line-last 类接管）
 * - 横向：measuredTops 合法时喂真实 offsetTop（相邻项纵向偏移不同即折行）；
 *   否则回退 buildEstimatedStepsOffsetTops 单行估算（仅标记全局末项），
 *   保证任何测量异常下连接线状态仍有确定输出。
 */
export function resolveStepsLineLastIndices(
  itemCount: number,
  direction: LhStepsDirection,
  measuredTops?: number[] | null,
): number[] {
  if (itemCount <= 0) return []
  if (direction === 'vertical') return [itemCount - 1]
  if (isValidStepsOffsetTops(measuredTops, itemCount)) {
    return getStepsLineLastIndices(measuredTops)
  }
  return getStepsLineLastIndices(buildEstimatedStepsOffsetTops(itemCount))
}

/**
 * 旧入口（等高估算）保留兼容：等价于 resolveStepsLineLastIndices 不传测量值。
 * 偏好新代码传 measuredTops（组件层测量通路）。
 */
export function buildStepsLineLastIndices(
  itemCount: number,
  direction: LhStepsDirection,
): number[] {
  return resolveStepsLineLastIndices(itemCount, direction, null)
}

/** 根 class 列表（share getStepsClassNames 真源：方向修饰） */
export function getStepsClasses(props: LhStepsProps): string[] {
  return getStepsClassNames(props.direction)
}

/** 单步状态（share getStepStatus 真源：forced 整体覆盖，否则按 current 派生） */
export function getStepStatusAt(props: LhStepsProps, index: number): LhStepStatus {
  return getStepStatus({ index, current: props.current, forced: props.status })
}

/**
 * 预计算步骤项视图（直接喂 setData）：
 * 每项含标题 / 描述 / 拼接好的 class 字符串 / 图标渲染信息（iconfont 名或
 * 序号文本）/ aria-current，模板零计算渲染。
 * 图标规则：自定义 icon > finish 勾（lh-iconfont--check）> error 叉
 * （lh-iconfont--close）> 序号（index + 1）。
 * @param measuredTops 组件层 createSelectorQuery 批量测量的 item offsetTop；
 *   不传 / 不合法时回退等高估算（连接线状态仍完整，只是不识别折行）。
 */
export function buildStepsItems(
  props: LhStepsProps,
  measuredTops?: number[] | null,
): Array<{
  key: string
  title: string
  description: string
  classes: string
  iconText: string
  iconFontClass: string
  ariaCurrent: string
}> {
  const lineLastIndices = resolveStepsLineLastIndices(props.items.length, props.direction, measuredTops)
  return props.items.map((item, index) => {
    const status = getStepStatusAt(props, index)
    const lineLast = lineLastIndices.includes(index)
    const classes = getStepClassNames({ status, clickable: props.clickable, lineLast })
    let iconName = ''
    let iconText = String(index + 1)
    if (item.icon) {
      iconName = item.icon
      iconText = ''
    } else if (status === 'finish') {
      iconName = 'check'
      iconText = ''
    } else if (status === 'error') {
      iconName = 'close'
      iconText = ''
    }
    return {
      key: String(index),
      title: item.title,
      description: item.description ?? '',
      classes: classes.join(' '),
      iconText,
      iconFontClass: iconName ? `lh-iconfont lh-iconfont--${iconName}` : '',
      ariaCurrent: status === 'process' ? 'step' : '',
    }
  })
}
