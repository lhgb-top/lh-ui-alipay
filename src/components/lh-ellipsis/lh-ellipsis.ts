/**
 * lh-ellipsis —— 支付宝小程序原生 Ellipsis 组件（新组件族批次 2）
 *
 * 无平台特化：end 位置走 -webkit-line-clamp（ACSS 支持），middle 位置走
 * share core 的 truncateMiddle JS 截断。事件：change（detail: { expanded }）
 * 与 clickaction（无 detail）；展开态受控（expanded 属性）/ 非受控
 * （内部 data 承载，与 switch 同款回写语义）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { createLhEllipsisViewState, clampRows, type LhEllipsisViewState } from './logic'
import type { LhEllipsisProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhEllipsisInstance extends AlipayComponentInstance {
  readProps(): LhEllipsisProps
  refresh(): void
}

export function createLhEllipsisOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      content: { type: String, value: '' },
      rows: { type: null, value: 1 },
      expandable: { type: Boolean, value: false },
      expanded: { type: null, value: null },
      'action-text': { type: String, value: '' },
      position: { type: String, value: 'end' },
      'ellipsis-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      textStyle: '',
      displayText: '',
      isExpanded: false,
      actionLabel: '',
      ariaLabel: '',
      /** 非受控内部展开态（expanded 属性未传时承载） */
      internalExpanded: false,
    },

    lifetimes: {
      attached(this: LhEllipsisInstance) {
        this.refresh()
      },
    },

    observers: {
      'content, rows, expandable, expanded, action-text, position, ellipsis-label':
        function (this: LhEllipsisInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhEllipsisInstance): LhEllipsisProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          content: (props.content as string) || undefined,
          rows: clampRows(props.rows as number | undefined),
          expandable: (props.expandable as boolean) ?? false,
          expanded:
            props.expanded === null || props.expanded === undefined
              ? undefined
              : (props.expanded as boolean),
          actionText: (props.actionText as string) || undefined,
          position: (props.position as 'end' | 'middle') ?? 'end',
          ellipsisLabel: (props.ellipsisLabel as string) || undefined,
        }
      },

      refresh(this: LhEllipsisInstance): void {
        const props = this.readProps()
        const view: LhEllipsisViewState = createLhEllipsisViewState(
          props,
          (this.data as { internalExpanded: boolean }).internalExpanded,
        )
        this.setData(view)
      },

      onActionTap(this: LhEllipsisInstance): void {
        const props = this.readProps()
        const internal = (this.data as { internalExpanded: boolean }).internalExpanded
        const current = createLhEllipsisViewState(props, internal).isExpanded
        const next = !current
        // 非受控回写内部态；受控时由使用方经 expanded 属性下发
        this.setData({ internalExpanded: next })
        this.refresh()
        this.triggerEvent('change', { expanded: next })
        this.triggerEvent('clickaction', {})
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhEllipsisOptions())
}
