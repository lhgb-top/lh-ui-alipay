Page({
  data: {
    lastEvent: '',
  },
  onBack() {
    this.setData({ lastEvent: 'left-click（返回）' })
  },
  onMore() {
    this.setData({ lastEvent: 'right-click（更多）' })
  },
})
