Page({
  data: { visible: false },
  open() {
    this.setData({ visible: true })
  },
  onClose() {
    this.setData({ visible: false })
  },
})
