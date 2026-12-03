Page({
  data: { visible: false, direction: 'right' },
  openRight() {
    this.setData({ visible: true, direction: 'right' })
  },
  openLeft() {
    this.setData({ visible: true, direction: 'left' })
  },
  openTop() {
    this.setData({ visible: true, direction: 'top' })
  },
  openBottom() {
    this.setData({ visible: true, direction: 'bottom' })
  },
  onClose() {
    this.setData({ visible: false })
  },
})
