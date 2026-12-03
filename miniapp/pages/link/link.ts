Page({
  data: {
    clicked: '',
  },
  onLinkClick(event: { detail?: Record<string, unknown> }) {
    this.setData({ clicked: '链接被点按' })
  },
})
