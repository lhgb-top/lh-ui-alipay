/**
 * lh-tab-pane 组件逻辑胶水
 *
 * 【契约】与 plus / wxapp 的 Tab-pane props 对齐：name（唯一标识，与
 * 容器 modelValue 匹配）/ label / disabled；支付宝端独立使用追加
 * active 活跃态 prop（wxapp 由容器 relations 下发，本端为声明式 props，
 * 见 ts 层头注释）。面板常驻渲染、由 active 控制显隐（hidden 属性）。
 */
import { getTabpanelAria } from '@lh-ui/share/lib/core/tabs/logic'

/** tab-pane 组件的属性 */
export interface LhTabPaneProps {
  /** 页签名（唯一标识，与容器 modelValue 匹配） */
  name: string
  /** 页签头文案（组合 lh-tabs 数据驱动 items 时作 label 来源参考） */
  label: string
  /** 禁用（头部项不可点击，由容器承担；本组件仅登记契约） */
  disabled: boolean
  /** 活跃态（面板可见性；wxapp 由容器下发，本端为声明式 prop） */
  active: boolean
}

/** 默认值与 wxapp 的 LH_TAB_PANE_DEFAULTS + active 追加对齐 */
export const LH_TAB_PANE_DEFAULTS: LhTabPaneProps = {
  name: '',
  label: '',
  disabled: false,
  active: false,
}

/**
 * 面板的 aria 属性（share getTabpanelAria 真源，端侧展平）：
 * role=tabpanel（页签内容面板语义）。
 */
export interface LhTabPaneAria {
  role: string
}

export function getTabPaneAriaFields(): LhTabPaneAria {
  return { role: String(getTabpanelAria().role ?? '') }
}
