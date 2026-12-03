Page({
  data: {
    value: 30,
    marks: { 0: '0°C', 25: '25°C', 50: '50°C', 75: '75°C', 100: '100°C' },
    range: [20, 60],
  },
  onInput(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
  onRangeInput(event: { detail?: { value?: [number, number] } }) {
    this.setData({ range: event.detail?.value ?? [0, 0] })
  },
})
