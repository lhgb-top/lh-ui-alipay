/**
 * loading 命令式服务 demo（挂载点组件模式：页面放 <lh-loading-host />）
 */
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onLoading() {
    showLhLoading({ text: '加载中' })
    setTimeout(() => closeLhLoading(), 2000)
  },

  onLoadingText() {
    showLhLoading({ text: '正在提交订单…' })
    setTimeout(() => closeLhLoading(), 2000)
  },

  onLoadingBackground() {
    showLhLoading({ text: '深色遮罩', background: 'rgba(0, 0, 0, 0.6)' })
    setTimeout(() => closeLhLoading(), 2000)
  },
})
