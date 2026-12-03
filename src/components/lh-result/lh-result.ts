/**
 * lh-result —— 支付宝小程序原生结果页
 *
 * 【契约】props 与各端对齐（端内可行子集）：status / icon / icon-size /
 * title / sub-title；纯展示组件（无事件）。状态图标 + 标题 + 副标题 +
 * 额外区（默认插槽），类名与默认图标全部走 share core 纯函数（logic 层
 * 包装）；图标以 iconfont 字形承载（MP 不支持 svg）。
 *
 * 【平台差异登记】移植自 wxapp lh-result（2026-11-14），无端差异面：
 * 模板仅 wx:if → a:if 机械替换；iconfont 字形与 share getResultIconName
 * 真源一致。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getResultClasses, getResultIcon, LH_RESULT_DEFAULTS } from './logic'
import type { LhResultProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhResultOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      status: { type: String, value: LH_RESULT_DEFAULTS.status },
      icon: { type: String, value: '' },
      'icon-size': { type: Number, value: LH_RESULT_DEFAULTS.iconSize },
      title: { type: String, value: LH_RESULT_DEFAULTS.title },
      'sub-title': { type: String, value: LH_RESULT_DEFAULTS.subTitle },
    },

    data: {
      classes: [] as string[],
      iconName: '',
      iconStyle: '',
      // kebab 属性 axml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      subTitleText: '',
      hasSubTitle: false,
    },

    observers: {
      'status, icon, icon-size, sub-title': function (this: AlipayComponentInstance) {
        this.setData(buildResultView(this))
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        this.setData(buildResultView(this))
      },
    },

    methods: {},
  }
}

function buildResultView(instance: AlipayComponentInstance) {
  const props = normalizePropsKeys(instance.properties) as unknown as LhResultProps
  return {
    classes: getResultClasses(props),
    iconName: getResultIcon(props),
    iconStyle: `font-size: ${props.iconSize}px;`,
    subTitleText: props.subTitle,
    hasSubTitle: !!props.subTitle,
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhResultOptions())
}
