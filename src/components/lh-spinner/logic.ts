/**
 * lh-spinner 组件逻辑胶水（引 share core 纯函数与常量）
 *
 * 【契约】与 plus / uniapp 的 Spinner props 对齐：size / color。
 * share 的 getSpinnerClassNames（根类名 + 尺寸修饰）与 LH_SPINNER_SIZE_PX
 * （尺寸 → 直径 px 映射）是真源；plus 未提供 type 变体 / label 插槽，端上同样不扩展。
 *
 * 【平台差异登记 · 视觉降级】
 * - share styles 的 spinner 图形是 **svg 描边环**（`circle` 标签 + stroke-dasharray
 *   双动画）；支付宝 AXML **无 svg 模板标签**（同 lh-empty 的 svg 插画降级先例），
 *   端上改为 view + border 圆环：三边 currentColor + 左边透明构成约四分之三圆弧
 *   （与 plus 的 dasharray 90 40 ≈ 72% 弧视觉同构，同 uniapp 小程序端方案）。
 * - 旋转动画**复用 share 的 `lh-spinner__circle` 类**（share styles 产物里该类带
 *   `animation: lh-spinner-rotate 0.9s linear infinite`，作用于 view 同样生效），
 *   不自造类名（红线 2）；描边虚移动画（`circle` 标签选择器）端上不匹配任何节点，
 *   属预期降级。是否随 lh-spinner-rotate 关键帧一并净化进 acss 产物需在
 *   支付宝开发者工具实测确认（风险登记 R3）。
 * - 描边宽度按直径 10% 内联计算（对齐 plus 的 stroke-width 5 / viewBox 50 比例，
 *   最小 1px 保证小尺寸可见）；颜色走根节点 color 内联 + currentColor 继承，
 *   未传 color 时继承外层文本色（与 plus 一致）。
 */
import { getSpinnerClassNames } from '@lh-ui/share/lib/core/spinner/logic'
import { LH_SPINNER_SIZE_PX } from '@lh-ui/share/lib/core/spinner/types'
import type { LhSpinnerSize } from '@lh-ui/share/lib/core/spinner/types'
import { styleToString } from '../../utils/props'

/** 加载指示组件的属性 */
export interface LhSpinnerProps {
  /** 尺寸（mini / small / medium / large / x-large，share LhSpinnerSize 契约） */
  size: LhSpinnerSize
  /** 旋转颜色（CSS color 值，未传时继承外层 currentColor） */
  color: string | undefined
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_SPINNER_DEFAULTS: LhSpinnerProps = {
  size: 'medium',
  color: undefined,
}

/** 计算 class 列表（share getSpinnerClassNames 真源：尺寸修饰） */
export function getSpinnerClasses(props: LhSpinnerProps): string[] {
  return getSpinnerClassNames({ size: props.size })
}

/** 直径 px（share LH_SPINNER_SIZE_PX 真源；防御性兜底 medium 档） */
export function getSpinnerDiameter(size: LhSpinnerSize): number {
  return LH_SPINNER_SIZE_PX[size] ?? LH_SPINNER_SIZE_PX.medium
}

/**
 * 根节点内联样式（styleToString 序列化为 AXML style 文本）：
 * 直径由 share LH_SPINNER_SIZE_PX 产出；color 仅在传入时声明，
 * 未传时省略以继承外层文本色（与 plus 的 currentColor 语义一致）。
 */
export function getSpinnerStyleText(props: LhSpinnerProps): string {
  const diameter = getSpinnerDiameter(props.size)
  const style: Record<string, string> = {
    width: `${diameter}px`,
    height: `${diameter}px`,
  }
  if (props.color !== undefined && props.color !== '') {
    style.color = props.color
  }
  return styleToString(style)
}

/**
 * 圆环内联样式（视觉降级载体，见头注释登记）：
 * view + border 圆环，旋转动画复用 share lh-spinner__circle 类。
 */
export function getSpinnerRingStyleText(props: LhSpinnerProps): string {
  const diameter = getSpinnerDiameter(props.size)
  const borderWidth = `${Math.max(1, diameter / 10)}px`
  return styleToString({
    'box-sizing': 'border-box',
    width: '100%',
    height: '100%',
    'border-radius': '50%',
    'border-style': 'solid',
    'border-width': borderWidth,
    'border-top-color': 'currentColor',
    'border-right-color': 'currentColor',
    'border-bottom-color': 'currentColor',
    'border-left-color': 'transparent',
  })
}

/** buildViewState：setData-ready 的完整视图状态 */
export function buildSpinnerViewState(props: LhSpinnerProps) {
  return {
    classes: getSpinnerClasses(props),
    spinnerStyle: getSpinnerStyleText(props),
    ringStyle: getSpinnerRingStyleText(props),
  }
}
