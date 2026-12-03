Page({
  data: {
    value: '',
    selected: '',
    options: [
      { label: '张三', value: 'zhangsan' },
      { label: '李四', value: 'lisi' },
      { label: '王五', value: 'wangwu', disabled: true },
    ],
  },
  onValueChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onMentionSelect(event: { detail?: { option?: { label?: string } } }) {
    this.setData({ selected: event.detail?.option?.label ?? '' })
  },
})
