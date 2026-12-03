# Runtime Debugging Checklist (Alipay DevTools)

This document is the **real-verification** checklist for lh-ui-alipay. Passing the unit tests / typecheck / verify:acss gates ≠ usable on the Mini Program side — every item below must be tested page by page in the Alipay DevTools and the conclusions filled back in.

## Current scale

- 61 components (23 debut + 38 backfilled, directly consuming share core pure functions) + 2 imperative services
- 57 demo pages (the home page contains all entries); 55 docs pages
- Gate status (executed in this session on 2026-11-06): `pnpm build` ✅ / `verify:acss` zero violations across 65 products ✅ / `pnpm test` 625 tests all green ✅ / `typecheck` ✅ / `lint` clean ✅

## Preparation

1. `pnpm build` (produces dist/components/, dist/theme/, dist/icon/)
2. Open `miniapp/` in the Alipay DevTools (appid is in `mini.project.json`; mini_npm ships with the build mirror)
3. The home page should list all 57 demo entries

## Risk registry (fill-back slots)

| ID | Risk | Verified conclusion |
| --- | --- | --- |
| R1 | npm build chain (mini.project.json form, dist mirroring mini_npm) | pending |
| R3 | ACSS whitelist vs WXSS support surface differences | pending |
| R4 | Event detail field shape differences | pending |

## Basics and layout (regression of the existing 23 components)

- [ ] button: type/size/plain/round/circle/loading/disabled — full-form rendering
- [ ] icon: iconfont glyphs render correctly (app.acss already imports dist/icon/iconfont.acss)
- [ ] input: float label rise, character count `3/20`, clear button
- [ ] tag / checkbox / radio / switch: modifier classes and checked states (the check mark is drawn by an `::after` pseudo-element — look closely)
- [ ] dialog: mask display, catchtouchmove scroll-penetration blocking, z-index via the global config
- [ ] divider / space / row+col grid (Grid positioning takes the host node as the child item — look closely)
- [ ] layout / header / aside / main / footer: flex layout
- [ ] avatar / badge / card / empty / image (`my.previewImage` index conversion)
- [ ] message / loading services: mount-point component subscription, queue trimming, duration semantics

## Feedback and overlays (B1)

- [ ] alert: four semantic colors, icon, closable, plain
- [ ] drawer: four directions, mask-closable, sizing
- [ ] dropdown: items rendering, command event callback payload, outside-click close
- [ ] popover: placement preset positioning (pure CSS), arrow, slot content
- [ ] tooltip: dark/light, placement
- [ ] popconfirm: confirm/cancel events, buttons reusing lh-button (composite usingComponents resolution)

## Navigation and steps (B2)

- [ ] tabs: tab switching, scrolling
- [ ] steps: step connectors (offsetTops equal-height estimation — look closely)
- [ ] pagination: page ranges and ellipses, page turning
- [ ] breadcrumb: hidden items
- [ ] timeline: timeline nodes
- [ ] segmented: segmented selector

## Form enhancements (B3)

- [ ] input-number: increment/decrement, stepping, disabled
- [ ] select: dropdown panel, selected write-back
- [ ] slider: touch drag value
- [ ] rate: star selection
- [ ] form / form-item: validation and error text

## Data display (B4)

- [ ] progress: linear/circular progress
- [ ] skeleton: skeleton row width sequence
- [ ] statistic: formatted values
- [ ] transfer: shuttle selection and moving
- [ ] tree: flat list rendering, expand/collapse
- [ ] table: header/row rendering, scroll-view scrolling
- [ ] cascader: cascade panel columns

## Date and advanced (B5)

- [ ] date-picker: calendar grid (Date has been plain-ified — look closely at the selected state)
- [ ] time-picker: time columns
- [ ] calendar: month view
- [ ] virtual-list: scroll-view rendering window; `estimated-item-height` dynamic-height mode (after the measurement patch, the window and totalHeight converge smoothly)
- [ ] notification: visible-driven, duration auto-close; `stack` stacked-queue mode (multi-card translateY offsets — for measurement-correction timing see R3)

## Priority verification items (the build pipeline just changed — look first)

- [ ] pagination **active page background**: share's `.lh-pagination__page--active` and `:hover` variants are comma-joined rules; the purification pipeline now filters per fragment (previously the base style was collateral damage) — open the pagination demo and check whether the current page highlight renders
- [ ] table **zebra stripes**: share's `:nth-child(even)` is rewritten to an `--even` modifier class during purification; row striping is carried by the platform-side precomputed class — pass the `stripe` attribute to the table and check the alternating row backgrounds
- [ ] calendar / date-picker **calendar grid rendering**: the logic layer has plain-ified Date objects (year/month/day/status fields); look closely at the selected and disabled states
- [ ] progress with `type="circle"`: real canvas 2d drawing (the arc color does not resolve CSS variables — in dark mode you must pass an explicit color; silently skipped when the base library has no canvas node)
- [ ] form aria: aria attributes on the roots of checkbox/radio/switch/slider/rate (verify screen-reader behavior on a real device); the screen-reader fallback when an empty label resolves to an empty aria-label
- [ ] config-provider demo's dark-mode runtime switching (the `.dark` branch + the compound `page.dark` selector's parsing support in ACSS — R3)
- [ ] checkbox / radio / switch / dialog: check marks and thumbs are drawn by `::after` pseudo-elements from share styles — render all four states (default/checked/disabled/indeterminate) one by one and check whether the pseudo-elements take effect

## Market-research backfill (the 8 components of M-a5 — new verification surface)

- [ ] collapse: accordion/multi-open, controlled onChange write-back, expand animation (grid-template-rows 0fr/1fr)
- [ ] descriptions: border mode, span column spanning, fixed-column layout
- [ ] spinner: three sizes, custom colors (the border-ring degraded look — judge the impression on the platform)
- [ ] affix: **CSS sticky behavior at page level and inside scroll-view** (R3 pending); offset-bottom precise mode with scroll-top write-back
- [ ] backtop: page-level my.pageScrollTo back-to-top; visibility-height threshold show/hide
- [ ] anchor: `my.createSelectorQuery()` page-scope batch measurement (R3 pending); my.pageScrollTo selector jump; highlight linkage
- [ ] menu: vertical accordion expansion, horizontal/collapsed floating submenus (approximate positioning via CSS preset placements)
- [ ] upload: my.chooseImage picking into the list, max-count-full exceed, accept/size rejection, my.previewImage preview, delete write-back

## Fill-back conventions

- Record "✅ pass / ⚠️ abnormal (screenshot + console log)" for each item
- Register abnormal items in the R1–R4 risk table of `docs/alipay/alipay组件库计划.md` and sync AGENTS.md §5
- Once a platform difference is confirmed, change the corresponding header comment's "pending IDE verification" marker to the verified conclusion and date
