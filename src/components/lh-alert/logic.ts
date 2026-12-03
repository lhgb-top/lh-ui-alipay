/**
 * lh-alert 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Alert props 对齐：type / title / closable /
 * showIcon / plain；事件 close。share 的 getAlertClassNames（类名）、
 * getAlertRole（live region 角色）、getAlertIconName（语义图标名）是真源。
 *
 * 【端内差异】
 * - 语义图标与关闭按钮内的 svg 换 iconfont 字体节点（小程序不支持 svg）。
 * - 增加 description prop 承载副文案（plus 走默认插槽，端上同时提供 prop 与插槽）。
 * - 增加 visible prop（默认 true）由外层控制显隐，关闭按钮点按后发 close 事件，
 *   是否真正隐藏由外层决定（与 dialog 的受控 visible 同款）。
 * - live region 角色（alert/status）支付宝无障碍朗读支持度以真机实测为准，
 *   值仍按 share 契约计算并挂 aria-role 属性。
 */
import { getAlertClassNames, getAlertIconName, getAlertRole } from '@lh-ui/share/lib/core/alert/logic'
import type { LhAlertState, LhAlertType } from '@lh-ui/share/lib/core/alert/types'

/** 警告组件的属性 */
export interface LhAlertProps {
  /** 是否显示（受控，由外层持有） */
  visible: boolean
  /** 语义类型 */
  type: LhAlertType
  /** 标题 */
  title: string
  /** 副文案（也可用默认插槽） */
  description: string
  /** 是否可关闭 */
  closable: boolean
  /** 是否显示语义图标 */
  showIcon: boolean
  /** 是否浅色朴素样式 */
  plain: boolean
}

/** 默认值与 plus 的 withDefaults 对齐（visible 为端上新增，默认true） */
export const LH_ALERT_DEFAULTS: LhAlertProps = {
  visible: true,
  type: 'info',
  title: '',
  description: '',
  closable: false,
  showIcon: false,
  plain: false,
}

/** 端侧 props → share LhAlertState（withTitle 由标题是否存在推导） */
function toAlertState(props: LhAlertProps): LhAlertState {
  return {
    type: props.type,
    closable: props.closable,
    showIcon: props.showIcon,
    plain: props.plain,
    withTitle: Boolean(props.title),
  }
}

/** 计算 class 列表（share getAlertClassNames 真源） */
export function getAlertClasses(props: LhAlertProps): string[] {
  return getAlertClassNames(toAlertState(props))
}

/** live region 角色（warning/danger → alert，info/success → status） */
export function getAlertRoleText(props: LhAlertProps): string {
  return getAlertRole(props.type)
}

/** 语义图标名（消费现有 LhIcon 图标集） */
export function getAlertIcon(props: LhAlertProps): string {
  return getAlertIconName(props.type)
}
