/**
 * config-provider demo：JS 全局配置单例 + 视图包装（暗色模式）
 *
 * 注意：全局 size 是组件计算 class 时的兜底读取（getLhConfig()），
 * 已挂载实例在属性变化时才重算——demo 用 tick 强制重建节点让全局
 * 配置立即可见；真实工程通常在 app.ts 启动时一次性 setLhConfig。
 */
import { getLhConfig, setLhConfig } from '@lh-ui/alipay'

Page({
  data: {
    mode: 'light',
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

  onSetSize(event: { currentTarget?: { dataset?: { size?: string } } }) {
    const size = event.currentTarget?.dataset?.size
    // size 传空串表示清除全局兜底，回到组件默认值
    setLhConfig({ size: (size || undefined) as 'large' | 'small' | undefined })
    this.refreshConfigText()
    // 强制重建按钮节点，让新全局尺寸立即生效（见文件头说明）
    this.setData({ sizeTick: this.data.sizeTick + 1 })
  },
})
