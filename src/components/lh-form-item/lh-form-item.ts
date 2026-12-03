/**
 * lh-form-item —— 支付宝小程序原生 FormItem 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * 校验（validateField）在 methods 里 await share validateFormField 后发
 * validate 事件；lh-form 经 relations 下发 model / rules / 标签配置到
 * data.config（observer 驱动重算），item 自身 props 优先。
 *
 * 【平台差异登记】见 logic.ts 头注释（无 provide/inject / 必填文案 /
 * 受控重置）。aria 属性经 logic 层展平落图（见 logic.ts 登记）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_FORM_ITEM_CONFIG_DEFAULTS,
  LH_FORM_ITEM_DEFAULTS,
  buildFormItemView,
  getFormItemAriaFields,
  getFormItemErrorId,
  getItemFieldValue,
  shouldShowMessage,
  validateItemField,
} from './logic'
import type { LhFormItemConfig, LhFormItemProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法与初始值缓存） */
interface LhFormItemInstance extends AlipayComponentInstance {
  buildViewState(props: LhFormItemProps, config: LhFormItemConfig): Record<string, unknown>
  /** 挂起时的字段初值（reset 事件回传，由使用方回写 model） */
  initialValue: unknown
  resolveProps(): LhFormItemProps
}

export function createLhFormItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      prop: { type: String, value: LH_FORM_ITEM_DEFAULTS.prop },
      label: { type: String, value: LH_FORM_ITEM_DEFAULTS.label },
      rules: { type: Array, value: LH_FORM_ITEM_DEFAULTS.rules },
      required: { type: Boolean, value: LH_FORM_ITEM_DEFAULTS.required },
      'label-width': { type: null, value: LH_FORM_ITEM_DEFAULTS.labelWidth },
      'label-position': { type: String, value: LH_FORM_ITEM_DEFAULTS.labelPosition },
      'show-message': { type: Boolean, value: LH_FORM_ITEM_DEFAULTS.showMessage },
      value: { type: null, value: LH_FORM_ITEM_DEFAULTS.value },
    },

    data: {
      // lh-form 经 relations 下发的配置（无父 form 时走兜底默认值）
      config: { ...LH_FORM_ITEM_CONFIG_DEFAULTS } as LhFormItemConfig,
      classes: [] as string[],
      labelStyle: '',
      showStar: false,
      error: '',
      showError: false,
      // 无障碍（getFormItemAriaFields 真源）
      ariaRequired: false,
      ariaInvalid: false,
      ariaDescribedby: '',
      // 错误文案元素 id（share getFormFieldErrorId 真源）
      errorId: '',
    },

    observers: {
      'prop, label, rules, required, label-width, label-position, show-message, value':
        function (this: LhFormItemInstance) {
          this.setData(this.buildViewState(this.resolveProps(), this.data.config as LhFormItemConfig))
        },
      // 父容器 lh-form 下发配置后重算（config 由 applyFormItemConfig 整体替换）
      config: function (this: LhFormItemInstance) {
        this.setData(this.buildViewState(this.resolveProps(), this.data.config as LhFormItemConfig))
      },
    },

    lifetimes: {
      attached(this: LhFormItemInstance) {
        this.initialValue = getItemFieldValue(
          this.resolveProps(),
          this.data.config as LhFormItemConfig,
        )
        this.setData(this.buildViewState(this.resolveProps(), this.data.config as LhFormItemConfig))
      },
    },

    methods: {
      resolveProps(this: LhFormItemInstance): LhFormItemProps {
        return normalizePropsKeys(this.properties) as unknown as LhFormItemProps
      },
      buildViewState(this: LhFormItemInstance, props: LhFormItemProps, config: LhFormItemConfig) {
        const view = buildFormItemView(props, config)
        const error = String(this.data.error ?? '')
        const aria = getFormItemAriaFields(props, config, error)
        return {
          classes: view.classes,
          labelStyle: view.labelStyle,
          showStar: view.showStar,
          showError: shouldShowMessage(props, config) && Boolean(error),
          ariaRequired: aria.required,
          ariaInvalid: aria.invalid,
          ariaDescribedby: aria.describedby,
          errorId: getFormItemErrorId(props.prop),
        }
      },
      /** 父容器 lh-form 经 relations 下发配置（model / rules / 标签配置） */
      applyFormItemConfig(this: LhFormItemInstance, config: LhFormItemConfig) {
        this.setData({ config })
      },
      /**
       * 校验本字段（异步：share validateFormField 的 thenable 语义），
       * 结果写入 data.error 并发 validate 事件；返回错误文案（undefined 即通过）。
       */
      async validateField(
        this: LhFormItemInstance,
        trigger?: string,
      ): Promise<string | undefined> {
        const props = this.resolveProps()
        const config = this.data.config as LhFormItemConfig
        const error = (await validateItemField(props, config, trigger)) ?? ''
        // aria-invalid / aria-describedby 随校验结果同步（getFormItemAriaFields 真源）
        const aria = getFormItemAriaFields(props, config, error)
        this.setData({
          error,
          showError: shouldShowMessage(props, config) && Boolean(error),
          ariaRequired: aria.required,
          ariaInvalid: aria.invalid,
          ariaDescribedby: aria.describedby,
        })
        this.triggerEvent('validate', { prop: props.prop, error, valid: !error })
        return error || undefined
      },
      /** 清除校验态（不发事件，用于 reset 前置 / 外部手动清除） */
      clearValidate(this: LhFormItemInstance) {
        this.setData({ error: '', showError: false, ariaInvalid: false, ariaDescribedby: '' })
      },
      /** 重置：清错误并发 reset 事件携带 initialValue（使用方回写 model） */
      resetField(this: LhFormItemInstance) {
        this.setData({ error: '', showError: false, ariaInvalid: false, ariaDescribedby: '' })
        this.triggerEvent('reset', {
          prop: this.resolveProps().prop,
          initialValue: this.initialValue,
        })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFormItemOptions())
}
