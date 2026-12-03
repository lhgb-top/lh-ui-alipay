Page({
  data: {
    visible: false,
    value: '',
    datetimeVisible: false,
    datetimeValue: '',
    monthVisible: false,
    monthValue: '',
    rangeVisible: false,
    rangeValue: '',
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '', visible: false })
  },
  onDatetimeVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ datetimeVisible: event.detail?.visible ?? false })
  },
  onDatetimeChange(event: { detail?: { value?: string } }) {
    this.setData({ datetimeValue: event.detail?.value ?? '', datetimeVisible: false })
  },
  onMonthVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ monthVisible: event.detail?.visible ?? false })
  },
  onMonthChange(event: { detail?: { value?: string } }) {
    this.setData({ monthValue: event.detail?.value ?? '', monthVisible: false })
  },
  onRangeVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ rangeVisible: event.detail?.visible ?? false })
  },
  onRangeChange(event: { detail?: { value?: string } }) {
    this.setData({ rangeValue: event.detail?.value ?? '', rangeVisible: false })
  },
})
