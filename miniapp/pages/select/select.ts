Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '广州', value: 'guangzhou', disabled: true },
      { label: '深圳', value: 'shenzhen' },
    ],
    clearableVisible: false,
    clearableValue: 'shanghai',
    filterableVisible: false,
    filterableValue: '',
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
  onSelectChange(event: { detail?: { value?: string; option?: { label?: string } } }) {
    this.setData({
      value: event.detail?.value ?? '',
      visible: false,
    })
  },
  onClearableVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ clearableVisible: event.detail?.visible ?? false })
  },
  onClearableChange(event: { detail?: { value?: string } }) {
    this.setData({ clearableValue: event.detail?.value ?? '' })
  },
  onFilterableVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ filterableVisible: event.detail?.visible ?? false })
  },
  onFilterableChange(event: { detail?: { value?: string } }) {
    this.setData({ filterableValue: event.detail?.value ?? '' })
  },
})
