/**
 * lh-pull-refresh 组件逻辑胶水（引 share core/pull-refresh 纯函数）
 *
 * 页面级降级形态：scroll-view 无 refresher，组件为「受控刷新容器」——
 * modelValue=true 渲染 loading 头部，false 时经 success 短暂提示后复位。
 * 状态机与文案派生全部消费 share core。
 */
import {
  getPullRefreshClassNames,
  resolvePullState,
} from '@lh-ui/share/lib/core/pull-refresh/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhPullRefreshProps } from './types'

export type { LhPullRefreshProps } from './types'

/** pull-refresh 视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhPullRefreshViewState {
  [key: string]: unknown
  classes: string[]
  headText: string
  showHead: boolean
  headHeight: number
  ariaBusy: boolean
}

/** 成功提示停留时长 ms */
const LH_PULL_REFRESH_SUCCESS_DURATION = 500

export function createLhPullRefreshViewState(
  props: LhPullRefreshProps,
  showSuccess: boolean = false,
): LhPullRefreshViewState {
  const state = resolvePullState(props.modelValue, 0, props.headHeight, showSuccess)
  let headText: string
  if (state === 'loading') headText = props.loadingText || lhlocale.t('pullRefresh.loading', '正在刷新…')
  else if (state === 'success') headText = props.successText || lhlocale.t('pullRefresh.success', '刷新成功')
  else headText = props.pullingText || lhlocale.t('pullRefresh.pulling', '下拉即可刷新')
  const showHead = state === 'loading' || state === 'success'
  return {
    classes: getPullRefreshClassNames(state),
    headText,
    showHead,
    headHeight: showHead ? props.headHeight : 0,
    ariaBusy: state === 'loading',
  }
}

/**
 * 成功提示停留时长（ms）：组件实例在 modelValue 由 true 转 false 时进入
 * success 提示，停留本时长后彻底复位。
 */
export const LH_PULL_REFRESH_SUCCESS_MS = LH_PULL_REFRESH_SUCCESS_DURATION
