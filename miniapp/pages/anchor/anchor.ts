Page({
  data: {
    scrollTop: 0,
    items: [
      { id: 'section-1', label: '第一节' },
      { id: 'section-2', label: '第二节' },
      { id: 'section-3', label: '第三节' },
    ],
  },
  onPageScroll(event: { scrollTop?: number }) {
    this.setData({ scrollTop: event.scrollTop ?? 0 })
  },
  onSelect(event: { detail?: { scrollTop?: number } }) {
    const top = event.detail?.scrollTop
    if (typeof top === 'number') {
      my.pageScrollTo({ scrollTop: top, duration: 300 })
    }
  },
})
