/**
 * lh-anchor —— 锚点导航
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）；事件 select
 * （detail: { id, index, scrollTop }）。
 *
 * 【平台差异登记】（详见 logic.ts）
 * - 锚点目标 rect 由 my.createSelectorQuery()（页面作用域）批量测量，
 *   容器 rect 同批测量，偏移计算在 logic 层纯函数完成；
 * - 联动输入是 scroll-top prop（使用方回写），激活锚点 share
 *   resolveActiveAnchor 真源；active-id 受控优先；
 * - 页面级跳转走 my.pageScrollTo({ selector: '#<id>', duration })，
 *   scroll-view 内只发 select 事件（带目标 scrollTop）由使用方绑回。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import { collectAnchorIds } from '@lh-ui/share/lib/core/anchor/logic'
import {
  LH_ANCHOR_DEFAULTS,
  buildAnchorLinks,
  computeAnchorOffsets,
  getAnchorClasses,
  getAnchorTargetScrollTop,
  resolveAnchorActive,
} from './logic'
import type { LhAnchorProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhAnchorInstance extends AlipayComponentInstance {
  stateProps(): LhAnchorProps
  syncViewState(): void
  measureAnchors(): void
  updateActive(): void
}

/** rect 归一（非有限 / 缺失返回 null，偏移记 Infinity） */
function asTopRect(raw: unknown): { top: number } | null {
  if (!raw || typeof raw !== 'object') return null
  const top = Number((raw as Record<string, unknown>).top)
  return Number.isFinite(top) ? { top } : null
}

export function createLhAnchorOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      items: { type: Array, value: LH_ANCHOR_DEFAULTS.items },
      direction: { type: String, value: LH_ANCHOR_DEFAULTS.direction },
      'scroll-top': { type: Number, value: LH_ANCHOR_DEFAULTS.scrollTop },
      'active-id': { type: String, value: LH_ANCHOR_DEFAULTS.activeId },
      container: { type: String, value: LH_ANCHOR_DEFAULTS.container },
      duration: { type: Number, value: LH_ANCHOR_DEFAULTS.duration },
    },

    data: {
      classes: [] as string[],
      links: [] as Array<{ id: string; title: string; level: number; classes: string }>,
      activeId: '',
      // 各锚点相对容器内容顶的偏移（纯数字，setData 安全）
      offsets: [] as number[],
    },

    observers: {
      'items, direction': function (this: LhAnchorInstance) {
        this.syncViewState()
        this.measureAnchors()
      },
      'scroll-top, active-id': function (this: LhAnchorInstance) {
        this.updateActive()
      },
    },

    lifetimes: {
      attached(this: LhAnchorInstance) {
        this.syncViewState()
      },
      ready(this: LhAnchorInstance) {
        // 页面级锚点目标渲染后才可测（页面作用域查询）
        this.measureAnchors()
      },
    },

    methods: {
      /** 归一化后的 props（properties 键归一，AGENTS 五） */
      stateProps(this: LhAnchorInstance): LhAnchorProps {
        return normalizePropsKeys(this.properties) as unknown as LhAnchorProps
      },
      /** 同步根类名与链接视图 */
      syncViewState(this: LhAnchorInstance) {
        const props = this.stateProps()
        this.setData({
          classes: getAnchorClasses(props),
          links: buildAnchorLinks(props.items, this.data.activeId as string),
        })
      },
      /** 批量测量各锚点 rect + 容器 rect → 纯数字偏移（logic 层纯计算） */
      measureAnchors(this: LhAnchorInstance) {
        const props = this.stateProps()
        const ids = collectAnchorIds(props.items)
        if (ids.length === 0) {
          this.setData({ offsets: [] })
          return
        }
        try {
          if (typeof my === 'undefined' || typeof my.createSelectorQuery !== 'function') return
          const query = my.createSelectorQuery()
          for (const id of ids) {
            query.select(`#${id}`).boundingClientRect()
          }
          if (props.container) {
            query.select(props.container).boundingClientRect()
          }
          query.exec((result) => {
            if (!Array.isArray(result)) return
            const rects = result.slice(0, ids.length).map(asTopRect)
            const containerRect = props.container ? asTopRect(result[ids.length]) : null
            const offsets = computeAnchorOffsets(ids, rects, containerRect, props.scrollTop)
            this.setData({ offsets })
            this.updateActive()
          })
        } catch {
          // 测量失败：保持现有偏移（联动降级为不变）
        }
      },
      /** 滚动联动（share resolveActiveAnchor 真源；受控 active-id 优先） */
      updateActive(this: LhAnchorInstance) {
        const props = this.stateProps()
        const activeId = resolveAnchorActive(props, this.data.offsets as number[])
        if (activeId === (this.data.activeId as string)) return
        this.setData({ activeId, links: buildAnchorLinks(props.items, activeId) })
      },
      /** 点击锚点：立即点亮 + 发事件 + 按模式跳转 */
      onLinkTap(this: LhAnchorInstance, event: AlipayBaseEvent) {
        const id = event.currentTarget?.dataset?.id as string | undefined
        if (!id) return
        const props = this.stateProps()
        const ids = collectAnchorIds(props.items)
        const index = ids.indexOf(id)
        if (index < 0) return
        const scrollTop = getAnchorTargetScrollTop(ids, this.data.offsets as number[], id)
        // 立即点亮目标链接（滚动联动到位前先给视觉反馈）
        this.setData({ activeId: id, links: buildAnchorLinks(props.items, id) })
        this.triggerEvent('select', { id, index, scrollTop })
        if (props.container) {
          // scroll-view 内：组件无法写祖先 scroll-top，使用方按事件载荷绑回
          return
        }
        try {
          if (typeof my === 'undefined' || typeof my.pageScrollTo !== 'function') return
          my.pageScrollTo({ selector: `#${id}`, duration: props.duration })
        } catch {
          // pageScrollTo 不可用：事件载荷已带目标 scrollTop，使用方兜底
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAnchorOptions())
}
