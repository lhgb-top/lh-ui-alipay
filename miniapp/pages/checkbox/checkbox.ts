Page({
  data: { checked1: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked1: event.detail?.checked ?? false })
  },
})
