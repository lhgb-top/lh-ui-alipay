/**
 * lh-timeline-item —— 支付宝小程序原生时间线节点
 *
 * 【契约】props：timestamp / type / hollow + 位置参数 side / is-last /
 * mode；纯展示组件（无事件）。结构对齐 share styles/timeline：圆点
 * （__dot-wrap > __dot，dot 插槽可自定义）+ 主体（__body = 时间戳 +
 * 默认插槽内容）。类名走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】移植自 wxapp lh-timeline-item（2026-11-14），差异：
 * - wxapp 的位置参数（side / isLast / mode）由容器 lh-timeline 经
 *   parent relations 下发（applyTimelinePosition）；支付宝端容器为
 *   items 数据驱动单组件（无 relations 注册面），本组件改为**独立
 *   声明式 props**：side / is-last / mode 由使用方直接下发（与容器
 *   组合使用时按 items 索引计算后传入）。
 * - 连接线与圆点由 share 样式绘制（伪元素 + 类名），模板不补装饰元素。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getTimelineItemClasses, LH_TIMELINE_ITEM_DEFAULTS } from './logic'
import type { LhTimelineItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhTimelineItemInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhTimelineItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      timestamp: { type: String, value: LH_TIMELINE_ITEM_DEFAULTS.timestamp },
      type: { type: String, value: '' },
      hollow: { type: Boolean, value: LH_TIMELINE_ITEM_DEFAULTS.hollow },
      side: { type: String, value: LH_TIMELINE_ITEM_DEFAULTS.side },
      mode: { type: String, value: LH_TIMELINE_ITEM_DEFAULTS.mode },
      'is-last': { type: Boolean, value: LH_TIMELINE_ITEM_DEFAULTS.isLast },
    },

    data: {
      classes: [] as string[],
      // kebab 属性 axml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      isLast: false,
    },

    observers: {
      'timestamp, type, hollow, side, mode, is-last': function (this: LhTimelineItemInstance) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhTimelineItemInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhTimelineItemInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTimelineItemProps
        this.setData({
          classes: getTimelineItemClasses(props),
          isLast: props.isLast,
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTimelineItemOptions())
}
