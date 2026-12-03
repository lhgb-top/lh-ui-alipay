/**
 * skeleton demo
 */
Page({
  data: {
    loading: true,
  },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
