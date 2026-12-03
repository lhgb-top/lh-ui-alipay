Page({
  data: {
    value: 3,
    halfValue: 2.5,
    readonlyValue: 4,
  },
  onInput(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
  onHalfInput(event: { detail?: { value?: number } }) {
    this.setData({ halfValue: event.detail?.value ?? 0 })
  },
})
