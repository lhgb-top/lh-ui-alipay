# Differences from vue3 / uniapp

lh-ui-alipay shares the same contract source of truth (share's `core/<name>/types.ts`) and the same SCSS style source with the vue3 edition (lh-ui-plus) and the uniapp edition. **API naming, BEM class names, and tokens are fully aligned**; the differences all stem from the boundary between the native Mini Program runtime and the Vue runtime. Use this page as a checklist when migrating components.

## Component model

| Dimension | vue3 / uniapp | alipay |
| --- | --- | --- |
| Rendering carrier | Vue components / uni SFC | Native `Component` constructor + AXML/ACSS/SJS |
| Component registration | Global / local import | Explicit `usingComponents` declaration in the page json (on-demand by nature) |
| Template syntax | Vue templates | AXML (`a:if` / `a:for`) |
| Complex class computation | computed | Precompute in observers and put into data, or inline SJS |

## Data and events

- **No v-model**: form components are always explicitly controlled — pass the `value` attribute and write back via the `onChange` event; the state is held by the consumer (see each component example's companion `Page({ data })` code).
- **Event naming aligned with vue3**: event names `click` / `change` / `close`, etc. (dispatched internally with `triggerEvent`; `detail` carries the callback payload); the AXML binding form is `on` + capitalized first letter (`onClick` / `onChange` / `onClose`).
- **No provide/inject**: global configuration (size / zIndex / locale / theme) goes through the [ConfigProvider](/components/config-provider) JS module singleton (`setLhConfig` / `getLhConfig`), set once at startup in `app.ts`.

## Styles

- **ACSS is a CSS subset**: the share style source is purified at build time — `:root` → `page`, dark `[data-theme='dark']` → `page.dark`, H5-only rules (`:hover` / `:focus` / `::placeholder` / `@media prefers-*`) are dropped, logical properties (margin-inline-start, etc.) are replaced with equivalent physical properties, and `:not()` and wildcards are mapped or stripped. Purification is hard-enforced by the CI gate `verify:acss`.
- **px straight through**: consistent with uniapp's D-1 decision, rpx is not used (convert yourself if you need rpx).
- **Colors are always `var(--lh-*, fallback)`**: theme tokens are injected by `src/theme/index.acss` (`@import` it from your app.acss); dark mode cascades along `page.dark` or the ConfigProvider-wrapped `.dark` class.
- **Icons are an iconfont font** (base64 embedded), not svg — the Mini Program does not support `<svg>`.

## Behavioral differences

- **Global configuration timing**: components read the global size fallback when computing classes; mounted instances only recompute when their own attributes change. The common pattern of calling `setLhConfig` once at `app.ts` startup is unaffected; if you change the global config at runtime and want existing instances to update immediately, trigger an attribute update or rebuild the node.
- **Overlay components** (Dialog, etc.) block scroll penetration with `catchTouchMove`; there are no `position: fixed` parent-chain issues, but desktop interactions like closing with ESC do not apply.
- **Alipay open capabilities**: Button forwards `open-type` (getAuthorize / share, etc.), and the callback is uniformly forwarded as an `opentypeevent` event via `onGetAuthorize` / `onError` (the detail shape follows the platform) — this attribute does not exist in the vue3 edition.

## Platform differences from the wxapp edition (this repo was translated from wxapp; registered here)

This repo's component props / events / class names are identical to wxapp's; the differences lie only in the Alipay runtime:

| Dimension | wxapp (WeChat) | alipay (Alipay) |
| --- | --- | --- |
| Template directives | `wx:if` / `wx:for` | `a:if` / `a:for` |
| Event binding | `bindtap` / `onClick` | `onTap` / `onClick` (`catchtap` → `catchTap`) |
| Host virtualization | layout-family json declares `virtualHost: true` | Alipay has no such mechanism; hosts are real nodes; flex is unaffected, and CSS Grid rows take the host node as the child item (per IDE observation) |
| Image preview | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: index })` — lh-image already converts |
| Button open capabilities | WeChat capabilities like `open-type="getUserInfo"` | Alipay `open-type="getAuthorize"` + the `onGetAuthorize` authorization flow |
| Global API | `wx.*` | `my.*` |

> Among the entries above, the Grid positioning and `mini_npm` build-chain items are **pending real-device verification in the Alipay DevTools** (plans R1 / R3); the verified conclusions will be filled back into this page and `AGENTS.md` §5.
