Page({
  data: { fixed: false },
  onFixedChange(event: { detail?: { fixed?: boolean } }) {
    this.setData({ fixed: event.detail?.fixed ?? false })
  },
})
