Page({
  data: {
    visible: false,
    value: '',
    stepVisible: false,
    stepValue: '',
  },
  onVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ visible: event.detail?.visible ?? false })
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onConfirm(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '', visible: false })
  },
  onStepVisibleChange(event: { detail?: { visible?: boolean } }) {
    this.setData({ stepVisible: event.detail?.visible ?? false })
  },
  onStepChange(event: { detail?: { value?: string } }) {
    this.setData({ stepValue: event.detail?.value ?? '' })
  },
  onStepConfirm(event: { detail?: { value?: string } }) {
    this.setData({ stepValue: event.detail?.value ?? '', stepVisible: false })
  },
})
