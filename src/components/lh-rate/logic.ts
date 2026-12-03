/**
 * lh-rate 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Rate props 对齐：value / max / allowHalf / readonly /
 * disabled / showText；事件 input / change。
 * share 的 clampRate（钳制）、getStarFill（每星 full/half/empty 档位）、
 * getRateClassNames（只读 / 禁用修饰）、getRateAriaText（分值文案模板）是真源。
 *
 * 【平台差异登记】
 * - 星形渲染：share styles/rate 的星是字体图形（color 控制填充态），端上用
 *   iconfont 字体节点 `<text class="lh-rate__star lh-iconfont lh-iconfont--star">`
 *   承载 glyph；半星（--half）走 share 的 background-clip 文字渐变裁切，表现以
 *   支付宝开发者工具实测为准。
 * - 图标集（star / star-filled）端上只有单个 star glyph，full / half / empty
 *   三态全部由颜色类（--full / --half / 基色）表达，不引第二个图标。
 * - aria 落图（2026-11-05 升级，替代原「getRateAria 不落图」简化）：share 的
 *   getRateAria 属性包在 logic 层展平为数据字段后逐属性绑定（见
 *   getRateAriaAttrs）；readonly 非 disabled 语义，share 包未承载不输出。
 * - 文案：分值文本走语言包 rate.stars（'{n} 星'），scoreTemplate 可覆盖；
 *   texts[] 逐星文案端上不支持（简化登记）。
 */
import {
  LH_RATE_MAX_DEFAULT,
  clampRate,
  getRateAria,
  getRateAriaText,
  getRateClassNames,
  getStarFill,
} from '@lh-ui/share/lib/core/rate/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'

/** 评分组件的属性 */
export interface LhRateProps {
  /** 当前分值 */
  value: number
  /** 星数上限 */
  max: number
  /** 是否允许半星 */
  allowHalf: boolean
  /** 是否只读 */
  readonly: boolean
  /** 是否禁用 */
  disabled: boolean
  /** 是否显示分值文本 */
  showText: boolean
  /** 分值文本模板（'{n} 星' 形态，未传时取语言包 rate.stars） */
  scoreTemplate: string
}

/** 默认值与 plus 的 withDefaults 对齐（max 走 share 常量 LH_RATE_MAX_DEFAULT） */
export const LH_RATE_DEFAULTS: LhRateProps = {
  value: 0,
  max: LH_RATE_MAX_DEFAULT,
  allowHalf: false,
  readonly: false,
  disabled: false,
  showText: false,
  scoreTemplate: '',
}

/** input / change 事件 detail 形态 */
export interface LhRateEventDetail {
  value: number
}

/** 星形视图只消费的字段集 */
interface LhRateStarsProps {
  value: number
  max: number
  allowHalf: boolean
  readonly: boolean
  disabled: boolean
}

/** 钳制后的分值（share clampRate 真源：非数值归 0，钳制到 [0, max]） */
export function getClampedValue(props: Pick<LhRateProps, 'value' | 'max'>): number {
  return clampRate(props.value, props.max)
}

/** 类名列表（share getRateClassNames 真源：--readonly / --disabled） */
export function getRateClasses(props: LhRateProps): string[] {
  return getRateClassNames({
    max: props.max,
    value: getClampedValue(props),
    allowHalf: props.allowHalf,
    readonly: props.readonly,
    disabled: props.disabled,
  })
}

/**
 * 预计算星形渲染视图（直接喂 setData）：
 * 每颗星带下标与 class 字符串（share getStarFill 真源决定 full/half/empty 档位，
 * 只读 / 禁用时追加 --static 取消手型）。
 */
export function buildRateStarsView(props: LhRateStarsProps): Array<{
  index: number
  key: string
  classes: string
}> {
  const value = getClampedValue(props)
  const static_ = props.readonly || props.disabled
  const stars: Array<{ index: number; key: string; classes: string }> = []
  for (let index = 1; index <= props.max; index += 1) {
    const fill = getStarFill(value, index, props.allowHalf)
    stars.push({
      index,
      key: String(index),
      classes: [
        'lh-rate__star',
        `lh-rate__star--${fill}`,
        ...(static_ ? ['lh-rate__star--static'] : []),
      ].join(' '),
    })
  }
  return stars
}

/** 分值文本（share getRateAriaText 真源：模板 '{n}' 插值，语言包 rate.stars 兜底） */
export function getRateScoreText(props: LhRateProps): string {
  return getRateAriaText(
    getClampedValue(props),
    props.scoreTemplate || lhlocale.t('rate.stars', '{n} 星'),
  )
}

/**
 * 评分 aria 属性包（share getRateAria 真源展平，落在组件根节点）
 *
 * role="slider"（APG rating 语义）+ aria-valuenow/min/max；aria-valuetext
 * 复用 getRateScoreText（语言包 rate.stars / scoreTemplate），优先于
 * valuenow 播报。valueNow 走 share clampRate 钳制后的分值。
 */
export interface LhRateAria {
  role: string
  valueNow: number
  valueMin: number
  valueMax: number
  disabled: boolean
  valueText: string
}

export function getRateAriaAttrs(props: LhRateProps): LhRateAria {
  const aria = getRateAria({
    value: getClampedValue(props),
    max: props.max,
    disabled: props.disabled,
    ariaValueText: getRateScoreText(props),
  })
  return {
    role: String(aria.role ?? 'slider'),
    valueNow: Number(aria['aria-valuenow']),
    valueMin: Number(aria['aria-valuemin']),
    valueMax: Number(aria['aria-valuemax']),
    disabled: aria['aria-disabled'] === true,
    valueText: String(aria['aria-valuetext'] ?? ''),
  }
}
