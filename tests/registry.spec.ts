/**
 * registry + 契约反向扫描测试
 *
 * 【家族对齐】机制对齐 uniapp / wxapp 仓的 registry.spec：src/index.ts 的清单与
 * src/components 真实目录、各组件 createLh<Name>Options 工厂导出三者必须一致，
 * 且 properties 默认值与 logic 层 LH_*_DEFAULTS 常量一致（防跨端漂移，
 * 对齐总纲 R-n2 精神）。
 *
 * 所有的磁盘读取都走 resolveInRoot：清单为仓内字面量，防御性确认解析结果不越出仓根。
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_ALIPAY_COMPONENTS,
  LH_ALIPAY_HOSTS,
  createLhAsideOptions,
  createLhAvatarOptions,
  createLhBadgeOptions,
  createLhButtonOptions,
  createLhCardOptions,
  createLhCarouselOptions,
  createLhCheckboxOptions,
  createLhColOptions,
  createLhConfigProviderOptions,
  createLhCountdownOptions,
  createLhDialogOptions,
  createLhDividerOptions,
  createLhEmptyOptions,
  createLhFooterOptions,
  createLhHeaderOptions,
  createLhIconOptions,
  createLhImageOptions,
  createLhInputOptions,
  createLhLayoutOptions,
  createLhLoadingHostOptions,
  createLhMainOptions,
  createLhMessageHostOptions,
  createLhRadioOptions,
  createLhRowOptions,
  createLhSpaceOptions,
  createLhSwitchOptions,
  createLhTagOptions,
  createLhAlertOptions,
  createLhDrawerOptions,
  createLhDropdownOptions,
  createLhPopoverOptions,
  createLhPopconfirmOptions,
  createLhTooltipOptions,
  createLhTabsOptions,
  createLhStepsOptions,
  createLhPaginationOptions,
  createLhBreadcrumbOptions,
  createLhTimelineOptions,
  createLhSegmentedOptions,
  createLhInputNumberOptions,
  createLhSelectOptions,
  createLhSliderOptions,
  createLhRateOptions,
  createLhFormOptions,
  createLhFormItemOptions,
  createLhDatePickerOptions,
  createLhTimePickerOptions,
  createLhCalendarOptions,
  createLhVirtualListOptions,
  createLhNotificationOptions,
  createLhProgressOptions,
  createLhSkeletonOptions,
  createLhStatisticOptions,
  createLhTransferOptions,
  createLhTreeOptions,
  createLhTableOptions,
  createLhCascaderOptions,
  createLhCollapseOptions,
  createLhDescriptionsOptions,
  createLhSpinnerOptions,
  createLhAffixOptions,
  createLhBackTopOptions,
  createLhAnchorOptions,
  createLhMenuOptions,
  createLhUploadOptions,
  createLhTextOptions,
  createLhLinkOptions,
  createLhSearchOptions,
  createLhPullRefreshOptions,
  createLhIndexBarOptions,
  createLhIndexBarGroupOptions,
  createLhIndexBarItemOptions,
  createLhWatermarkOptions,
  createLhEllipsisOptions,
  createLhHighlightOptions,
  createLhCircleProgressOptions,
  createLhImagePreviewOptions,
  createLhQrcodeOptions,
  createLhListOptions,
  createLhResultOptions,
  createLhSkeletonItemOptions,
  createLhStepOptions,
  createLhTabPaneOptions,
  createLhTimelineItemOptions,
  createLhBreadcrumbItemOptions,
  createLhMenuItemOptions,
  createLhSubMenuOptions,
  createLhDropdownItemOptions,
  createLhCollapseItemOptions,
  createLhAutocompleteOptions,
  createLhInputTagOptions,
  createLhMentionsOptions,
  createLhColorPickerOptions,
  createLhTreeSelectOptions,
  createLhRootPortalOptions,
  createLhChartOptions,
  createLhSignatureOptions,
  createLhFloatingPanelOptions,
  createLhNavbarOptions,
  createLhTabbarOptions,
  createLhActionSheetOptions,
  createLhNoticeBarOptions,
  createLhBarcodeOptions,
} from '../src/index'
import { kebabToCamel } from '../src/utils/props'
import { LH_CAROUSEL_DEFAULTS } from '../src/components/lh-carousel/types'
import { LH_LIST_DEFAULTS } from '../src/components/lh-list/types'
import { LH_SEARCH_DEFAULTS } from '../src/components/lh-search/types'
import { LH_PULL_REFRESH_DEFAULTS } from '../src/components/lh-pull-refresh/types'
import {
  LH_INDEX_BAR_DEFAULTS,
} from '../src/components/lh-index-bar/types'
import { LH_INDEX_BAR_GROUP_DEFAULTS } from '../src/components/lh-index-bar-group/types'
import { LH_INDEX_BAR_ITEM_DEFAULTS } from '../src/components/lh-index-bar-item/types'
import { LH_WATERMARK_DEFAULTS } from '../src/components/lh-watermark/types'
import { LH_ELLIPSIS_DEFAULTS } from '../src/components/lh-ellipsis/types'
import { LH_HIGHLIGHT_DEFAULTS } from '../src/components/lh-highlight/types'
import { LH_CIRCLE_PROGRESS_DEFAULTS } from '../src/components/lh-circle-progress/types'
import { LH_IMAGE_PREVIEW_DEFAULTS } from '../src/components/lh-image-preview/types'
import { LH_QRCODE_DEFAULTS } from '../src/components/lh-qrcode/types'
import { LH_BUTTON_DEFAULTS } from '../src/components/lh-button/logic'
import { LH_ICON_DEFAULTS } from '../src/components/lh-icon/logic'
import { LH_INPUT_DEFAULTS } from '../src/components/lh-input/logic'
import { LH_TAG_DEFAULTS } from '../src/components/lh-tag/logic'
import { LH_CHECKBOX_DEFAULTS } from '../src/components/lh-checkbox/logic'
import { LH_RADIO_DEFAULTS } from '../src/components/lh-radio/logic'
import { LH_SWITCH_DEFAULTS } from '../src/components/lh-switch/logic'
import { LH_DIALOG_DEFAULTS } from '../src/components/lh-dialog/logic'
import { LH_CONFIG_PROVIDER_DEFAULTS } from '../src/components/lh-config-provider/logic'
import { LH_DIVIDER_DEFAULTS } from '../src/components/lh-divider/logic'
import { LH_SPACE_DEFAULTS } from '../src/components/lh-space/logic'
import { LH_ROW_DEFAULTS } from '../src/components/lh-row/logic'
import { LH_COL_DEFAULTS } from '../src/components/lh-col/logic'
import { LH_LAYOUT_DEFAULTS } from '../src/components/lh-layout/logic'
import { LH_HEADER_DEFAULTS } from '../src/components/lh-header/logic'
import { LH_ASIDE_DEFAULTS } from '../src/components/lh-aside/logic'
import { LH_MAIN_DEFAULTS } from '../src/components/lh-main/logic'
import { LH_FOOTER_DEFAULTS } from '../src/components/lh-footer/logic'
import { LH_AVATAR_DEFAULTS } from '../src/components/lh-avatar/logic'
import { LH_BADGE_DEFAULTS } from '../src/components/lh-badge/logic'
import { LH_CARD_DEFAULTS } from '../src/components/lh-card/logic'
import { LH_COUNTDOWN_DEFAULTS } from '../src/components/lh-countdown/types'
import { LH_EMPTY_DEFAULTS } from '../src/components/lh-empty/logic'
import { LH_IMAGE_DEFAULTS } from '../src/components/lh-image/logic'
import { LH_ALERT_DEFAULTS } from '../src/components/lh-alert/logic'
import { LH_DRAWER_DEFAULTS } from '../src/components/lh-drawer/logic'
import { LH_DROPDOWN_DEFAULTS } from '../src/components/lh-dropdown/logic'
import { LH_POPOVER_DEFAULTS } from '../src/components/lh-popover/logic'
import { LH_TOOLTIP_DEFAULTS } from '../src/components/lh-tooltip/logic'
import { LH_POPCONFIRM_DEFAULTS } from '../src/components/lh-popconfirm/logic'
import { LH_TABS_DEFAULTS } from '../src/components/lh-tabs/logic'
import { LH_STEPS_DEFAULTS } from '../src/components/lh-steps/logic'
import { LH_PAGINATION_DEFAULTS } from '../src/components/lh-pagination/logic'
import { LH_BREADCRUMB_DEFAULTS } from '../src/components/lh-breadcrumb/logic'
import { LH_TIMELINE_DEFAULTS } from '../src/components/lh-timeline/logic'
import { LH_SEGMENTED_DEFAULTS } from '../src/components/lh-segmented/logic'
import { LH_INPUT_NUMBER_DEFAULTS } from '../src/components/lh-input-number/logic'
import { LH_SELECT_DEFAULTS } from '../src/components/lh-select/logic'
import { LH_SLIDER_DEFAULTS } from '../src/components/lh-slider/logic'
import { LH_RATE_DEFAULTS } from '../src/components/lh-rate/logic'
import { LH_FORM_DEFAULTS } from '../src/components/lh-form/logic'
import { LH_FORM_ITEM_DEFAULTS } from '../src/components/lh-form-item/logic'
import { LH_DATE_PICKER_DEFAULTS } from '../src/components/lh-date-picker/logic'
import { LH_TIME_PICKER_DEFAULTS } from '../src/components/lh-time-picker/logic'
import { LH_CALENDAR_DEFAULTS } from '../src/components/lh-calendar/logic'
import { LH_VIRTUAL_LIST_DEFAULTS } from '../src/components/lh-virtual-list/logic'
import { LH_NOTIFICATION_DEFAULTS } from '../src/components/lh-notification/logic'
import { LH_PROGRESS_DEFAULTS } from '../src/components/lh-progress/logic'
import { LH_SKELETON_DEFAULTS } from '../src/components/lh-skeleton/logic'
import { LH_STATISTIC_DEFAULTS } from '../src/components/lh-statistic/logic'
import { LH_TRANSFER_DEFAULTS } from '../src/components/lh-transfer/logic'
import { LH_TREE_DEFAULTS } from '../src/components/lh-tree/logic'
import { LH_TABLE_DEFAULTS } from '../src/components/lh-table/logic'
import { LH_CASCADER_DEFAULTS } from '../src/components/lh-cascader/logic'
import { LH_COLLAPSE_DEFAULTS } from '../src/components/lh-collapse/logic'
import { LH_DESCRIPTIONS_DEFAULTS } from '../src/components/lh-descriptions/logic'
import { LH_SPINNER_DEFAULTS } from '../src/components/lh-spinner/logic'
import { LH_AFFIX_DEFAULTS } from '../src/components/lh-affix/logic'
import { LH_BACKTOP_DEFAULTS } from '../src/components/lh-backtop/logic'
import { LH_ANCHOR_DEFAULTS } from '../src/components/lh-anchor/logic'
import { LH_MENU_DEFAULTS } from '../src/components/lh-menu/logic'
import { LH_UPLOAD_DEFAULTS } from '../src/components/lh-upload/logic'
import { LH_TEXT_DEFAULTS } from '../src/components/lh-text/logic'
import { LH_LINK_DEFAULTS } from '../src/components/lh-link/logic'
import { LH_RESULT_DEFAULTS } from '../src/components/lh-result/logic'
import { LH_SKELETON_ITEM_DEFAULTS } from '../src/components/lh-skeleton-item/logic'
import { LH_STEP_DEFAULTS } from '../src/components/lh-step/logic'
import { LH_TAB_PANE_DEFAULTS } from '../src/components/lh-tab-pane/logic'
import { LH_TIMELINE_ITEM_DEFAULTS } from '../src/components/lh-timeline-item/logic'
import { LH_BREADCRUMB_ITEM_DEFAULTS } from '../src/components/lh-breadcrumb-item/logic'
import { LH_MENU_ITEM_DEFAULTS } from '../src/components/lh-menu-item/logic'
import { LH_SUB_MENU_DEFAULTS } from '../src/components/lh-sub-menu/logic'
import { LH_DROPDOWN_ITEM_DEFAULTS } from '../src/components/lh-dropdown-item/logic'
import { LH_COLLAPSE_ITEM_DEFAULTS } from '../src/components/lh-collapse-item/logic'
import { LH_AUTOCOMPLETE_DEFAULTS } from '../src/components/lh-autocomplete/logic'
import { LH_INPUT_TAG_DEFAULTS } from '../src/components/lh-input-tag/logic'
import { LH_MENTIONS_DEFAULTS } from '../src/components/lh-mentions/logic'
import { LH_COLOR_PICKER_DEFAULTS } from '../src/components/lh-color-picker/logic'
import { LH_TREE_SELECT_DEFAULTS } from '../src/components/lh-tree-select/logic'
import { LH_ROOT_PORTAL_DEFAULTS } from '../src/components/lh-root-portal/logic'
import { LH_CHART_DEFAULTS } from '../src/components/lh-chart/logic'
import { LH_SIGNATURE_DEFAULTS } from '../src/components/lh-signature/types'
import { LH_FLOATING_PANEL_DEFAULTS } from '../src/components/lh-floating-panel/types'
import { LH_NAVBAR_DEFAULTS } from '../src/components/lh-navbar/types'
import { LH_TABBAR_DEFAULTS } from '../src/components/lh-tabbar/types'
import { LH_ACTION_SHEET_DEFAULTS } from '../src/components/lh-action-sheet/types'
import { LH_NOTICE_BAR_DEFAULTS } from '../src/components/lh-notice-bar/types'
import { LH_BARCODE_DEFAULTS } from '../src/components/lh-barcode/types'

// 不用 import.meta.url：vitest 跑在仓根，process.cwd() 即仓库根
const root = process.cwd()

/** 把相对路径解析进仓根并做边界校验（防路径穿越） */
function resolveInRoot(rel: string): string {
  const file = path.resolve(root, rel)
  if (!file.startsWith(root + path.sep)) throw new Error(`路径越界：${rel}`)
  return file
}

/** 挂载点组件在 src/{message,loading}，其余组件在 src/components/<name> */
const componentRoot = (name: string) =>
  name === 'lh-message-host'
    ? 'src/message'
    : name === 'lh-loading-host'
      ? 'src/loading'
      : `src/components/${name}`

const FACTORIES: Record<string, () => { properties?: Record<string, unknown> }> = {
  'lh-button': createLhButtonOptions,
  'lh-icon': createLhIconOptions,
  'lh-input': createLhInputOptions,
  'lh-tag': createLhTagOptions,
  'lh-checkbox': createLhCheckboxOptions,
  'lh-radio': createLhRadioOptions,
  'lh-switch': createLhSwitchOptions,
  'lh-dialog': createLhDialogOptions,
  'lh-config-provider': createLhConfigProviderOptions,
  'lh-divider': createLhDividerOptions,
  'lh-space': createLhSpaceOptions,
  'lh-row': createLhRowOptions,
  'lh-col': createLhColOptions,
  'lh-layout': createLhLayoutOptions,
  'lh-header': createLhHeaderOptions,
  'lh-aside': createLhAsideOptions,
  'lh-main': createLhMainOptions,
  'lh-footer': createLhFooterOptions,
  'lh-avatar': createLhAvatarOptions,
  'lh-badge': createLhBadgeOptions,
  'lh-card': createLhCardOptions,
  'lh-carousel': createLhCarouselOptions,
  'lh-list': createLhListOptions,
  'lh-search': createLhSearchOptions,
  'lh-pull-refresh': createLhPullRefreshOptions,
  'lh-index-bar': createLhIndexBarOptions,
  'lh-index-bar-group': createLhIndexBarGroupOptions,
  'lh-index-bar-item': createLhIndexBarItemOptions,
  'lh-watermark': createLhWatermarkOptions,
  'lh-ellipsis': createLhEllipsisOptions,
  'lh-highlight': createLhHighlightOptions,
  'lh-circle-progress': createLhCircleProgressOptions,
  'lh-image-preview': createLhImagePreviewOptions,
  'lh-qrcode': createLhQrcodeOptions,
  'lh-countdown': createLhCountdownOptions,
  'lh-empty': createLhEmptyOptions,
  'lh-image': createLhImageOptions,
  'lh-alert': createLhAlertOptions,
  'lh-drawer': createLhDrawerOptions,
  'lh-dropdown': createLhDropdownOptions,
  'lh-popover': createLhPopoverOptions,
  'lh-tooltip': createLhTooltipOptions,
  'lh-popconfirm': createLhPopconfirmOptions,
  'lh-tabs': createLhTabsOptions,
  'lh-steps': createLhStepsOptions,
  'lh-pagination': createLhPaginationOptions,
  'lh-breadcrumb': createLhBreadcrumbOptions,
  'lh-timeline': createLhTimelineOptions,
  'lh-segmented': createLhSegmentedOptions,
  'lh-input-number': createLhInputNumberOptions,
  'lh-select': createLhSelectOptions,
  'lh-slider': createLhSliderOptions,
  'lh-rate': createLhRateOptions,
  'lh-form': createLhFormOptions,
  'lh-form-item': createLhFormItemOptions,
  'lh-date-picker': createLhDatePickerOptions,
  'lh-time-picker': createLhTimePickerOptions,
  'lh-calendar': createLhCalendarOptions,
  'lh-virtual-list': createLhVirtualListOptions,
  'lh-notification': createLhNotificationOptions,
  'lh-progress': createLhProgressOptions,
  'lh-skeleton': createLhSkeletonOptions,
  'lh-statistic': createLhStatisticOptions,
  'lh-transfer': createLhTransferOptions,
  'lh-tree': createLhTreeOptions,
  'lh-table': createLhTableOptions,
  'lh-cascader': createLhCascaderOptions,
  'lh-collapse': createLhCollapseOptions,
  'lh-descriptions': createLhDescriptionsOptions,
  'lh-spinner': createLhSpinnerOptions,
  'lh-affix': createLhAffixOptions,
  'lh-backtop': createLhBackTopOptions,
  'lh-anchor': createLhAnchorOptions,
  'lh-menu': createLhMenuOptions,
  'lh-upload': createLhUploadOptions,
  'lh-text': createLhTextOptions,
  'lh-link': createLhLinkOptions,
  'lh-result': createLhResultOptions,
  'lh-skeleton-item': createLhSkeletonItemOptions,
  'lh-step': createLhStepOptions,
  'lh-tab-pane': createLhTabPaneOptions,
  'lh-timeline-item': createLhTimelineItemOptions,
  'lh-breadcrumb-item': createLhBreadcrumbItemOptions,
  'lh-menu-item': createLhMenuItemOptions,
  'lh-sub-menu': createLhSubMenuOptions,
  'lh-dropdown-item': createLhDropdownItemOptions,
  'lh-collapse-item': createLhCollapseItemOptions,
  'lh-autocomplete': createLhAutocompleteOptions,
  'lh-input-tag': createLhInputTagOptions,
  'lh-mentions': createLhMentionsOptions,
  'lh-color-picker': createLhColorPickerOptions,
  'lh-tree-select': createLhTreeSelectOptions,
  'lh-root-portal': createLhRootPortalOptions,
  'lh-chart': createLhChartOptions,
  'lh-signature': createLhSignatureOptions,
  'lh-floating-panel': createLhFloatingPanelOptions,
  'lh-navbar': createLhNavbarOptions,
  'lh-tabbar': createLhTabbarOptions,
  'lh-action-sheet': createLhActionSheetOptions,
  'lh-notice-bar': createLhNoticeBarOptions,
  'lh-barcode': createLhBarcodeOptions,
  'lh-message-host': createLhMessageHostOptions,
  'lh-loading-host': createLhLoadingHostOptions,
}

/**
 * 全组件 LH_*_DEFAULTS 表（logic 层默认值真源）。
 * 通用扫描断言 properties 声明的每个默认值都与 logic 常量一致（kebab 键归一后比较），
 * 新增组件只需在此表登记一处。
 */
const LOGIC_DEFAULTS: Record<string, object> = {
  'lh-button': LH_BUTTON_DEFAULTS,
  'lh-icon': LH_ICON_DEFAULTS,
  'lh-input': LH_INPUT_DEFAULTS,
  'lh-tag': LH_TAG_DEFAULTS,
  'lh-checkbox': LH_CHECKBOX_DEFAULTS,
  'lh-radio': LH_RADIO_DEFAULTS,
  'lh-switch': LH_SWITCH_DEFAULTS,
  'lh-dialog': LH_DIALOG_DEFAULTS,
  'lh-config-provider': LH_CONFIG_PROVIDER_DEFAULTS,
  'lh-divider': LH_DIVIDER_DEFAULTS,
  'lh-space': LH_SPACE_DEFAULTS,
  'lh-row': LH_ROW_DEFAULTS,
  'lh-col': LH_COL_DEFAULTS,
  'lh-layout': LH_LAYOUT_DEFAULTS,
  'lh-header': LH_HEADER_DEFAULTS,
  'lh-aside': LH_ASIDE_DEFAULTS,
  'lh-main': LH_MAIN_DEFAULTS,
  'lh-footer': LH_FOOTER_DEFAULTS,
  'lh-avatar': LH_AVATAR_DEFAULTS,
  'lh-badge': LH_BADGE_DEFAULTS,
  'lh-card': LH_CARD_DEFAULTS,
  'lh-carousel': LH_CAROUSEL_DEFAULTS,
  'lh-list': LH_LIST_DEFAULTS,
  'lh-search': LH_SEARCH_DEFAULTS,
  'lh-pull-refresh': LH_PULL_REFRESH_DEFAULTS,
  'lh-index-bar': LH_INDEX_BAR_DEFAULTS,
  'lh-index-bar-group': LH_INDEX_BAR_GROUP_DEFAULTS,
  'lh-index-bar-item': LH_INDEX_BAR_ITEM_DEFAULTS,
  'lh-watermark': LH_WATERMARK_DEFAULTS,
  'lh-ellipsis': LH_ELLIPSIS_DEFAULTS,
  'lh-highlight': LH_HIGHLIGHT_DEFAULTS,
  'lh-circle-progress': LH_CIRCLE_PROGRESS_DEFAULTS,
  'lh-image-preview': LH_IMAGE_PREVIEW_DEFAULTS,
  'lh-qrcode': LH_QRCODE_DEFAULTS,
  'lh-countdown': LH_COUNTDOWN_DEFAULTS,
  'lh-empty': LH_EMPTY_DEFAULTS,
  'lh-image': LH_IMAGE_DEFAULTS,
  'lh-alert': LH_ALERT_DEFAULTS,
  'lh-drawer': LH_DRAWER_DEFAULTS,
  'lh-dropdown': LH_DROPDOWN_DEFAULTS,
  'lh-popover': LH_POPOVER_DEFAULTS,
  'lh-tooltip': LH_TOOLTIP_DEFAULTS,
  'lh-popconfirm': LH_POPCONFIRM_DEFAULTS,
  'lh-tabs': LH_TABS_DEFAULTS,
  'lh-steps': LH_STEPS_DEFAULTS,
  'lh-pagination': LH_PAGINATION_DEFAULTS,
  'lh-breadcrumb': LH_BREADCRUMB_DEFAULTS,
  'lh-timeline': LH_TIMELINE_DEFAULTS,
  'lh-segmented': LH_SEGMENTED_DEFAULTS,
  'lh-input-number': LH_INPUT_NUMBER_DEFAULTS,
  'lh-select': LH_SELECT_DEFAULTS,
  'lh-slider': LH_SLIDER_DEFAULTS,
  'lh-rate': LH_RATE_DEFAULTS,
  'lh-form': LH_FORM_DEFAULTS,
  'lh-form-item': LH_FORM_ITEM_DEFAULTS,
  'lh-date-picker': LH_DATE_PICKER_DEFAULTS,
  'lh-time-picker': LH_TIME_PICKER_DEFAULTS,
  'lh-calendar': LH_CALENDAR_DEFAULTS,
  'lh-virtual-list': LH_VIRTUAL_LIST_DEFAULTS,
  'lh-notification': LH_NOTIFICATION_DEFAULTS,
  'lh-progress': LH_PROGRESS_DEFAULTS,
  'lh-skeleton': LH_SKELETON_DEFAULTS,
  'lh-statistic': LH_STATISTIC_DEFAULTS,
  'lh-transfer': LH_TRANSFER_DEFAULTS,
  'lh-tree': LH_TREE_DEFAULTS,
  'lh-table': LH_TABLE_DEFAULTS,
  'lh-cascader': LH_CASCADER_DEFAULTS,
  'lh-collapse': LH_COLLAPSE_DEFAULTS,
  'lh-descriptions': LH_DESCRIPTIONS_DEFAULTS,
  'lh-spinner': LH_SPINNER_DEFAULTS,
  'lh-affix': LH_AFFIX_DEFAULTS,
  'lh-backtop': LH_BACKTOP_DEFAULTS,
  'lh-anchor': LH_ANCHOR_DEFAULTS,
  'lh-menu': LH_MENU_DEFAULTS,
  'lh-upload': LH_UPLOAD_DEFAULTS,
  'lh-text': LH_TEXT_DEFAULTS,
  'lh-link': LH_LINK_DEFAULTS,
  'lh-result': LH_RESULT_DEFAULTS,
  'lh-skeleton-item': LH_SKELETON_ITEM_DEFAULTS,
  'lh-step': LH_STEP_DEFAULTS,
  'lh-tab-pane': LH_TAB_PANE_DEFAULTS,
  'lh-timeline-item': LH_TIMELINE_ITEM_DEFAULTS,
  'lh-breadcrumb-item': LH_BREADCRUMB_ITEM_DEFAULTS,
  'lh-menu-item': LH_MENU_ITEM_DEFAULTS,
  'lh-sub-menu': LH_SUB_MENU_DEFAULTS,
  'lh-dropdown-item': LH_DROPDOWN_ITEM_DEFAULTS,
  'lh-collapse-item': LH_COLLAPSE_ITEM_DEFAULTS,
  'lh-autocomplete': LH_AUTOCOMPLETE_DEFAULTS,
  'lh-input-tag': LH_INPUT_TAG_DEFAULTS,
  'lh-mentions': LH_MENTIONS_DEFAULTS,
  'lh-color-picker': LH_COLOR_PICKER_DEFAULTS,
  'lh-tree-select': LH_TREE_SELECT_DEFAULTS,
  'lh-root-portal': LH_ROOT_PORTAL_DEFAULTS,
  'lh-chart': LH_CHART_DEFAULTS,
  'lh-signature': LH_SIGNATURE_DEFAULTS,
  'lh-floating-panel': LH_FLOATING_PANEL_DEFAULTS,
  'lh-navbar': LH_NAVBAR_DEFAULTS,
  'lh-tabbar': LH_TABBAR_DEFAULTS,
  'lh-action-sheet': LH_ACTION_SHEET_DEFAULTS,
  'lh-notice-bar': LH_NOTICE_BAR_DEFAULTS,
  'lh-barcode': LH_BARCODE_DEFAULTS,
}

describe('registry 反向扫描', () => {
  it('src/components 目录与 LH_ALIPAY_COMPONENTS 一致', () => {
    const dir = resolveInRoot('src/components')
    const onDisk = fs
      .readdirSync(dir)
      .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
      .sort()
    expect(onDisk).toEqual([...LH_ALIPAY_COMPONENTS].sort())
  })

  it('每个注册组件都有四件套（ts/json/axml）与工厂函数', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const dir = resolveInRoot(componentRoot(name))
      const tsFile = path.join(dir, `${name}.ts`)
      expect(fs.existsSync(tsFile), `${tsFile} 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.json`)), `${name}.json 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.axml`)), `${name}.axml 缺失`).toBe(true)
      expect(FACTORIES[name], `${name} 未导出 createLh*Options 工厂`).toBeDefined()
    }
    // logic/types 两件为组件独有约定（host 挂载点组件在 src/{message,loading}
    // 无此二件，豁免），防 lh-calendar 缺 types.ts 类契约漏洞漏网
    for (const name of LH_ALIPAY_COMPONENTS) {
      const dir = resolveInRoot(componentRoot(name))
      expect(fs.existsSync(path.join(dir, 'logic.ts')), `${name} logic.ts 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, 'types.ts')), `${name} types.ts 缺失`).toBe(true)
    }
  })

  it('组件 json 声明符合四件套约定（component + shared + addGlobalClass）', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const file = resolveInRoot(`${componentRoot(name)}/${name}.json`)
      const json = JSON.parse(fs.readFileSync(file, 'utf-8'))
      expect(json.component, `${name} json 缺 component`).toBe(true)
      expect(json.styleIsolation, `${name} json styleIsolation 应为 shared`).toBe('shared')
      expect(json.addGlobalClass, `${name} json 缺 addGlobalClass`).toBe(true)
    }
  })

  it('组件 json 不得声明 virtualHost（支付宝不支持，见 AGENTS 五.3）', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const file = resolveInRoot(`${componentRoot(name)}/${name}.json`)
      const json = JSON.parse(fs.readFileSync(file, 'utf-8'))
      expect(json.virtualHost, `${name} json 不得声明 virtualHost（支付宝平台差异）`).toBeUndefined()
    }
  })
})

describe('properties 默认值与 logic 层常量一致（防漂移）', () => {
  it('lh-button 默认 type=default / loading=false / disabled=false', () => {
    const props = createLhButtonOptions().properties as Record<string, { value?: unknown }>
    expect(props.type?.value).toBe('default')
    expect(props.loading?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
  })

  it('lh-switch 默认 checked=false', () => {
    const props = createLhSwitchOptions().properties as Record<string, { value?: unknown }>
    expect(props.checked?.value).toBe(false)
  })

  it('lh-input 默认 value 空串 / label-position=float', () => {
    const props = createLhInputOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props['label-position']?.value).toBe('float')
  })

  it('lh-dialog 默认 lockScroll / closeOnClickModal', () => {
    const props = createLhDialogOptions().properties as Record<string, { value?: unknown }>
    expect(props['lock-scroll']?.value).toBe(true)
    expect(props['close-on-click-modal']?.value).toBe(true)
  })

  it('M-a2 布局与基础组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhDividerOptions).direction?.value).toBe('horizontal')
    expect(read(createLhSpaceOptions).size?.value).toBe('medium')
    expect(read(createLhRowOptions).justify?.value).toBe('start')
    expect(read(createLhColOptions).span?.value).toBe(24)
    expect(read(createLhLayoutOptions).direction?.value).toBe('horizontal')
    expect(read(createLhAvatarOptions).shape?.value).toBe('circle')
    expect(read(createLhBadgeOptions).type?.value).toBe('danger')
    expect(read(createLhCardOptions).shadow?.value).toBe('always')
    expect(read(createLhImageOptions).fit?.value).toBe('cover')
  })

  it('布局容器壳默认带 extra-class 空串（自定义类名合并入口）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhHeaderOptions)['extra-class']?.value).toBe('')
    expect(read(createLhAsideOptions)['extra-class']?.value).toBe('')
    expect(read(createLhMainOptions)['extra-class']?.value).toBe('')
    expect(read(createLhFooterOptions)['extra-class']?.value).toBe('')
  })
})

describe('properties 默认值通用扫描（LOGIC_DEFAULTS 表）', () => {
  it('每个登记组件的 properties 默认值与 LH_*_DEFAULTS 逐键一致', () => {
    for (const [name, defaults] of Object.entries(LOGIC_DEFAULTS)) {
      const factory = FACTORIES[name]
      expect(factory, `${name} 未登记工厂`).toBeDefined()
      const raw = factory().properties as Record<string, { value?: unknown }> | undefined
      expect(raw, `${name} 无 properties 声明`).toBeDefined()
      // properties 键归一为 camelCase 后取每项 value，组成「properties 侧默认值表」
      const propDefaults: Record<string, unknown> = {}
      for (const [key, opt] of Object.entries(raw as Record<string, { value?: unknown }>)) {
        propDefaults[kebabToCamel(key)] = opt.value
      }
      for (const [key, expected] of Object.entries(defaults)) {
        // 内部状态键（不是对外 property，只在 logic 层存在）——登记在此防误报
        const INTERNAL_STATE_KEYS = ['focused']
        if ((name === 'lh-input' && INTERNAL_STATE_KEYS.includes(key))) continue
        // 【家族惯例】String 型 property 的「未设置」用 '' 编码（小程序 String 类型
        // 的 value 不宜为 undefined），logic 层契约用 undefined（走 getLhConfig 兜底）。
        // 两者同为 falsy 哨兵，视为等价；其余值严格比较。
        const actual = propDefaults[key]
        const bothUnsetSentinel = expected === undefined && (actual === undefined || actual === '')
        if (!bothUnsetSentinel) {
          expect(
            actual,
            `${name} properties.${key} 默认值与 LH_*_DEFAULTS 不一致`,
          ).toStrictEqual(expected)
        }
      }
    }
  })
})

describe('独立 spec 覆盖（两层测试的下限）', () => {
  it('每个注册组件都有独立 spec（tests/components/<name>.spec.ts 或 tests/button.spec.ts）', () => {
    const specsDir = resolveInRoot('tests/components')
    const componentSpecs = new Set(
      fs.existsSync(specsDir) ? fs.readdirSync(specsDir).filter((f) => f.endsWith('.spec.ts')) : [],
    )
    for (const name of LH_ALIPAY_COMPONENTS) {
      const short = name.replace(/^lh-/, '')
      const has = componentSpecs.has(`${short}.spec.ts`) || fs.existsSync(resolveInRoot(`tests/${short}.spec.ts`))
      expect(has, `${name} 缺独立 spec`).toBe(true)
    }
    // 聚合回归集与 services 契约保持存在
    expect(fs.existsSync(resolveInRoot('tests/components.spec.ts'))).toBe(true)
    expect(fs.existsSync(resolveInRoot('tests/services.spec.ts'))).toBe(true)
  })
})

describe('AXML 事件绑定运行时契约', () => {
  /**
   * 支付宝小程序编译期不校验模板里 onXxx="handler" 的 handler 是否存在——
   * 运行时点按才报「handler is not a function」，IDE 调试成本高。
   * 本测试把该检查前置到门禁：组件 axml 绑定的每个 handler 必须是 ts options
   * methods 里真实定义的方法（demo 页同理：Page({...}) 里的方法）。
   */
  /** 从模板提取事件绑定 handler 名（onXxx="m" / catchXxx="m"） */
  function extractHandlers(axml: string): string[] {
    return [...axml.matchAll(/(?:on|catch)[A-Z]\w+="(\w+)"/g)].map((m) => m[1])
  }

  /** 从组件 ts 提取 methods 块内定义的方法名（6 空格条目、4 空格收尾，兼容 CRLF） */
  function extractComponentMethods(ts: string): string[] {
    const block = ts.match(/methods:\s*{([\s\S]*?)\r?\n\s{4}\}/)
    return block ? [...block[1].matchAll(/^\s+(\w+)\s*\(/gm)].map((m) => m[1]) : []
  }

  /** 从 demo 页 ts 提取 Page({...}) 内定义的方法名（2 空格条目、0 空格收尾） */
  function extractPageMethods(ts: string): string[] {
    const block = ts.match(/Page\(\s*{([\s\S]*?)\r?\n}\)/)
    return block
      ? [...block[1].matchAll(/^\s{2}(\w+)\s*\(/gm)].map((m) => m[1])
      : []
  }

  it('组件 axml 的每个事件 handler 都是 methods 里定义的方法', () => {
    for (const name of LH_ALIPAY_COMPONENTS) {
      const dir = resolveInRoot(componentRoot(name))
      const axmlFile = path.join(dir, `${name}.axml`)
      const tsFile = path.join(dir, `${name}.ts`)
      if (!fs.existsSync(axmlFile) || !fs.existsSync(tsFile)) continue
      const handlers = extractHandlers(fs.readFileSync(axmlFile, 'utf-8'))
      const methods = extractComponentMethods(fs.readFileSync(tsFile, 'utf-8'))
      for (const handler of [...new Set(handlers)]) {
        expect(methods, `${name} axml 绑定 ${handler} 但 methods 未定义`).toContain(handler)
      }
    }
  })

  it('demo 页 axml 的每个事件 handler 都是 Page 里定义的方法', () => {
    const pagesDir = resolveInRoot('miniapp/pages')
    for (const page of fs.readdirSync(pagesDir)) {
      const pdir = path.join(pagesDir, page)
      if (!fs.statSync(pdir).isDirectory()) continue
      const axmlFile = path.join(pdir, `${page}.axml`)
      const tsFile = path.join(pdir, `${page}.ts`)
      if (!fs.existsSync(axmlFile) || !fs.existsSync(tsFile)) continue
      const handlers = extractHandlers(fs.readFileSync(axmlFile, 'utf-8'))
      const methods = extractPageMethods(fs.readFileSync(tsFile, 'utf-8'))
      for (const handler of [...new Set(handlers)]) {
        expect(methods, `demo ${page} 绑定 ${handler} 但 Page 未定义`).toContain(handler)
      }
    }
  })
})
