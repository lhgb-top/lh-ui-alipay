# Platform Capabilities and Verification

The capability boundaries of the native Alipay Mini Program runtime, the component library's adaptation strategy, and the real-verification process — because "unit tests passing ≠ usable in the Mini Program".

## Platform capability matrix (per-P0-component conclusions)

| Component | Native implementation | Degradation / notes |
| --- | --- | --- |
| button | built-in `<button>` tag + custom styles | keeps the open-type Alipay open capabilities (getAuthorize, etc.); the callback is uniformly forwarded as `opentypeevent` via `onGetAuthorize` / `onError` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 font | no `<svg>` support; the iconfont pipeline shares its source with uniapp |
| input | built-in `<input>` / `<textarea>` tags | v-model corresponds to `onInput` + controlled `value`; platform attributes are forwarded |
| tag | pure-styles `<view>` | no platform difference |
| checkbox / radio | self-drawn views (controllable styles, visually consistent with vue3) | group semantics are simulated with the component's internal `triggerEvent` |
| switch | self-drawn view | the built-in `<switch>` style is hard to unify; not used |
| dialog | page-level mask + custom animation; `catchTouchMove` blocks scroll penetration | ESC closing does not work (no keyboard) |
| config-provider | JS module singleton + event emitter | no provide/inject |
| message / loading | mount-point components + module-level store push | place one host per page; a development-time warning fires when not mounted |

The platform adaptation conclusions for later component batches will be filled back into this table (overlay positioning, picker, scroll-view reuse, etc.).

## ACSS whitelist

The Mini Program silently drops unsupported styles (no errors; the rule just stops working). The component library defends with two layers:

1. **Build-time purification**: `build:styles` mechanically transforms the share style source into legal ACSS (see the style list in [Platform differences](/guide/differences)).
2. **Output gate**: `verify:acss` scans every generated product (theme / iconfont / components / service hosts) and fails the build on wildcards, attribute selectors, `:not()`, `:nth-*`, bare tags, `:hover`, or `@media prefers-*`; it is a hard `prepublishOnly` gate.

## Real verification (irreplaceable)

Unit tests / typecheck / gates only cover the JS logic layer and the legality of the outputs — **visuals and interactions require the real-device loop**:

1. Open the `miniapp/` directory in Alipay DevTools
2. Menu "Build npm" (this repo's demo mirror ships a preconfigured `mini_npm/`; building overwrites it to a consistent form)
3. Compile and preview the home page, then walk each component's demo page
4. Focus areas: light/dark theme switching (the config-provider wraps the `.dark` cascade), overlay masks (dialog scroll penetration), and the imperative services (message / loading mount points)

## Minimum base library and project configuration

- The component library only uses basic component APIs (`Component` / CSS variables) and has no higher-order base library dependency; the demo project is compiled by opening the `miniapp/` directory directly in Alipay DevTools.
- Consumer projects must support **npm build** and **CSS variables** (all base library 2.x versions satisfy this).
