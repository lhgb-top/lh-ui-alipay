Page({
  data: {
    value: '',
    rangeValue: '',
    multipleValue: '',
    inputVisible: false,
    inputValue: '',
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onRangeChange(event: { detail?: { value?: string } }) {
    this.setData({ rangeValue: event.detail?.value ?? '' })
  },
  onMultipleChange(event: { detail?: { value?: string } }) {
    this.setData({ multipleValue: event.detail?.value ?? '' })
  },
  onInputVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ inputVisible: event.detail?.visible ?? false })
  },
  onInputChange(event: { detail?: { value?: string } }) {
    this.setData({ inputValue: event.detail?.value ?? '', inputVisible: false })
  },
})
