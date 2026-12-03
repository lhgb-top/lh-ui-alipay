Page({
  data: { visible: false, result: '' },
  onTrigger() {
    this.setData({ visible: true })
  },
  onConfirm() {
    this.setData({ visible: false, result: '已确认' })
  },
  onCancel() {
    this.setData({ visible: false, result: '已取消' })
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
})
