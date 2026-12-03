Page({
  data: {
    controlled: 65_000,
    finished: false,
  },
  tick() {
    this.setData({ controlled: Math.max(0, this.data.controlled - 1000) })
  },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    this.setData({ finished: true })
  },
})
