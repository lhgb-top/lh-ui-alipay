/**
 * lh-input-tag —— 支付宝小程序原生标签输入框
 *
 * 【契约】props 与各端对齐（端内可行子集）：model-value / trigger /
 * placeholder / max / allow-duplicate / readonly / disabled；事件 change /
 * add / remove。标签行 + 内联输入框：enter 走软键盘完成键（onConfirm），
 * comma / space 走输入值尾字符判定（MP 无按键事件）；提交 / 删除全部走
 * share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】移植自 wxapp lh-input-tag（2026-11-14），差异：
 * - 事件命名：wxapp 的 update:model-value（连字符 + 冒号）无法在 AXML
 *   绑定（onXxx 驼峰约定），回写统一由 change 事件承载（同本仓
 *   select / slider 先例）。
 * - 键盘导航 / backspace 删尾标签不接入：MP input 无按键事件（同
 *   wxapp 降级登记）；trigger=space 与输入法选词的冲突以尾字符 ' '
 *   判定（仅完成态文本可触发）。
 * - 过渡动效不绑定；aria 属性按端侧轻量纯函数落图（role=combobox /
 *   输入框 aria-label / 删除按钮 role=button + aria-label，见 logic.ts）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  commitInputTag,
  endsWithTrigger,
  getInputTagAriaFields,
  getInputTagClasses,
  LH_INPUT_TAG_DEFAULTS,
  normalizeTrigger,
  removeTag,
  stripTrailingTrigger,
} from './logic'
import type { LhInputTagProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhInputTagInstance extends AlipayComponentInstance {
  buildViewState(): void
  commitDraft(input: string, fromTrailingTrigger: boolean): void
}

export function createLhInputTagOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Array, value: LH_INPUT_TAG_DEFAULTS.modelValue },
      trigger: { type: String, value: LH_INPUT_TAG_DEFAULTS.trigger },
      placeholder: { type: String, value: LH_INPUT_TAG_DEFAULTS.placeholder },
      max: { type: Number, value: LH_INPUT_TAG_DEFAULTS.max },
      'allow-duplicate': { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.allowDuplicate },
      readonly: { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.readonly },
      disabled: { type: Boolean, value: LH_INPUT_TAG_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      // 镜像：受控回写与非受控自驱共用（model-value observer 同步父级新值）
      innerTags: [] as string[],
      draft: '',
      showClose: true,
      // 无障碍（getInputTagAriaFields 端侧轻量纯函数，见 logic.ts）
      ariaRole: 'combobox',
      ariaInputLabel: '',
      ariaRemoveLabel: '',
    },

    observers: {
      'model-value': function (this: LhInputTagInstance, value: unknown) {
        this.setData({ innerTags: Array.isArray(value) ? (value as string[]).slice() : [] })
      },
      'trigger, max, allow-duplicate, readonly, disabled': function (
        this: LhInputTagInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhInputTagInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        this.setData({
          innerTags: Array.isArray(props.modelValue) ? props.modelValue.slice() : [],
        })
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhInputTagInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        const aria = getInputTagAriaFields(props)
        this.setData({
          classes: getInputTagClasses(props),
          showClose: !props.readonly && !props.disabled,
          ariaRole: aria.role,
          ariaInputLabel: aria.inputLabel,
          ariaRemoveLabel: aria.removeLabel,
        })
      },
      onInput(this: LhInputTagInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        const value = event.detail?.value ?? ''
        const trigger = normalizeTrigger(props.trigger)
        // comma / space：完成态输入以触发字符结尾即提交（尾字符消费输入）
        if (endsWithTrigger(value, trigger)) {
          this.setData({ draft: value })
          this.commitDraft(stripTrailingTrigger(value), true)
          return
        }
        this.setData({ draft: value })
      },
      onConfirm(this: LhInputTagInstance) {
        this.commitDraft(String(this.data.draft ?? ''), false)
      },
      commitDraft(this: LhInputTagInstance, input: string, fromTrailingTrigger: boolean) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        if (props.readonly || props.disabled) return
        const tags = (this.data.innerTags as string[]).slice()
        const result = commitInputTag(tags, input, props)
        if (result.inserted) {
          this.setData({ innerTags: result.tags, draft: '' })
          this.triggerEvent('change', { value: result.tags })
          this.triggerEvent('add', { tag: input.trim() })
          this.buildViewState()
          return
        }
        // 尾字符触发时输入已被消费（逗号 / 空格不应留在输入框）：失败清回待提交文本
        if (fromTrailingTrigger) {
          this.setData({ draft: input })
        }
      },
      onTagRemove(
        this: LhInputTagInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhInputTagProps
        if (props.readonly || props.disabled) return
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        if (!Number.isInteger(index)) return
        const tags = (this.data.innerTags as string[]).slice()
        const removed = tags[index]
        const next = removeTag(tags, index)
        if (next === tags) return
        this.setData({ innerTags: next })
        this.triggerEvent('change', { value: next })
        this.triggerEvent('remove', { tag: removed })
        this.buildViewState()
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhInputTagOptions())
}
