Page({
  data: {
    expanded: true,
  },
  onSubMenuToggle(event: { detail?: { index?: string; opened?: boolean } }) {
    // 使用方回写 expanded（受控语义，点标题只发 toggle）
    this.setData({ expanded: event.detail?.opened ?? false })
  },
})
