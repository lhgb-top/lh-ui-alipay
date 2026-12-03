/**
 * lh-carousel 单测：端侧 logic 胶水（swiper 封装形态）
 *
 * 页序数学真源在 share core/carousel（core 单测唯一一份在 share 仓）；
 * 这里只测 alipay 端的视图状态映射与收口语义。
 */
import { describe, expect, it } from 'vitest'
import {
  buildCarouselViewState,
  isCarouselControlled,
} from '../../src/components/lh-carousel/logic'
import { createLhCarouselOptions } from '../../src/components/lh-carousel/lh-carousel'
import {
  LH_CAROUSEL_DEFAULTS,
  type LhCarouselProps,
} from '../../src/components/lh-carousel/types'

/** 单测基准 props：DEFAULTS 展开 + count=3（多页场景） */
const base: LhCarouselProps = { ...LH_CAROUSEL_DEFAULTS, count: 3 }

describe('lh-carousel logic（swiper 视图状态映射）', () => {
  it('默认值与 LH_CAROUSEL_DEFAULTS 一致（properties 与单测的对齐基准）', () => {
    expect(LH_CAROUSEL_DEFAULTS.count).toBe(0)
    expect(LH_CAROUSEL_DEFAULTS.autoplay).toBe(0)
    expect(LH_CAROUSEL_DEFAULTS.loop).toBe(true)
    expect(LH_CAROUSEL_DEFAULTS.indicator).toBe('dots')
    expect(LH_CAROUSEL_DEFAULTS.indicatorPosition).toBe('bottom')
    expect(LH_CAROUSEL_DEFAULTS.height).toBe(200)
    expect(LH_CAROUSEL_DEFAULTS.disabled).toBe(false)
  })

  it('根类名 / dots 产出（BEM 真源 share core）', () => {
    const view = buildCarouselViewState(base, 0)
    expect(view.classes).toContain('lh-carousel')
    expect(view.classes).toContain('lh-carousel--indicator-dots')
    expect(view.classes).toContain('lh-carousel--indicator-bottom')
    expect(view.showDots).toBe(true)
    expect(view.dots).toHaveLength(3)
    expect(view.dots[0].classes).toContain('lh-carousel__dot--active')
    expect(view.dots[1].classes).not.toContain('lh-carousel__dot--active')
  })

  it('overlay 位置与 none 形态', () => {
    const overlay = buildCarouselViewState({ ...base, indicatorPosition: 'overlay' }, 0)
    expect(overlay.classes).toContain('lh-carousel--indicator-overlay')

    const none = buildCarouselViewState({ ...base, indicator: 'none' }, 0)
    expect(none.showDots).toBe(false)
    expect(none.classes).not.toContain('lh-carousel--indicator-bottom')
  })

  it('autoplay / circular 映射（0 不自动；单页不循环）', () => {
    expect(buildCarouselViewState(base, 0).swiperAutoplay).toBe(false)
    const on = buildCarouselViewState({ ...base, autoplay: 3000 }, 0)
    expect(on.swiperAutoplay).toBe(true)
    expect(on.swiperInterval).toBe(3000)
    const off = buildCarouselViewState({ ...base, autoplay: 3000, disabled: true }, 0)
    expect(off.swiperAutoplay).toBe(false)
    const single = buildCarouselViewState({ ...base, count: 1 }, 0)
    expect(single.swiperCircular).toBe(false)
  })

  it('页序归一：越界回绕（loop）与钳制（非 loop）', () => {
    expect(buildCarouselViewState(base, 3).current).toBe(0)
    expect(buildCarouselViewState(base, -1).current).toBe(2)
    const noLoop = buildCarouselViewState({ ...base, loop: false }, 7)
    expect(noLoop.current).toBe(2)
  })

  it('count 为 0 时不渲染指示器；受控判定成立', () => {
    const empty = buildCarouselViewState({ ...base, count: 0 }, 0)
    expect(empty.showDots).toBe(false)
    expect(empty.dots).toHaveLength(0)

    expect(isCarouselControlled(base)).toBe(false)
    expect(isCarouselControlled({ ...base, modelValue: 1 })).toBe(true)
  })

  it('properties 默认值与 LH_CAROUSEL_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhCarouselOptions().properties as Record<string, { value?: unknown }>
    expect(props.count?.value).toBe(LH_CAROUSEL_DEFAULTS.count)
    expect(props.autoplay?.value).toBe(LH_CAROUSEL_DEFAULTS.autoplay)
    expect(props.loop?.value).toBe(LH_CAROUSEL_DEFAULTS.loop)
    expect(props.indicator?.value).toBe(LH_CAROUSEL_DEFAULTS.indicator)
    expect(props['indicator-position']?.value).toBe(LH_CAROUSEL_DEFAULTS.indicatorPosition)
    expect(props.height?.value).toBe(LH_CAROUSEL_DEFAULTS.height)
    expect(props.disabled?.value).toBe(LH_CAROUSEL_DEFAULTS.disabled)
  })
})
