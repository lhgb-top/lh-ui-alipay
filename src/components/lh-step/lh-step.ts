/**
 * lh-step —— 支付宝小程序原生步骤条节点
 *
 * 【契约】props：title / description / icon + 位置参数 status / index /
 * clickable / line-last；事件 select。结构对齐 share styles/steps：圆圈/
 * 图标（__head > __icon）+ 主体（__main = __title + __description）；
 * 连接线由 CSS 伪元素绘制，行末项经 --line-last 摘除。状态类名走
 * share core 纯函数（logic 层包装，getStepClassNames 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-step（2026-11-14），差异：
 * - wxapp 的位置参数（index / status / clickable / lineLast）由容器
 *   lh-steps 经 parent relations 下发（applyStepState）；支付宝端容器
 *   为 items 数据驱动单组件（无 relations 注册面），本组件改为**独立
 *   声明式 props**：status / index / clickable / line-last 由使用方
 *   直接下发（与容器组合使用时由使用方按 items 索引计算后传入）。
 * - 点击不再经 relations 转发容器：clickable 时直接发 select
 *   { index }，由使用方回写容器 current。
 * - ready 自度量 offsetTop 上报父容器不接入（无 relations 通道）；
 *   横向折行 line-last 由使用方 / 容器计算后以 line-last prop 传入。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getStepDisplayText,
  getStepItemClasses,
  LH_STEP_DEFAULTS,
} from './logic'
import type { LhStepProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhStepInstance extends AlipayComponentInstance {
  buildViewState(): void
}

export function createLhStepOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_STEP_DEFAULTS.title },
      description: { type: String, value: LH_STEP_DEFAULTS.description },
      icon: { type: String, value: LH_STEP_DEFAULTS.icon },
      index: { type: Number, value: LH_STEP_DEFAULTS.index },
      status: { type: String, value: LH_STEP_DEFAULTS.status },
      clickable: { type: Boolean, value: LH_STEP_DEFAULTS.clickable },
      'line-last': { type: Boolean, value: LH_STEP_DEFAULTS.lineLast },
    },

    data: {
      classes: [] as string[],
      displayText: '',
      // kebab 属性 axml 不可直接引用（clickable 单词键可直接用，
      // line-last 镜像到这里）
      lineLast: false,
    },

    observers: {
      'title, description, icon, index, status, clickable, line-last': function (
        this: LhStepInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhStepInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhStepInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepProps
        this.setData({
          classes: getStepItemClasses(props),
          displayText: getStepDisplayText(props.index, props.status, props.icon),
          lineLast: props.lineLast,
        })
      },
      onStepTap(this: LhStepInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepProps
        if (!props.clickable) return
        this.triggerEvent('select', { index: props.index })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStepOptions())
}
