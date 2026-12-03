Page({
  data: {
    tags: ['国风', '水墨'],
    log: '',
  },
  onTagsChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
  onTagAdd(event: { detail?: { tag?: string } }) {
    this.setData({ log: `add: ${event.detail?.tag ?? ''}` })
  },
  onTagRemove(event: { detail?: { tag?: string } }) {
    this.setData({ log: `remove: ${event.detail?.tag ?? ''}` })
  },
})
