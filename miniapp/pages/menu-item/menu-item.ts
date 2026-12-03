Page({
  data: {
    activeIndex: 'order',
    clickedIndex: '',
    expanded: true,
  },
  onItemSelect(event: { detail?: { index?: string } }) {
    // 使用方回写 active（受控语义）
    this.setData({ activeIndex: event.detail?.index ?? '', clickedIndex: event.detail?.index ?? '' })
  },
  onSubMenuToggle(event: { detail?: { index?: string; opened?: boolean } }) {
    this.setData({ expanded: event.detail?.opened ?? false })
  },
})
