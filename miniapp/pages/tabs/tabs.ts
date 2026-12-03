Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: '用户管理' },
      { name: 'config', label: '配置管理' },
      { name: 'role', label: '角色管理', disabled: true },
    ],
    cardActive: 'user',
    cardItems: [
      { name: 'user', label: '用户管理' },
      { name: 'config', label: '配置管理' },
      { name: 'role', label: '角色管理' },
    ],
    closableActive: 'user',
    closableItems: [
      { name: 'user', label: '用户管理' },
      { name: 'config', label: '配置管理' },
      { name: 'role', label: '角色管理' },
    ],
  },
  onTabInput(event: { detail?: { value?: string } }) {
    this.setData({ activeName: event.detail?.value ?? '' })
  },
  onCardInput(event: { detail?: { value?: string } }) {
    this.setData({ cardActive: event.detail?.value ?? '' })
  },
  onClosableInput(event: { detail?: { value?: string } }) {
    this.setData({ closableActive: event.detail?.value ?? '' })
  },
  onTabRemove(event: { detail?: { name?: string } }) {
    const name = event.detail?.name ?? ''
    const items = this.data.closableItems.filter((item) => item.name !== name)
    this.setData({ closableItems: items })
  },
  onTabAdd() {
    const items = this.data.closableItems.slice()
    const next = `tab-${items.length + 1}`
    items.push({ name: next, label: `新页签 ${items.length + 1}` })
    this.setData({ closableItems: items })
  },
})
