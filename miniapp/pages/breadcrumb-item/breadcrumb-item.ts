Page({
  data: {
    expanded: false,
  },
  onExpand() {
    this.setData({ expanded: true })
  },
  onItemClick(event: { detail?: { to?: string; index?: number } }) {
    // 使用方自行处理跳转（组件内 to 非空时也会补发 my.navigateTo）
    this.setData({ expanded: this.data.expanded })
  },
})
