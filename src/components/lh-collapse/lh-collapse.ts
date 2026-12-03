/**
 * lh-collapse —— 支付宝小程序原生 Collapse 折叠面板
 *
 * 【契约】props 与各端对齐：active-names（受控，单值或数组）/ accordion /
 * items（数据驱动）；事件 change（{ activeKeys, name, expanded }）。
 * 展开键归一 / 手风琴切换 / 面板项类名全部走 share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - share / plus / uniapp 的 Collapse + CollapseItem 双组件（provide/inject 联动）
 *   在支付宝原生端无注册面，改为 items 数据驱动单组件（同 lh-tabs / lh-dropdown
 *   先例）；面板内容仅支持纯文本（item.content），复杂内容由使用方在组件外
 *   按展开态自行条件渲染。
 * - 受控 / 非受控双模式：active-names 传入（!== undefined）即受控，点击头部
 *   只发 change；未传时组件自持内部展开状态，点击即 setData 更新并同步发 change。
 * - 展开动画为 share styles 的 grid-template-rows 0fr/1fr 过渡（--active 类
 *   驱动），无 JS 测高；端上不支持过渡时最终态仍正确。
 * - 禁用由点击守卫 + share --disabled 类表达（无原生 button disabled 语义）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_COLLAPSE_DEFAULTS,
  buildCollapseViewState,
  toggleCollapseItem,
} from './logic'
import type { LhCollapseProps } from './logic'
import type { LhCollapseKey } from './types'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhCollapseInstance extends AlipayComponentInstance {
  buildViewState(props: LhCollapseProps, innerActiveKeys: LhCollapseKey[]): Record<string, unknown>
}

export function createLhCollapseOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // 混合类型（单值 / 数组）用 type: null（同 lh-dropdown 的 z-index 先例）
      'active-names': { type: null, value: LH_COLLAPSE_DEFAULTS.activeNames },
      items: { type: Array, value: LH_COLLAPSE_DEFAULTS.items },
      accordion: { type: Boolean, value: LH_COLLAPSE_DEFAULTS.accordion },
    },

    data: {
      classes: [] as string[],
      panels: [] as Array<{
        key: string
        name: LhCollapseKey
        title: string
        disabled: boolean
        expanded: boolean
        classes: string
        content: string
      }>,
      // 非受控模式的内部展开状态（受控时始终被 props 覆盖，仅作 observers 兜底）
      innerActiveKeys: [] as LhCollapseKey[],
    },

    observers: {
      'active-names, items, accordion': function (this: LhCollapseInstance) {
        this.setData(
          this.buildViewState(
            normalizePropsKeys(this.properties) as unknown as LhCollapseProps,
            this.data.innerActiveKeys as LhCollapseKey[],
          ),
        )
      },
    },

    lifetimes: {
      attached(this: LhCollapseInstance) {
        this.setData(
          this.buildViewState(
            normalizePropsKeys(this.properties) as unknown as LhCollapseProps,
            this.data.innerActiveKeys as LhCollapseKey[],
          ),
        )
      },
    },

    methods: {
      buildViewState(this: LhCollapseInstance, props: LhCollapseProps, innerActiveKeys: LhCollapseKey[]) {
        return buildCollapseViewState(props, innerActiveKeys)
      },
      onHeaderTap(this: LhCollapseInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhCollapseProps
        const index = Number(e.currentTarget?.dataset?.index)
        const item = props.items[index]
        if (!item || item.disabled === true) return

        const { activeKeys, expanded } = toggleCollapseItem(
          props,
          this.data.innerActiveKeys as LhCollapseKey[],
          item.name,
        )

        if (props.activeNames !== undefined) {
          // 受控：仅抛事件，由外层决定是否回写 active-names
          this.triggerEvent('change', { activeKeys, name: item.name, expanded })
          return
        }
        // 非受控：落内部状态并重渲染，同步发 change
        this.setData(buildCollapseViewState(props, activeKeys))
        this.triggerEvent('change', { activeKeys, name: item.name, expanded })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhCollapseOptions())
}
