/**
 * demo 首页：组件清单导航
 */
Page({
  data: {
    components: [
      'button',
      'icon',
      'input',
      'tag',
      'checkbox',
      'radio',
      'switch',
      'dialog',
      'message',
      'config-provider',
      'loading',
      'divider',
      'space',
      'grid',
      'layout',
      'avatar',
      'badge',
      'card',
      'empty',
      'image',
    ],
  },
  onTap(event: { currentTarget?: { dataset?: { name?: string } } }) {
    const name = event.currentTarget?.dataset?.name
    if (name) my.navigateTo({ url: `/pages/${name}/${name}` })
  },
})
