/**
 * lh-list 组件类型（消费 share core/list 的状态机语义）
 *
 * 平台差异（登记）：滚动载体是组件自渲染的 scroll-view（scroll-y +
 * lower-threshold + onScrollToLower），height prop 指定滚动容器高度；
 * 页面级滚动场景由使用方页面自行驱动（组件受控工作）；
 * emptyText / empty 插槽因内容计数不可得（小程序运行时拿不到默认插槽子节点
 * 清单）在本端不生效，如需空态请用 finished + 自渲染 lh-empty。
 */

/** 滚动列表 Props（与 plus / uniapp 同构） */
export interface LhListProps {
  /** 加载中（使用方拉数据前置 true，完成后置 false） */
  loading: boolean
  /** 没有更多（底部渲染「没有更多了」文案或 finished 插槽） */
  finished: boolean
  /** 加载失败（底部渲染重试入口，点击回写 update:error 并重新触发 load） */
  error: boolean
  /** 触底提前量 px（scroll-view 的 lower-threshold） */
  offset: number
  /** 挂载后立即检查内容是否不足一屏（不足即触发 load） */
  immediateCheck: boolean
  /** 滚动容器高度 px（scroll-view 内联 height；空串 = 不设定，由使用方容器约束） */
  height: number
  /** 空态文案（本端不生效，仅保留契约位；见头注释平台差异） */
  emptyText: string
  /** 无障碍名称 */
  ariaLabel: string
}

export const LH_LIST_DEFAULTS: LhListProps = {
  loading: false,
  finished: false,
  error: false,
  offset: 100,
  immediateCheck: true,
  height: 0,
  emptyText: '',
  ariaLabel: '',
}
