/**
 * lh-carousel —— 支付宝小程序原生 Carousel 组件（新组件族批次 1 收尾，wxapp 结构翻译）
 *
 * 原生 swiper 封装（不手写手势）：autoplay / interval / circular 映射 +
 * change 回发统一收口，自绘 dots（bottom / overlay 两位置）。纯逻辑在 share
 * core/carousel。平台差异：页内容由使用方在默认插槽直写原生 swiper-item
 * （AXML 无作用域插槽），页数经 count 传入供自绘 dots（见 logic.ts 头注释）；
 * swiper 原生事件走驼峰 onChange（支付宝事件命名约定）。受控（model-value
 * 传入）时 change 之外再回写 input。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { normalizePageIndex } from '@lh-ui/share/lib/core/carousel/logic'
import { buildCarouselViewState, isCarouselControlled } from './logic'
import type { LhCarouselProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhCarouselInstance extends AlipayComponentInstance {
  /** 当前页（实例侧真源，setData 同步给 current 绑定） */
  current: number
  isControlled(): boolean
  readProps(): LhCarouselProps
  refresh(): void
  commit(index: number): void
  onSwiperChange(event: { detail?: { current?: number } }): void
  onDotTap(event: { target?: { dataset?: { index?: number } } }): void
}

export function createLhCarouselOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: undefined },
      count: { type: null, value: 0 },
      autoplay: { type: null, value: 0 },
      loop: { type: null, value: true },
      indicator: { type: String, value: 'dots' },
      'indicator-position': { type: String, value: 'bottom' },
      height: { type: null, value: 200 },
      'show-arrow': { type: null, value: false },
      disabled: { type: Boolean, value: false },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      current: 0,
      count: 0,
      showDots: false,
      dots: [] as Array<{ index: number; classes: string[] }>,
      swiperAutoplay: false,
      swiperInterval: 3000,
      swiperCircular: true,
      ariaLabel: '',
    },

    observers: {
      'model-value, count, autoplay, loop, indicator, indicator-position, disabled, aria-label':
        function (this: LhCarouselInstance) {
          const props = this.readProps()
          if (props.modelValue !== undefined) {
            // 受控：外部推进页序
            this.current = props.modelValue
          }
          this.refresh()
        },
    },

    lifetimes: {
      attached(this: LhCarouselInstance) {
        const props = this.readProps()
        this.current = props.modelValue !== undefined ? props.modelValue : 0
        this.refresh()
      },
    },

    methods: {
      isControlled(this: LhCarouselInstance): boolean {
        return isCarouselControlled(this.readProps())
      },

      /** properties 归一为 logic 层 props（kebab-case 键在此收口） */
      readProps(this: LhCarouselInstance): LhCarouselProps {
        return normalizePropsKeys(this.properties) as unknown as LhCarouselProps
      },

      /** 依据当前页重建视图状态（页序归一在 share core） */
      refresh(this: LhCarouselInstance): void {
        const props = this.readProps()
        const view = buildCarouselViewState(props, this.current)
        this.current = view.current
        this.setData(view)
      },

      /** 页序收口：同值短路；对外广播 change，受控时再回写 input（v-model 语义） */
      commit(this: LhCarouselInstance, index: number): void {
        if (index === this.current) return
        this.current = index
        this.refresh()
        this.triggerEvent('change', { value: index })
        if (this.isControlled()) this.triggerEvent('input', { value: index })
      },

      /** swiper onChange 回发：手指 / autoplay / 编程 current 三来源统一进 commit */
      onSwiperChange(this: LhCarouselInstance, event: { detail?: { current?: number } }): void {
        const next = event?.detail?.current
        if (typeof next !== 'number') return
        const props = this.readProps()
        const count = Math.max(0, Math.floor(props.count ?? 0))
        this.commit(normalizePageIndex(next, count, props.loop !== false))
      },

      /** dot 点击跳页（支付宝事件对象：target.dataset） */
      onDotTap(this: LhCarouselInstance, event: { target?: { dataset?: { index?: number } } }): void {
        if (this.readProps().disabled) return
        const index = event?.target?.dataset?.index
        if (typeof index === 'number') this.commit(index)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCarouselOptions())
}
