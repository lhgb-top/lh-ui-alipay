Page({
  data: {
    current: 0,
    changed: 0,
  },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({
      current: event.detail?.value ?? 0,
      changed: (this.data.changed as number) + 1,
    })
  },
})
