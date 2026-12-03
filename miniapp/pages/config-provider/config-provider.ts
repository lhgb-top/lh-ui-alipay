/**
 * config-provider demo：JS 全局配置单例 + 视图包装（暗色模式）
 *
 * 注意：全局 size 是组件计算 class 时的兜底读取（getLhConfig()），
 * 已挂载实例在属性变化时才重算——demo 用 tick 强制重建节点让全局
 * 配置立即可见；真实工程通常在 app.ts 启动时一次性 setLhConfig。
 *
 * 【R3 实测点登记 · 2026-11-05 页面级暗色运行时切换】
 * share theme 产物的暗色令牌块是 `page.dark, .dark` 复合选择器
 * （src/theme/index.acss，两支路同块生效）。Page 实例没有直接改写页面根
 * 节点 class 的 API，本页用页面级根容器 view 挂/去 `.dark` 走 `.dark` 支路
 * 实测令牌切换（暗色令牌沿子树级联）。
 * - `page.dark` 支路（页面根元素级联）与复合选择器 `page.dark, .dark` 在
 *   支付宝 ACSS 的解析支持度以支付宝开发者工具打开本页实测为准，实测后回填
 *   本文与 AGENTS.md 登记 R3；
 * - 组件级切换对照见下方 lh-config-provider 段（组件根节点挂 .dark，同一
 *   令牌块的另一消费形态）。
 */
import { getLhConfig, setLhConfig } from '@lh-ui/alipay'

Page({
  data: {
    mode: 'light',
    pageDark: false,
    sizeTick: 0,
    configText: '',
  },

  onLoad() {
    this.refreshConfigText()
  },

  refreshConfigText() {
    const config = getLhConfig()
    this.setData({
      configText: `size=${config.size ?? '默认'} · zIndex=${config.zIndex} · locale=${config.locale} · theme=${config.theme}`,
    })
  },

  onToggleMode() {
    this.setData({ mode: this.data.mode === 'dark' ? 'light' : 'dark' })
  },

  onTogglePageDark() {
    // 页面级根容器挂/去 .dark（theme/index.acss 的 page.dark,.dark 令牌块，
    // 生效性 R3 实测点见文件头登记）
    this.setData({ pageDark: !this.data.pageDark })
  },

  onSetSize(event: { currentTarget?: { dataset?: { size?: string } } }) {
    const size = event.currentTarget?.dataset?.size
    // size 传空串表示清除全局兜底，回到组件默认值
    setLhConfig({ size: (size || undefined) as 'large' | 'small' | undefined })
    this.refreshConfigText()
    // 强制重建按钮节点，让新全局尺寸立即生效（见文件头说明）
    this.setData({ sizeTick: this.data.sizeTick + 1 })
  },
})
