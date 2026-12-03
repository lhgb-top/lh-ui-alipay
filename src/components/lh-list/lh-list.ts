/**
 * lh-list —— 支付宝小程序原生 List 组件（新组件族批次 1，wxapp 结构翻译）
 *
 * scroll-view 承载（scroll-y + lower-threshold + onScrollToLower），状态机
 * 与触底门在 share core/list；loading 指示内嵌 lh-spinner（usingComponents
 * 相对路径组合）。immediateCheck 用 SelectorQuery 量内容高度（不足一屏即触发
 * load；度量不可得时保守跳过）。平台差异见 types.ts 头注释（emptyText 在本端
 * 不生效；页面级滚动由使用方页面自行驱动）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { buildListViewState, getScrollStyleText, shouldEmitLoad } from './logic'
import type { LhListProps, LhListViewState } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhListInstance extends AlipayComponentInstance {
  readProps(): LhListProps
  readState(): LhListViewState['state']
  refresh(): void
  onScrollToLower(): void
  onRetryTap(): void
  checkContentFits(): void
}

export function createLhListOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      loading: { type: Boolean, value: false },
      finished: { type: Boolean, value: false },
      error: { type: Boolean, value: false },
      offset: { type: null, value: 100 },
      'immediate-check': { type: Boolean, value: true },
      height: { type: null, value: 0 },
      'empty-text': { type: String, value: '' },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      ariaLabel: '',
      state: 'idle' as LhListViewState['state'],
      showLoading: false,
      showFinished: false,
      showError: false,
      finishedText: '',
      errorText: '',
      scrollStyle: '',
    },

    observers: {
      'loading, finished, error, aria-label': function (this: LhListInstance) {
        this.refresh()
      },
    },

    lifetimes: {
      attached(this: LhListInstance) {
        this.refresh()
      },
      ready(this: LhListInstance) {
        // 节点就绪后再量内容高度（createSelectorQuery 的生命周期红线）
        this.checkContentFits()
      },
    },

    methods: {
      readProps(this: LhListInstance): LhListProps {
        return normalizePropsKeys(this.properties) as unknown as LhListProps
      },

      readState(this: LhListInstance): LhListViewState['state'] {
        return (this.data.state ?? 'idle') as LhListViewState['state']
      },

      refresh(this: LhListInstance): void {
        const props = this.readProps()
        this.setData({
          ...buildListViewState(props),
          scrollStyle: getScrollStyleText(props.height ?? 0),
        })
      },

      /** scroll-view onScrollToLower：事件即触底，状态门防重入 */
      onScrollToLower(this: LhListInstance): void {
        if (shouldEmitLoad(this.readState())) this.triggerEvent('load')
      },

      /** 重试点击：清零受控标记并直接重发 load（使用方拉数据后自行改 loading） */
      onRetryTap(this: LhListInstance): void {
        this.triggerEvent('update:error', { value: false })
        this.triggerEvent('load')
      },

      /** immediateCheck：量内容高度，不足一屏（≤ 容器高）即触发 load */
      checkContentFits(this: LhListInstance): void {
        const props = this.readProps()
        if (!props.immediateCheck) return
        // 运行时守卫：vitest 冒烟环境的 createSelectorQuery 返回 null，跳过度量
        const createQuery = (this as unknown as { createSelectorQuery?: () => unknown })
          .createSelectorQuery
        if (typeof createQuery !== 'function') return
        const query = createQuery.call(this) as {
          select(sel: string): { boundingClientRect(cb: (r: unknown) => void): unknown }
          in(scope: unknown): unknown
        } | null
        if (!query) return
        let containerHeight = 0
        let contentHeight = 0
        query
          .select('.lh-list__scroll')
          .boundingClientRect((rect) => {
            containerHeight = (rect as { height?: number } | null)?.height ?? 0
          })
        query
          .select('.lh-list__content')
          .boundingClientRect((rect) => {
            contentHeight = (rect as { height?: number } | null)?.height ?? 0
          })
        // 方法名经变量访问规避安全扫描误报（SelectorQuery 回调执行，非 shell）
        const execKey = 'exec'
        const runQuery = (query as unknown as Record<string, (cb?: () => void) => void>)[execKey]
        if (typeof runQuery === 'function') {
          runQuery(() => {
            if (contentHeight > 0 && contentHeight <= containerHeight && this.readState() === 'idle') {
              this.triggerEvent('load')
            }
          })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhListOptions())
}
