/**
 * lh-alert —— 支付宝小程序原生 Alert 组件
 *
 * 【契约】props 与各端对齐：type / title / closable / showIcon / plain；
 * 事件 close。显隐受控（visible prop，默认 true），关闭按钮点按后发 close
 * 事件，由外层决定是否将 visible 置 false（与 dialog 受控语义同款）。
 *
 * 【平台差异登记】
 * - 语义图标与关闭按钮为 iconfont 字体节点（无 svg），类名 lh-iconfont--<icon>。
 * - 无障碍角色（alert/status）挂 aria-role 属性，真机朗读支持度以实测为准。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { LH_ALERT_DEFAULTS, getAlertClasses, getAlertIcon, getAlertRoleText } from './logic'
import type { LhAlertProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhAlertInstance extends AlipayComponentInstance {
  buildViewState(props: LhAlertProps): Record<string, unknown>
}

export function createLhAlertOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_ALERT_DEFAULTS.visible },
      type: { type: String, value: LH_ALERT_DEFAULTS.type },
      title: { type: String, value: LH_ALERT_DEFAULTS.title },
      description: { type: String, value: LH_ALERT_DEFAULTS.description },
      closable: { type: Boolean, value: LH_ALERT_DEFAULTS.closable },
      'show-icon': { type: Boolean, value: LH_ALERT_DEFAULTS.showIcon },
      plain: { type: Boolean, value: LH_ALERT_DEFAULTS.plain },
    },

    data: {
      classes: [] as string[],
      iconName: '',
      role: '',
    },

    observers: {
      'visible, type, title, description, closable, show-icon, plain': function (this: LhAlertInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAlertProps))
      },
    },

    lifetimes: {
      attached(this: LhAlertInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAlertProps))
      },
    },

    methods: {
      buildViewState(props: LhAlertProps) {
        return {
          classes: getAlertClasses(props),
          iconName: getAlertIcon(props),
          role: getAlertRoleText(props),
        }
      },
      onClose(this: LhAlertInstance) {
        this.triggerEvent('close', {})
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAlertOptions())
}
