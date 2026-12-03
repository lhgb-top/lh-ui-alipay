/**
 * lh-color-picker 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 ColorPicker props 对齐（端内可行子集）：
 * model-value / format / show-alpha / predefine / size / disabled /
 * clearable / placeholder。事件 change / clear / visible-change（wxapp 的
 * update:model-value 端上以 change 承载，见 ts 层头注释）。share 的
 * parseColorString / formatColor / rgbToHsv / hsvToRgb / clamp* 系列是真源。
 *
 * 【端内机制】触发器（色块 + 值 + 清除）+ 组件树内 fixed 面板（饱和度板
 * + 色相 / 透明度滑杆 + predefine 色块 + hex/rgb 输入）。拖拽与 wxapp /
 * uniapp MP 分支同款：onTouchStart 记轴并预热度量、onTouchMove 用
 * touches[0] 相对 rect 换算实时提交、onTouchEnd 收会话；输入走
 * onConfirm / onBlur 两步提交。
 *
 * 【端内降级登记】
 * - 饱和度板背景为当前色相的 hsl 纯色（wxapp / uniapp MP 分支同款；
 *   「横向白→纯色、纵向透明→黑」双层渐变 share styles 无此规则，端上
 *   不私自补视觉，留 share 侧统一补）
 * - 键盘微调（APG slider pattern）不接入：MP 无键盘事件；aria 属性按
 *   端侧轻量纯函数落图（触发器 role=button + aria-expanded/disabled/label，
 *   面板 role=dialog，滑杆 role=slider + aria-label/valuenow，见下方函数）
 */
import {
  clampColorAlpha,
  clampColorHue,
  clampColorRatio,
  formatColor,
  getColorPickerClassNames,
  hsvToRgb,
  parseColorString,
  rgbToHsv,
} from '@lh-ui/share/lib/core/color-picker/logic'
import type { LhColorFormat, LhColorHsv, LhColorRgb } from '@lh-ui/share/lib/core/color-picker/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { styleToString } from '../../utils/props'

/** 拖拽轴 */
export type LhColorDragAxis = 'saturation' | 'hue' | 'alpha'

/** color-picker 组件的属性（端内可行子集） */
export interface LhColorPickerProps {
  /** 当前颜色（hex / rgb 字符串，空串为未选） */
  modelValue: string
  /** 输出格式 */
  format: string
  /** 透明度滑杆 */
  showAlpha: boolean
  /** 预设色板（hex / rgb 字符串数组） */
  predefine: string[]
  /** 尺寸 */
  size: LhComponentSize | ''
  /** 禁用 */
  disabled: boolean
  /** 可清空 */
  clearable: boolean
  /** 占位符 */
  placeholder: string
}

/** 默认值与 plus / wxapp 的默认值一致（端内可行子集） */
export const LH_COLOR_PICKER_DEFAULTS: LhColorPickerProps = {
  modelValue: '',
  format: 'hex',
  showAlpha: false,
  predefine: [],
  size: 'medium',
  disabled: false,
  clearable: false,
  placeholder: '',
}

/** 触发器 class 列表（share getColorPickerClassNames 真源 + --empty 修饰） */
export function getColorPickerClasses(
  props: LhColorPickerProps,
  open: boolean,
  hasValue: boolean,
): string[] {
  const classes = getColorPickerClassNames({
    size: props.size,
    disabled: props.disabled,
    open,
  })
  if (!hasValue) classes.push('lh-color-picker--empty')
  return classes
}

/** model-value → hsv 初始态（解析失败回退红色） */
export function hsvFromModelValue(modelValue: string): LhColorHsv {
  const rgb = parseColorString(modelValue)
  if (!rgb) return { h: 0, s: 1, v: 1, a: 1 }
  return rgbToHsv(rgb)
}

/** 输入草稿 / 预设色 → hsv（parseColorString 真源解析，非法返回 null） */
export function parseToHsv(input: string): LhColorHsv | null {
  const rgb = parseColorString(input)
  return rgb ? rgbToHsv(rgb) : null
}

/** hsv → 输出字符串（share formatColor 真源） */
export function formatFromHsv(hsv: LhColorHsv, format: string): string {
  const rgb = hsvToRgb(hsv)
  const normalized = format === 'rgb' ? 'rgb' : 'hex'
  return formatColor(rgb, normalized as LhColorFormat)
}

/** 触摸点 → 轴比值（0~1 clamp，share clampColorRatio 真源） */
export function ratioFromPoint(
  point: { x: number; y: number },
  rect: { left: number; top: number; width: number; height: number },
): { x: number; y: number } {
  const width = rect.width > 0 ? rect.width : 1
  const height = rect.height > 0 ? rect.height : 1
  return {
    x: clampColorRatio((point.x - rect.left) / width),
    y: clampColorRatio((point.y - rect.top) / height),
  }
}

/** 拖拽换算（wxapp / uniapp MP 分支同构）：饱和度板 s/v、色相 h、透明度 a */
export function applyPointerToHsv(
  hsv: LhColorHsv,
  axis: LhColorDragAxis,
  point: { x: number; y: number },
  rect: { left: number; top: number; width: number; height: number },
): LhColorHsv {
  const ratio = ratioFromPoint(point, rect)
  if (axis === 'saturation') {
    return { ...hsv, s: ratio.x, v: clampColorRatio(1 - ratio.y) }
  }
  if (axis === 'hue') {
    return { ...hsv, h: clampColorHue(Math.round(ratio.x * 360)) }
  }
  return { ...hsv, a: clampColorAlpha(Math.round(ratio.x * 100) / 100) }
}

/** 饱和度板背景（当前色相纯色，wxapp / uniapp MP 分支同款） */
export function buildSaturationStyle(hsv: LhColorHsv): string {
  return styleToString({
    'background-color': 'hsl(' + Math.round(hsv.h) + ', 100%, 50%)',
  })
}

/** 饱和度指针位置（s 横向、v 纵向取反） */
export function buildPointerStyle(hsv: LhColorHsv): string {
  return styleToString({
    left: Math.round(hsv.s * 100) + '%',
    top: Math.round((1 - hsv.v) * 100) + '%',
  })
}

/** 滑杆拇指位置（hue 0~360 / alpha 0~1 统一为 0~1 比值） */
export function buildThumbStyle(ratio: number): string {
  return styleToString({ left: Math.round(clampColorRatio(ratio) * 100) + '%' })
}

/** 预设色板视图（parseColorString 真源解析，非法色跳过） */
export function buildPredefineSwatches(predefine: string[]): Array<{ color: string }> {
  return (predefine ?? [])
    .map((raw) => parseColorString(raw))
    .filter((rgb): rgb is LhColorRgb => rgb !== null)
    .map((rgb) => ({ color: formatColor(rgb, 'hex') }))
}

/** 弹层初始 style（隐藏占位，度量完成后替换） */
export function getInitialPopperStyle(): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    'pointer-events': 'auto',
  })
}

/** 弹层最终 style（度量结果，面板定宽 232px 由 share 样式承载） */
export function buildPopperStyle(top: number, left: number, zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: Math.round(top) + 'px',
    left: Math.round(left) + 'px',
    visibility: 'visible',
    'pointer-events': 'auto',
    'z-index': String(zIndex),
  })
}

/** 遮罩 style（全屏透明，捕获点击用于关闭） */
export function buildMaskStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'z-index': String(zIndex),
  })
}

/**
 * 触发器的 aria 属性（share core 无 color-picker 专属 aria，端侧轻量纯函数）：
 * role=button + aria-expanded + aria-disabled + aria-label（placeholder 兜底，
 * 文案走语言包真源）。
 */
export interface LhColorPickerTriggerAria {
  role: string
  expanded: boolean
  disabled: boolean
  label: string
}

export function getColorPickerTriggerAriaFields(
  props: LhColorPickerProps,
  visible: boolean,
): LhColorPickerTriggerAria {
  return {
    role: 'button',
    expanded: visible,
    disabled: props.disabled,
    label: props.placeholder || lhlocale.t('colorPicker.placeholder', '选择颜色'),
  }
}

/** 面板的 aria（端侧轻量纯函数）：role=dialog（弹出层语义） */
export function getColorPickerPanelRole(): string {
  return 'dialog'
}

/**
 * 滑杆的 aria 属性（端侧轻量纯函数，APG slider pattern）：
 * role=slider + aria-label（语言包真源）+ aria-valuenow / valuemin / valuemax。
 *
 * - 饱和度板：水平轴为饱和度 s（0~100）
 * - 色相杆：h（0~360）
 * - 透明度杆：a（0~100）
 */
export interface LhColorPickerSliderAria {
  role: string
  label: string
  valueNow: number
  valueMin: number
  valueMax: number
}

export function getColorPickerSliderAria(
  axis: LhColorDragAxis,
  hsv: LhColorHsv,
): LhColorPickerSliderAria {
  if (axis === 'hue') {
    return {
      role: 'slider',
      label: lhlocale.t('colorPicker.hue', '色相'),
      valueNow: Math.round(hsv.h),
      valueMin: 0,
      valueMax: 360,
    }
  }
  if (axis === 'alpha') {
    return {
      role: 'slider',
      label: lhlocale.t('colorPicker.alpha', '透明度'),
      valueNow: Math.round(hsv.a * 100),
      valueMin: 0,
      valueMax: 100,
    }
  }
  return {
    role: 'slider',
    label: lhlocale.t('colorPicker.saturation', '饱和度'),
    valueNow: Math.round(hsv.s * 100),
    valueMin: 0,
    valueMax: 100,
  }
}
