Page({
  data: {
    refreshing: false,
    items: [1, 2, 3] as number[],
    times: 0,
  },

  /** 页面级下拉刷新（支付宝端降级形态：触发后置 refreshing=true） */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = (this.data.times as number) + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
