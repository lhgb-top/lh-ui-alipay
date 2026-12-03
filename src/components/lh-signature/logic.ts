/**
 * lh-signature 组件逻辑胶水（引 share core/signature 纯函数）
 *
 * 笔迹平滑（二次贝塞尔插值）、点重采样、快照（undo 栈）与重绘真源全部在
 * share core/signature（core 单测唯一一份在 share 仓）；本层只做端侧视图
 * 状态映射：根类名（BEM 与 share styles/signature 逐一对齐）、画布高度、
 * 空态占位文案（语言包通路 + 兜底常量）、aria 可达名称，以及 canvas 取色
 * 兜底（canvas 2d 不解析 var(--lh-*)，见常量登记）。
 *
 * 【橡皮擦登记】share 的快照只携带 points，不含笔迹模式（墨 / 橡皮）；
 * undo 后 redrawSnapshot 重绘时按**当前 props.eraser** 统一合成模式，
 * 历史橡皮擦笔迹会被重绘为普通墨色（端差异降级，已登记组件头注释）。
 */
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhSignatureProps } from './types'

export type { LhSignatureProps } from './types'

/**
 * canvas 取色兜底常量（亮色令牌值）
 *
 * canvas 2d 的 strokeStyle 只接受具体色值，不解析 var(--lh-*)（端能力限制）：
 * pen-color / background-color 未显式传入时取下列常量；值与 share theme
 * 亮色令牌一一对应（--lh-text-primary: #1D2129 / --lh-bg-color: #FFFFFF）。
 * 暗色模式下 canvas 笔色不随 .dark 切换，需暗色笔请显式传 pen-color。
 */
export const LH_SIGNATURE_CANVAS_FALLBACK_COLORS: { pen: string; bg: string } = {
  pen: '#1D2129',
  bg: '#FFFFFF',
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhSignatureViewState {
  [key: string]: unknown
  /** 根类名（lh-signature + disabled / eraser 修饰） */
  classes: string[]
  /** 画布高度 px（根节点内联高度与 canvas 后备存储基准） */
  canvasHeight: number
  /** 无障碍角色（恒 img） */
  ariaRole: string
  /** 无障碍可达名称（空 / 非空两态语义） */
  ariaLabel: string
  /** 空态占位文案（语言包通路，兜底「请签名」） */
  placeholder: string
  /** 是否无笔迹（驱动空态占位显隐） */
  empty: boolean
}

/**
 * canvas 绘制用色（strokeStyle 只认具体色值，见常量头注释）
 *
 * pen-color 未传或为空串取兜底笔色；background-color 未传返回空串
 * （画布保持透明，空态判定走 alpha 通道）。
 */
export function resolveSignatureCanvasColors(
  props: LhSignatureProps,
): { penColor: string; backgroundColor: string } {
  return {
    penColor: props.penColor || LH_SIGNATURE_CANVAS_FALLBACK_COLORS.pen,
    backgroundColor: props.backgroundColor || '',
  }
}

/**
 * 根类名：lh-signature + 禁用 / 橡皮擦修饰（share styles 真源）。
 */
export function getSignatureClasses(props: LhSignatureProps): string[] {
  const classes = ['lh-signature']
  if (props.disabled) classes.push('lh-signature--disabled')
  if (props.eraser) classes.push('lh-signature--eraser')
  return classes
}

/**
 * 空态占位文案：语言包通路（share 尚无 signature 语言包键，以兜底常量
 * 承载；share 补键后自动生效，与 lh-list 的 finished 文案同款口径）。
 */
export function getSignaturePlaceholder(): string {
  return lhlocale.t('signature.placeholder', '请签名')
}

/**
 * 无障碍可达名称：语言包通路 + 空 / 非空两态语义（读屏需承载画布状态，
 * 否则只得到「图片」）。
 */
export function getSignatureAriaLabel(empty: boolean): string {
  return empty
    ? lhlocale.t('signature.ariaEmpty', '签名画布，请签名')
    : lhlocale.t('signature.ariaFilled', '签名画布，已签内容')
}

/**
 * 构建根视图状态：根类名 / 画布高度 / 空态文案 / aria。
 */
export function createLhSignatureViewState(
  props: LhSignatureProps,
  empty: boolean,
): LhSignatureViewState {
  return {
    classes: getSignatureClasses(props),
    canvasHeight: props.height ?? 200,
    ariaRole: 'img',
    ariaLabel: getSignatureAriaLabel(empty),
    placeholder: getSignaturePlaceholder(),
    empty,
  }
}
