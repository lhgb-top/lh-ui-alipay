Page({
  data: {
    levels: ['h1', 'h2', 'h3', 'p', 'caption'],
    copyText: '国风水墨，一键复制',
    copied: '',
  },
  onCopy(event: { detail?: { text?: string } }) {
    this.setData({ copied: event.detail?.text ?? '' })
  },
})
