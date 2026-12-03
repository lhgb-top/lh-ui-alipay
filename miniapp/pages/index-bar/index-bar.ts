Page({
  data: {
    current: '',
    groups: {
      A: ['阿白', '阿黄'],
      B: ['柏舟', '薄荷'],
      C: ['春日', '椿'],
    } as Record<string, string[]>,
  },

  onSelect(event: { detail?: { index?: string } }) {
    this.setData({ current: event.detail?.index ?? '' })
  },
})
