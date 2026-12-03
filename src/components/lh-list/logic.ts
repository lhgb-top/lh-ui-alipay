/**
 * lh-list 组件逻辑胶水（引 share core/list 纯函数）
 *
 * 状态机归一（error 优先）与类名 / aria 全部消费 share core/list；触底由
 * scroll-view 的 onScrollToLower 承接（事件即触底，本层只做状态门防重入）。
 * finished / error 文案走 share 语言包（utils/locale 通路，config-provider
 * 的 locale 注入联动 lhlocale）。
 *
 * 平台差异（登记）：emptyText / empty 插槽因内容计数不可得在本端不生效；
 * 滚动载体为自渲染 scroll-view（见 types.ts 头注释）。
 */
import {
  getListAria,
  getListClassNames,
  resolveListState,
} from '@lh-ui/share/lib/core/list/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhListProps } from './types'

export type { LhListProps } from './types'

/** list 视图状态（axml 绑定） */
export interface LhListViewState {
  classes: string[]
  ariaLabel: string
  state: 'idle' | 'loading' | 'finished' | 'error'
  showLoading: boolean
  showFinished: boolean
  showError: boolean
  finishedText: string
  errorText: string
}

/** list 视图状态（类名 / 底部三区可见性 / 语言包文案） */
export function buildListViewState(props: LhListProps): LhListViewState {
  const state = resolveListState({
    loading: props.loading,
    finished: props.finished,
    error: props.error,
  })
  const aria = getListAria({ label: props.ariaLabel || undefined, state })
  return {
    classes: getListClassNames(state),
    ariaLabel: aria['aria-label'] ?? '',
    state,
    showLoading: state === 'loading',
    showFinished: state === 'finished',
    showError: state === 'error',
    finishedText: lhlocale.t('list.finished', '没有更多了'),
    errorText: lhlocale.t('list.error', '加载失败，点击重试'),
  }
}

/** 触底门：仅 idle 态放行（loading / finished / error 不重入，error 需用户重试） */
export function shouldEmitLoad(state: LhListViewState['state']): boolean {
  return state === 'idle'
}

/** 滚动容器内联高度样式（height 0 = 不设定，交由使用方容器约束） */
export function getScrollStyleText(height: number): string {
  return height > 0 ? `height: ${height}px;` : ''
}
