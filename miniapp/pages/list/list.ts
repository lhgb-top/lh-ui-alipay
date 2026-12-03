Page({
  data: {
    items: [
      '山水第一条',
      '花鸟第二条',
      '人物第三条',
      '楼阁第四条',
      '器物第五条',
    ] as string[],
    loading: false,
    finished: false,
    error: false,
    loadCount: 0,
    retryLoading: false,
    retryError: true,
    retryItems: ['条目 A', '条目 B'] as string[],
  },

  onLoad() {
    // 首屏 immediateCheck 生效（内容不足一屏时由组件触发 load）
  },

  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true, loadCount: (this.data.loadCount as number) + 1 })
    setTimeout(() => {
      const count = this.data.loadCount as number
      if (count >= 3) {
        this.setData({ loading: false, finished: true })
      } else {
        const more = (this.data.items as string[]).concat([
          `追加第 ${(this.data.items as string[]).length + 1} 条`,
          `追加第 ${(this.data.items as string[]).length + 2} 条`,
        ])
        this.setData({ items: more, loading: false })
      }
    }, 800)
  },

  /** 失败重试段：error 态点击底部重试即拉数据（update:error 回写由组件发出） */
  onRetryLoad() {
    this.setData({ retryLoading: true })
    setTimeout(() => {
      const more = (this.data.retryItems as string[]).concat([
        `重试追加 ${(this.data.retryItems as string[]).length + 1}`,
      ])
      this.setData({ retryItems: more, retryLoading: false, retryError: false })
    }, 600)
  },
})
