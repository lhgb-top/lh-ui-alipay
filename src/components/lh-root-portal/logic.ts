/**
 * lh-root-portal 弹层承载组件逻辑胶水
 *
 * 【契约对齐 wxapp / uniapp 的 lh-root-portal】：把弹层内容固定到视口
 * 层级，解决弹层被父级 z-index 压盖的问题。支付宝端无原生 root-portal
 * 标签，恒为页内 fixed view 兜底形态（差异登记见 ts 层头注释）。
 *
 * 容器固定 `pointer-events: none`，让点击穿透到页面；各弹层组件在自身
 * 节点上恢复 `pointer-events: auto`（在 share 样式或组件模板内联上）。
 */
import { styleToString } from '../../utils/props'

/** root-portal 组件的属性 */
export interface LhRootPortalProps {
  /** 层级（0 / 未传由 overlay 模块递增分配） */
  zIndex: number
}

/** 默认值（0 为「自动分配」哨兵，attached 时解析为实际层级） */
export const LH_ROOT_PORTAL_DEFAULTS: LhRootPortalProps = {
  zIndex: 0,
}

/** 容器内联 style（fixed 全屏 + 指针穿透 + zIndex） */
export function getPortalStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'pointer-events': 'none',
    'z-index': String(zIndex),
  })
}
