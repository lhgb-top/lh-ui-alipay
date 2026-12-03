Page({
  data: {
    value: 1,
    boundedValue: 5,
    precisionValue: 1.5,
  },
  onInput(event: { detail?: { value?: number | null } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
  onBoundedInput(event: { detail?: { value?: number | null } }) {
    this.setData({ boundedValue: event.detail?.value ?? null })
  },
  onPrecisionInput(event: { detail?: { value?: number | null } }) {
    this.setData({ precisionValue: event.detail?.value ?? null })
  },
})
