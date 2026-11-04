/**
 * message / loading 服务 demo（挂载点组件模式：页面放 host 即可）
 */
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

const CONTENT_MAP: Record<string, string> = {
  success: '保存成功',
  warning: '请注意输入',
  error: '操作失败',
  info: '这是一条提示',
}

Page({
  onMessage(event: { currentTarget?: { dataset?: { type?: string } } }) {
    const type = event.currentTarget?.dataset?.type ?? 'info'
    openLhMessage({
      type: type as 'success' | 'warning' | 'error' | 'info',
      content: CONTENT_MAP[type] ?? '提示',
    })
  },
  onLoading() {
    showLhLoading({ text: '加载中' })
    setTimeout(() => closeLhLoading(), 2000)
  },
  onClosable() {
    openLhMessage({
      type: 'info',
      content: '点 x 手动关闭',
      showClose: true,
      duration: 0,
    })
  },
})
