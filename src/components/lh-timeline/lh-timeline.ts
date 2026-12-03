/**
 * lh-timeline —— 支付宝小程序原生 Timeline 组件
 *
 * 【契约】props 与各端对齐：items / mode；纯展示组件（无事件）。
 * 节点类名（语义类型 / 空心 / alternate 交替侧 / 末项标记）全部走
 * share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 节点数据走 items prop（数据驱动数组），替代插槽子组件（无
 *   provide/inject，同 lh-dropdown 先例）；自定义节点点（dot 插槽）不交付。
 * - 连接线与圆点由 share 样式绘制（伪元素 + 类名），模板不补装饰元素。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_TIMELINE_DEFAULTS,
  buildTimelineItems,
  getTimelineAriaFields,
  getTimelineClasses,
} from './logic'
import type { LhTimelineItemView, LhTimelineProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTimelineInstance extends AlipayComponentInstance {
  buildViewState(props: LhTimelineProps): Record<string, unknown>
}

export function createLhTimelineOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_TIMELINE_DEFAULTS.items },
      mode: { type: String, value: LH_TIMELINE_DEFAULTS.mode },
    },

    data: {
      classes: [] as string[],
      timelineItems: [] as LhTimelineItemView[],
      // 无障碍（getTimelineAriaFields 端侧轻量纯函数）
      ariaRole: 'list',
    },

    observers: {
      'items, mode': function (this: LhTimelineInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTimelineProps))
      },
    },

    lifetimes: {
      attached(this: LhTimelineInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTimelineProps))
      },
    },

    methods: {
      buildViewState(props: LhTimelineProps) {
        return {
          classes: getTimelineClasses(props),
          timelineItems: buildTimelineItems(props),
          ariaRole: getTimelineAriaFields().role,
        }
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTimelineOptions())
}
