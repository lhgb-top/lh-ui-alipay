Page({
  data: { loading: false },
  onClick() {
    console.log('button click')
  },
  onOpenType(event: { detail?: Record<string, unknown> }) {
    console.log('opentypeevent', event.detail)
  },
})
