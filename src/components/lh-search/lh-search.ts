/**
 * lh-search —— 支付宝小程序原生 Search 组件（新组件族批次 1，wxapp 结构翻译）
 *
 * 原生 input 封装（confirm-type="search"，onConfirm 映射到 search 事件）；
 * onInput 经防抖合并回写 modelValue；清除按钮由纯函数派生。平台差异见
 * types.ts 头注释；支付宝事件驼峰（onInput / onConfirm / onFocus / onBlur）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  clampSearchInput,
  createLhSearchThrottle,
  createLhSearchViewState,
  type LhSearchViewState,
} from './logic'
import type { LhSearchProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhSearchInstance extends AlipayComponentInstance {
  throttle: ReturnType<typeof createLhSearchThrottle> | null
  readProps(): LhSearchProps
  refresh(): void
  onInput(event: { detail?: { value?: string } }): void
  onConfirm(): void
  onFocus(): void
  onBlur(): void
  onClearTap(): void
  onCancelTap(): void
}

export function createLhSearchOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: '' },
      placeholder: { type: String, value: '' },
      shape: { type: String, value: 'round' },
      clearable: { type: Boolean, value: true },
      disabled: { type: Boolean, value: false },
      readonly: { type: Boolean, value: false },
      'max-length': { type: null, value: 0 },
      'cancel-text': { type: String, value: '' },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      innerValue: '',
      /** 已回写/已同步的锚定值：外部 model-value 与此不同即为外部变更 */
      committed: '',
      ariaLabel: '',
      cancelText: '',
      showClear: false,
      showCancel: false,
    },

    lifetimes: {
      attached(this: LhSearchInstance) {
        this.throttle = createLhSearchThrottle((value: string) => {
          this.setData({ committed: value })
          this.triggerEvent('input', { value })
        })
        this.refresh()
      },
      detached(this: LhSearchInstance) {
        this.throttle?.cancel()
        this.throttle = null
      },
    },

    observers: {
      'model-value, placeholder, shape, clearable, disabled, readonly, cancel-text, aria-label':
        function (this: LhSearchInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhSearchInstance): LhSearchProps {
        return normalizePropsKeys(this.properties) as unknown as LhSearchProps
      },

      refresh(this: LhSearchInstance): void {
        const props = this.readProps()
        let inner = this.data.innerValue as string
        const committed = this.data.committed as string
        const patch: Record<string, unknown> = {}
        if (props.modelValue !== committed) {
          // 外部受控值变化：同步本地镜像
          inner = props.modelValue
          patch.innerValue = inner
          patch.committed = inner
        }
        const view: LhSearchViewState = createLhSearchViewState(props, inner)
        Object.assign(patch, view)
        this.setData(patch)
      },

      /** 原生 input onInput：截断后本地暂存 + 防抖回写 */
      onInput(this: LhSearchInstance, event: { detail?: { value?: string } }): void {
        const props = this.readProps()
        const next = clampSearchInput(event.detail?.value ?? '', props.maxLength)
        this.setData({
          innerValue: next,
          showClear: createLhSearchViewState(props, next).showClear,
        })
        this.throttle?.push(next)
      },

      /** confirm-type=search 的 onConfirm：立即 flush 并提交 */
      onConfirm(this: LhSearchInstance): void {
        this.throttle?.flush()
        const value = this.data.innerValue as string
        this.triggerEvent('search', { value })
      },

      onFocus(this: LhSearchInstance): void {
        this.triggerEvent('focus')
      },

      onBlur(this: LhSearchInstance): void {
        this.throttle?.flush()
        this.triggerEvent('blur')
      },

      onClearTap(this: LhSearchInstance): void {
        this.throttle?.cancel()
        this.setData({ innerValue: '', committed: '', showClear: false })
        this.triggerEvent('input', { value: '' })
        this.triggerEvent('clear')
      },

      onCancelTap(this: LhSearchInstance): void {
        this.triggerEvent('cancel')
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhSearchOptions())
}
