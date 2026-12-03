Page({
  data: {
    value: '',
    value2: '口红',
    times: 0,
    last: '',
    cancelTip: '',
  },

  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },

  onInput2(event: { detail?: { value?: string } }) {
    this.setData({ value2: event.detail?.value ?? '' })
  },

  onSearch(event: { detail?: { value?: string } }) {
    this.setData({
      times: (this.data.times as number) + 1,
      last: `提交了「${event.detail?.value ?? ''}」`,
    })
  },

  onClear() {
    this.setData({ value: '', last: '已清除' })
  },

  onCancel() {
    this.setData({ cancelTip: '点击了取消' })
  },
})
