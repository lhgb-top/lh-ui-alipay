Page({
  data: { scrollTop: 0 },
  onPageScroll(event: { scrollTop?: number }) {
    this.setData({ scrollTop: event.scrollTop ?? 0 })
  },
  onClick() {
    my.pageScrollTo({ scrollTop: 0, duration: 300 })
  },
})
