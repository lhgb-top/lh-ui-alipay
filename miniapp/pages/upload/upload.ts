Page({
  data: {
    fileList: [],
  },
  onChange(event: { detail?: { fileList?: unknown[] } }) {
    this.setData({ fileList: event.detail?.fileList ?? [] })
  },
  onExceed() {
    my.showToast({ content: '超出最大数量', type: 'fail' })
  },
  onReject() {
    my.showToast({ content: '文件被拒绝（类型/大小/重复）', type: 'fail' })
  },
})
