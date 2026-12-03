Page({
  data: {
    text: '价格调整通知：全场水墨主题组件 8 折起，活动截至本月底，先到先得。',
    multiText: '系统维护通知：今晚 22:00-23:00 暂停服务\n新版组件已发布，欢迎体验',
    staticText: '静态公告（mode=none 不滚动）',
    replayCount: 0,
    lastEvent: '',
  },
  onReplay() {
    this.setData({ replayCount: this.data.replayCount + 1 })
  },
  onClose() {
    this.setData({ lastEvent: 'close（已隐藏，换文案时恢复）' })
  },
  onReplayBtn() {
    this.selectComponent('#nb').replay()
    this.setData({ replayCount: 0 })
  },
})
