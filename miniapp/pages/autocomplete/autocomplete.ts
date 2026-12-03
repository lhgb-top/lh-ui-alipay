Page({
  data: {
    value: '',
    selected: '',
    visible: false,
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '广州', value: 'guangzhou' },
      { label: '深圳', value: 'shenzhen', disabled: true },
    ],
  },
  onValueChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string } }) {
    this.setData({ selected: event.detail?.value ?? '' })
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
})
