/**
 * lh-carousel 组件逻辑胶水（引 share core/carousel 纯函数）
 *
 * 原生 swiper 封装形态：页序数学（归一 / 循环取模）全部复用 share core/carousel；
 * 本层产出 swiper 绑定视图状态（current / autoplay / interval / circular / dots），
 * 并把 swiper 的 change 回发与 dot 点击统一收口到 commit。
 *
 * 平台差异（登记）：页内容由使用方在默认插槽直写原生 swiper-item（AXML 无作用域
 * 插槽，无法数据驱动渲染任意页模板），页数经 count 传入供自绘 dots；showArrow
 * 为 web 桌面端形态，本端不渲染。与 wxapp lh-carousel 同构。
 */
import {
  getCarouselAria,
  getCarouselClassNames,
  getCarouselDotClassNames,
  normalizePageIndex,
} from '@lh-ui/share/lib/core/carousel/logic'
import type { LhCarouselProps } from './types'

export type { LhCarouselProps } from './types'

/** swiper autoplay 关闭时 interval 的占位值（不参与行为，仅满足 prop 类型） */
const LH_CAROUSEL_INTERVAL_FALLBACK = 3000

/** carousel 视图状态（axml 绑定 + swiper prop 映射；索引签名供 setData 直传） */
export interface LhCarouselViewState {
  [key: string]: unknown
  classes: string[]
  current: number
  count: number
  showDots: boolean
  dots: Array<{ index: number; classes: string[] }>
  swiperAutoplay: boolean
  swiperInterval: number
  swiperCircular: boolean
  ariaLabel: string
}

/** swiper 视图状态（类名 / 当前页 / 自绘 dots / autoplay 映射 / 可达名称） */
export function buildCarouselViewState(
  props: LhCarouselProps,
  current: number,
): LhCarouselViewState {
  const count = Math.max(0, Math.floor(props.count ?? 0))
  const safeCurrent = normalizePageIndex(current, count, props.loop !== false)
  const aria = getCarouselAria({
    label: props.ariaLabel || undefined,
    current: safeCurrent,
    count,
  })
  return {
    classes: getCarouselClassNames({
      indicator: props.indicator,
      indicatorPosition: props.indicatorPosition,
      disabled: props.disabled,
    }),
    current: safeCurrent,
    count,
    showDots: props.indicator !== 'none' && count > 0,
    dots: Array.from({ length: count }, (_, index) => ({
      index,
      classes: getCarouselDotClassNames(index === safeCurrent),
    })),
    swiperAutoplay: !props.disabled && !!props.autoplay && props.autoplay > 0 && count > 1,
    swiperInterval:
      props.autoplay && props.autoplay > 0 ? props.autoplay : LH_CAROUSEL_INTERVAL_FALLBACK,
    swiperCircular: props.loop !== false && count > 1,
    ariaLabel: aria['aria-label'],
  }
}

/** 受控判定：model-value 传入即为受控（外部推进，组件不自驱动） */
export function isCarouselControlled(props: LhCarouselProps): boolean {
  return props.modelValue !== undefined
}
