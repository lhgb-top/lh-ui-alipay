# Installation

## Prerequisites

- Alipay DevTools (Stable build recommended)
- Mini Program base library ≥ 3.5.0

## Install via npm

Install in the Mini Program project root (the directory containing `project.config.json`):

```bash
npm i @lh-ui/alipay @lh-ui/share
```

Then, in the Alipay DevTools menu: **Tools → Build npm** to generate `mini_npm/`.

## Import the theme and icons

Import the tokens and iconfont in `app.acss`. **Note the platform mechanism**: ACSS `@import` does not resolve npm package names (the package name → `mini_npm` mapping only applies to `usingComponents` js/json), so acss must use relative paths. Since `app.acss` and `mini_npm` both sit in the miniappRoot, write them uniformly as `./mini_npm/...`:

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> The `@lh-ui/share` runtime that the components depend on is resolved as cjs during the same Build npm pass — no manual import is required.

## On-demand component import

Declare `usingComponents` in the page or component `.json` (inherently on-demand; unused pages do not pay any bundle cost):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## Global configuration (optional)

Set the global size / theme / language in `app.ts` (aligned with the ConfigProvider of each platform):

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
