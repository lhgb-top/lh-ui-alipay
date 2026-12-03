Page({
  data: { visible: false },
  onTrigger() {
    this.setData({ visible: true })
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
})
