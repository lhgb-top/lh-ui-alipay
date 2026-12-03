/**
 * lh-pull-refresh 组件类型（消费 share core/pull-refresh 的状态机语义）
 *
 * 平台差异（登记）：本端 scroll-view 无 refresher 能力，组件降级为
 * 「受控刷新容器」——使用方在页面级 onPullDownRefresh 中置 modelValue=true，
 * 组件渲染 loading 头部视图；拉完数据置 false 显示成功提示后复位。
 */

/** 下拉刷新 Props（与 plus / uniapp 同构） */
export interface LhPullRefreshProps {
  /** 刷新中（受控，v-model）：页面 onPullDownRefresh / 业务侧置 true */
  modelValue: boolean
  /** 头部高度 / 触发阈值 px（loading / success 头部吸附高度） */
  headHeight: number
  /** 下拉提示文案（未传走语言包 pullRefresh.pulling；本端仅静态渲染） */
  pullingText: string
  /** 释放提示文案（未传走语言包 pullRefresh.loosing；本端仅静态渲染） */
  loosingText: string
  /** 刷新中提示文案（未传走语言包 pullRefresh.loading） */
  loadingText: string
  /** 成功提示文案（未传走语言包 pullRefresh.success） */
  successText: string
  /** 禁用（头部不渲染，保持容器透传） */
  disabled: boolean
}

export const LH_PULL_REFRESH_DEFAULTS: LhPullRefreshProps = {
  modelValue: false,
  headHeight: 50,
  pullingText: '',
  loosingText: '',
  loadingText: '',
  successText: '',
  disabled: false,
}
