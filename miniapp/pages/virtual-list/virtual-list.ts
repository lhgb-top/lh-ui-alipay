function buildItems(count: number): Array<{ key: string; label: string }> {
  const items: Array<{ key: string; label: string }> = []
  for (let i = 0; i < count; i += 1) {
    items.push({ key: `item-${i}`, label: `列表项 ${i + 1}` })
  }
  return items
}

Page({
  data: {
    items: buildItems(500),
    smallItems: buildItems(50),
    lastTapped: '',
  },
  onItemTap(event: { detail?: { index?: number; item?: { label?: string } } }) {
    const d = event.detail ?? {}
    this.setData({ lastTapped: `${d.item?.label}（index=${d.index}）` })
  },
})
