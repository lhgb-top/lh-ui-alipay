Page({
  data: {
    commands: [],
  },
  onItemSelect(event: { detail?: { command?: string | number } }) {
    const command = event.detail?.command
    if (command === undefined) return
    this.setData({ commands: [...this.data.commands, String(command)].slice(-3) })
  },
})
