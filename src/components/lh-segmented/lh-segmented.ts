/**
 * lh-segmented —— 支付宝小程序原生 Segmented 组件
 *
 * 【契约】props 与各端对齐：modelValue / options / disabled / block；
 * 事件 input / change。选项规范化与整组禁用判定全部走 share core 纯函数
 * （logic 层包装）。
 *
 * 【平台差异登记】
 * - 键盘方向键导航不实现（小程序无键盘事件，uniapp 也仅 H5 启用）。
 * - 选中滑块为纯 CSS 过渡（share 的 --checked 修饰），模板不补滑块元素。
 * - 选项禁用外观：share 样式走 :disabled 伪类（view 不匹配），端上仅拦截
 *   点击，不补自造类名（红线 2）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_SEGMENTED_DEFAULTS,
  buildSegmentedOptions,
  getSegmentedClasses,
  getNextSegmentedValue,
} from './logic'
import type { LhSegmentedProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhSegmentedInstance extends AlipayComponentInstance {
  buildViewState(props: LhSegmentedProps): Record<string, unknown>
}

export function createLhSegmentedOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: null, value: LH_SEGMENTED_DEFAULTS.modelValue },
      options: { type: Array, value: LH_SEGMENTED_DEFAULTS.options },
      disabled: { type: Boolean, value: LH_SEGMENTED_DEFAULTS.disabled },
      block: { type: Boolean, value: LH_SEGMENTED_DEFAULTS.block },
    },

    data: {
      classes: [] as string[],
      segments: [] as Array<{
        key: string
        label: string
        value: string | number
        disabled: boolean
        selected: boolean
        classes: string
      }>,
    },

    observers: {
      'model-value, options, disabled, block': function (this: LhSegmentedInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSegmentedProps))
      },
    },

    lifetimes: {
      attached(this: LhSegmentedInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhSegmentedProps))
      },
    },

    methods: {
      buildViewState(props: LhSegmentedProps) {
        return {
          classes: getSegmentedClasses(props),
          segments: buildSegmentedOptions(props),
        }
      },
      onSegmentTap(this: LhSegmentedInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhSegmentedProps
        const index = Number(e.currentTarget?.dataset?.index)
        const segment = (this.data.segments as Array<{ value: string | number }>)[index]
        if (!segment) return
        const value = getNextSegmentedValue(props, segment.value)
        if (value === undefined) return
        this.triggerEvent('input', { value })
        this.triggerEvent('change', { value })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSegmentedOptions())
}
