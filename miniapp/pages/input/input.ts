Page({
  data: {
    value: '',
    value2: '预填文案',
  },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onInput2(event: { detail?: { value?: string } }) {
    this.setData({ value2: event.detail?.value ?? '' })
  },
  onClear() {
    this.setData({ value: '' })
  },
})
