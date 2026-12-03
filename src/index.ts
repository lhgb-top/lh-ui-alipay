/**
 * @lh-ui/alipay —— 支付宝小程序原生 UI 组件库总入口
 *
 * 【契约】组件清单为 registry 测试反向扫描的断言源（新增组件必须同步此处 +
 * demo + 契约测试 + docs，缺一即不合规，见 AGENTS.md 红线 7）。
 * 运行时引用 share 的 cjs lib 产物（开发者工具「构建 npm」消费）。
 */

/** 组件目录清单（src/components 下的真实组件，registry 测试反向扫描断言） */
export const LH_ALIPAY_COMPONENTS = [
  'lh-button',
  'lh-icon',
  'lh-input',
  'lh-tag',
  'lh-checkbox',
  'lh-radio',
  'lh-switch',
  'lh-dialog',
  'lh-config-provider',
  // M-w5 布局与基础
  'lh-divider',
  'lh-space',
  'lh-row',
  'lh-col',
  'lh-layout',
  'lh-header',
  'lh-aside',
  'lh-main',
  'lh-footer',
  'lh-avatar',
  'lh-badge',
  'lh-card',
  // 新组件族批次 1（swiper 封装：页内容插槽直写 swiper-item，count 供自绘 dots）
  'lh-carousel',
  // 新组件族批次 1（scroll-view 承载：lower-threshold + onScrollToLower 触底）
  'lh-list',
  'lh-search',
  'lh-pull-refresh',
  'lh-index-bar',
  'lh-index-bar-group',
  'lh-index-bar-item',
  'lh-watermark',
  'lh-ellipsis',
  'lh-highlight',
  'lh-countdown',
  // 新组件族批次 2（canvas 2d 形态：drawCircleTrack + drawCircleArc 重绘）
  'lh-circle-progress',
  // 新组件族批次 2（原生 API 薄壳：my.previewImage 缩放与滑动免费获得）
  'lh-image-preview',
  // 新组件族批次 2（canvas 2d 形态：encodeQrcode → drawQrcodeToCanvas 重绘）
  'lh-qrcode',
  'lh-empty',
  'lh-image',
  // 反馈与浮层（直接消费 share core，2026-11-05）
  'lh-alert',
  'lh-drawer',
  'lh-dropdown',
  'lh-popover',
  'lh-tooltip',
  'lh-popconfirm',
  // 导航与步骤
  'lh-tabs',
  'lh-steps',
  'lh-pagination',
  'lh-breadcrumb',
  'lh-timeline',
  'lh-segmented',
  // 表单增强
  'lh-input-number',
  'lh-select',
  'lh-slider',
  'lh-rate',
  'lh-form',
  'lh-form-item',
  // 数据展示
  'lh-progress',
  'lh-skeleton',
  'lh-statistic',
  'lh-transfer',
  'lh-tree',
  'lh-table',
  'lh-cascader',
  // 日期与高级
  'lh-date-picker',
  'lh-time-picker',
  'lh-calendar',
  'lh-virtual-list',
  'lh-notification',
  // 市场调研补齐（M-a5，2026-11-06）
  'lh-collapse',
  'lh-descriptions',
  'lh-spinner',
  'lh-affix',
  'lh-backtop',
  'lh-anchor',
  'lh-menu',
  'lh-upload',
  // M8 组件补齐批（2026-11-14，19 组件）
  'lh-text',
  'lh-link',
  'lh-result',
  'lh-skeleton-item',
  'lh-step',
  'lh-tab-pane',
  'lh-timeline-item',
  'lh-breadcrumb-item',
  'lh-menu-item',
  'lh-sub-menu',
  'lh-dropdown-item',
  'lh-collapse-item',
  'lh-autocomplete',
  'lh-input-tag',
  'lh-mentions',
  'lh-color-picker',
  'lh-tree-select',
  'lh-root-portal',
  'lh-chart',
  // 新组件族批次 3（canvas 2d 笔迹 + fixed 锚点吸附）
  'lh-signature',
  'lh-floating-panel',
  // 新组件族批次 4（navbar / tabbar / action-sheet / notice-bar / barcode）
  'lh-navbar',
  'lh-tabbar',
  'lh-action-sheet',
  'lh-notice-bar',
  'lh-barcode',
] as const

/** 挂载点组件清单（命令式服务的宿主组件） */
export const LH_ALIPAY_HOSTS = ['lh-message-host', 'lh-loading-host'] as const

/** 包元信息（与 package.json version 保持一致） */
export const LH_ALIPAY_VERSION = '0.1.0'

// 组件逻辑层纯函数工厂（单测与 TS 使用方消费；组件注册请走 usingComponents）
export { createLhButtonOptions } from './components/lh-button/lh-button'
export { createLhIconOptions } from './components/lh-icon/lh-icon'
export { createLhInputOptions } from './components/lh-input/lh-input'
export { createLhTagOptions } from './components/lh-tag/lh-tag'
export { createLhCheckboxOptions } from './components/lh-checkbox/lh-checkbox'
export { createLhRadioOptions } from './components/lh-radio/lh-radio'
export { createLhSwitchOptions } from './components/lh-switch/lh-switch'
export { createLhDialogOptions } from './components/lh-dialog/lh-dialog'
export { createLhConfigProviderOptions } from './components/lh-config-provider/lh-config-provider'
// M-w5 布局与基础
export { createLhDividerOptions } from './components/lh-divider/lh-divider'
export { createLhSpaceOptions } from './components/lh-space/lh-space'
export { createLhRowOptions } from './components/lh-row/lh-row'
export { createLhColOptions } from './components/lh-col/lh-col'
export { createLhLayoutOptions } from './components/lh-layout/lh-layout'
export { createLhHeaderOptions } from './components/lh-header/lh-header'
export { createLhAsideOptions } from './components/lh-aside/lh-aside'
export { createLhMainOptions } from './components/lh-main/lh-main'
export { createLhFooterOptions } from './components/lh-footer/lh-footer'
export { createLhAvatarOptions } from './components/lh-avatar/lh-avatar'
export { createLhBadgeOptions } from './components/lh-badge/lh-badge'
export { createLhCardOptions } from './components/lh-card/lh-card'
export { createLhCarouselOptions } from './components/lh-carousel/lh-carousel'
export { createLhListOptions } from './components/lh-list/lh-list'
export { createLhSearchOptions } from './components/lh-search/lh-search'
export { createLhPullRefreshOptions } from './components/lh-pull-refresh/lh-pull-refresh'
export { createLhIndexBarOptions } from './components/lh-index-bar/lh-index-bar'
export { createLhIndexBarGroupOptions } from './components/lh-index-bar-group/lh-index-bar-group'
export { createLhIndexBarItemOptions } from './components/lh-index-bar-item/lh-index-bar-item'
export { createLhWatermarkOptions } from './components/lh-watermark/lh-watermark'
export { createLhEllipsisOptions } from './components/lh-ellipsis/lh-ellipsis'
export { createLhHighlightOptions } from './components/lh-highlight/lh-highlight'
export { createLhCircleProgressOptions } from './components/lh-circle-progress/lh-circle-progress'
export { createLhImagePreviewOptions } from './components/lh-image-preview/lh-image-preview'
export { createLhQrcodeOptions } from './components/lh-qrcode/lh-qrcode'
export { createLhCountdownOptions } from './components/lh-countdown/lh-countdown'
export { createLhEmptyOptions } from './components/lh-empty/lh-empty'
export { createLhImageOptions } from './components/lh-image/lh-image'
// 反馈与浮层
export { createLhAlertOptions } from './components/lh-alert/lh-alert'
export { createLhDrawerOptions } from './components/lh-drawer/lh-drawer'
export { createLhDropdownOptions } from './components/lh-dropdown/lh-dropdown'
export { createLhPopoverOptions } from './components/lh-popover/lh-popover'
export { createLhTooltipOptions } from './components/lh-tooltip/lh-tooltip'
export { createLhPopconfirmOptions } from './components/lh-popconfirm/lh-popconfirm'
// 导航与步骤
export { createLhTabsOptions } from './components/lh-tabs/lh-tabs'
export { createLhStepsOptions } from './components/lh-steps/lh-steps'
export { createLhPaginationOptions } from './components/lh-pagination/lh-pagination'
export { createLhBreadcrumbOptions } from './components/lh-breadcrumb/lh-breadcrumb'
export { createLhTimelineOptions } from './components/lh-timeline/lh-timeline'
export { createLhSegmentedOptions } from './components/lh-segmented/lh-segmented'
// 表单增强
export { createLhInputNumberOptions } from './components/lh-input-number/lh-input-number'
export { createLhSelectOptions } from './components/lh-select/lh-select'
export { createLhSliderOptions } from './components/lh-slider/lh-slider'
export { createLhRateOptions } from './components/lh-rate/lh-rate'
export { createLhFormOptions } from './components/lh-form/lh-form'
export { createLhFormItemOptions } from './components/lh-form-item/lh-form-item'
// 数据展示
export { createLhProgressOptions } from './components/lh-progress/lh-progress'
export { createLhSkeletonOptions } from './components/lh-skeleton/lh-skeleton'
export { createLhStatisticOptions } from './components/lh-statistic/lh-statistic'
export { createLhTransferOptions } from './components/lh-transfer/lh-transfer'
export { createLhTreeOptions } from './components/lh-tree/lh-tree'
export { createLhTableOptions } from './components/lh-table/lh-table'
export { createLhCascaderOptions } from './components/lh-cascader/lh-cascader'
// 日期与高级
export { createLhDatePickerOptions } from './components/lh-date-picker/lh-date-picker'
export { createLhTimePickerOptions } from './components/lh-time-picker/lh-time-picker'
export { createLhCalendarOptions } from './components/lh-calendar/lh-calendar'
export { createLhVirtualListOptions } from './components/lh-virtual-list/lh-virtual-list'
export { createLhNotificationOptions } from './components/lh-notification/lh-notification'
// 市场调研补齐（M-a5）
export { createLhCollapseOptions } from './components/lh-collapse/lh-collapse'
export { createLhDescriptionsOptions } from './components/lh-descriptions/lh-descriptions'
export { createLhSpinnerOptions } from './components/lh-spinner/lh-spinner'
export { createLhAffixOptions } from './components/lh-affix/lh-affix'
export { createLhBackTopOptions } from './components/lh-backtop/lh-backtop'
export { createLhAnchorOptions } from './components/lh-anchor/lh-anchor'
export { createLhMenuOptions } from './components/lh-menu/lh-menu'
export { createLhUploadOptions } from './components/lh-upload/lh-upload'
// M8 组件补齐批（2026-11-14）
export { createLhTextOptions } from './components/lh-text/lh-text'
export { createLhLinkOptions } from './components/lh-link/lh-link'
export { createLhResultOptions } from './components/lh-result/lh-result'
export { createLhSkeletonItemOptions } from './components/lh-skeleton-item/lh-skeleton-item'
export { createLhStepOptions } from './components/lh-step/lh-step'
export { createLhTabPaneOptions } from './components/lh-tab-pane/lh-tab-pane'
export { createLhTimelineItemOptions } from './components/lh-timeline-item/lh-timeline-item'
export { createLhBreadcrumbItemOptions } from './components/lh-breadcrumb-item/lh-breadcrumb-item'
export { createLhMenuItemOptions } from './components/lh-menu-item/lh-menu-item'
export { createLhSubMenuOptions } from './components/lh-sub-menu/lh-sub-menu'
export { createLhDropdownItemOptions } from './components/lh-dropdown-item/lh-dropdown-item'
export { createLhCollapseItemOptions } from './components/lh-collapse-item/lh-collapse-item'
export { createLhAutocompleteOptions } from './components/lh-autocomplete/lh-autocomplete'
export { createLhInputTagOptions } from './components/lh-input-tag/lh-input-tag'
export { createLhMentionsOptions } from './components/lh-mentions/lh-mentions'
export { createLhColorPickerOptions } from './components/lh-color-picker/lh-color-picker'
export { createLhTreeSelectOptions } from './components/lh-tree-select/lh-tree-select'
export { createLhRootPortalOptions } from './components/lh-root-portal/lh-root-portal'
export { createLhChartOptions } from './components/lh-chart/lh-chart'
// 新组件族批次 3
export { createLhSignatureOptions } from './components/lh-signature/lh-signature'
export { createLhFloatingPanelOptions } from './components/lh-floating-panel/lh-floating-panel'
// 新组件族批次 4
export { createLhNavbarOptions } from './components/lh-navbar/lh-navbar'
export { createLhTabbarOptions } from './components/lh-tabbar/lh-tabbar'
export { createLhActionSheetOptions } from './components/lh-action-sheet/lh-action-sheet'
export { createLhNoticeBarOptions } from './components/lh-notice-bar/lh-notice-bar'
export { createLhBarcodeOptions } from './components/lh-barcode/lh-barcode'
export { createLhMessageHostOptions } from './message/lh-message-host'
export { createLhLoadingHostOptions } from './loading/lh-loading-host'

// 命令式服务
export { openLhMessage } from './message'
export type { LhMessageHandle, LhMessageOptions } from './message'
export { showLhLoading, closeLhLoading } from './loading'

// 全局配置单例
export { getLhConfig, onLhConfigChange, setLhConfig } from './config-provider/config'
export type { LhAlipayConfig } from './config-provider/config'
