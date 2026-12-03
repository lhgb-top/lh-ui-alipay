/**
 * lh-statistic —— 支付宝小程序原生 Statistic 组件
 *
 * 结构对齐 share styles/statistic：title / content(prefix + value + suffix)。
 * 展示值在 logic 层预计算为字符串（toFixed / 千分位模板里做不了）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { LH_STATISTIC_DEFAULTS, getStatisticClasses, getStatisticDisplayValue } from './logic'
import type { LhStatisticProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhStatisticInstance extends AlipayComponentInstance {
  buildViewState(props: LhStatisticProps): Record<string, unknown>
}

export function createLhStatisticOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_STATISTIC_DEFAULTS.title },
      value: { type: null, value: LH_STATISTIC_DEFAULTS.value },
      precision: { type: Number, value: LH_STATISTIC_DEFAULTS.precision },
      separator: { type: String, value: LH_STATISTIC_DEFAULTS.separator },
      prefix: { type: String, value: LH_STATISTIC_DEFAULTS.prefix },
      suffix: { type: String, value: LH_STATISTIC_DEFAULTS.suffix },
    },

    data: {
      classes: [] as string[],
      displayValue: '',
    },

    observers: {
      'value, precision, separator': function (this: LhStatisticInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhStatisticProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhStatisticInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhStatisticProps),
        )
      },
    },

    methods: {
      buildViewState(props: LhStatisticProps) {
        return {
          classes: getStatisticClasses(props),
          displayValue: getStatisticDisplayValue(props),
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStatisticOptions())
}
