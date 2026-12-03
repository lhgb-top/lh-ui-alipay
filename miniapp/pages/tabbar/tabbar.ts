Page({
  data: {
    active: 0,
    items: [
      { text: '首页', icon: 'home', activeIcon: 'home-fill' },
      { text: '订单', icon: 'order', badge: 5 },
      { text: '消息', icon: 'message', dot: true },
      { text: '活动', icon: 'gift', disabled: true },
    ],
    inlineActive: 0,
    inlineItems: [
      { text: '推荐', icon: 'star' },
      { text: '收藏', icon: 'heart' },
      { text: '我的', icon: 'user' },
    ],
    lastEvent: '',
  },
  onSelect(e) {
    this.setData({ active: e.detail.index, lastEvent: `select ${e.detail.index}` })
  },
  onInlineSelect(e) {
    this.setData({ inlineActive: e.detail.index, lastEvent: `内嵌 select ${e.detail.index}` })
  },
})
