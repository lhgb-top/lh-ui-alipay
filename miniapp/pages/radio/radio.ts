Page({
  data: { modelValue: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ modelValue: event.detail?.value ?? '' })
  },
})
