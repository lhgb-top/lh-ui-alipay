Page({
  data: {
    visible: false,
    title: '系统通知',
    message: '这是一条普通的提示消息',
    type: 'info',
    position: 'top-right',
  },
  open(event: { currentTarget?: { dataset?: { type?: string; position?: string } } }) {
    const dataset = event.currentTarget?.dataset ?? {}
    this.setData({
      visible: true,
      type: dataset.type ?? 'info',
      position: dataset.position ?? 'top-right',
      // position 切换时把标题 / 文案一并刷新，便于观察四角定位
      title: '系统通知',
      message: `这是一条 ${dataset.type ?? 'info'} 类型的提示消息`,
    })
  },
  onClose() {
    // 受控：关闭按钮 / 自动关闭到点只发 close 事件，是否隐藏由外层决定
    this.setData({ visible: false })
  },
})
