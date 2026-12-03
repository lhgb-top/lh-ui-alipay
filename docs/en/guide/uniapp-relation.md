# Relationship with lh-ui-uniapp

`@lh-ui/alipay` and `@lh-ui/uniapp` both belong to the lh-ui family's web bloodline and both serve the Alipay Mini Program, but they are positioned as **parallel, not mutually exclusive**:

| Dimension | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| Tech stack | uni-app (Vue 3 syntax, compiles to H5 + Alipay Mini Program) | Native Alipay Mini Program (Component + AXML/ACSS/SJS) |
| Suitable projects | One codebase across platforms (H5 + Mini Program) | Pure native Alipay Mini Program projects |
| Runtime dependencies | vue3 runtime (uni-app compile chain) | **Zero third-party frameworks**, only `@lh-ui/share` |
| Component form | easycom SFC source (`.vue`) | Native component directories (`.ts` + `.axml` + `.acss` + `.json`) |
| Distribution | npm source (easycom paths) | npm source (`usingComponents` declarations) |
| Real verification | uni-app compile + DevTools | Open the demo project directly in Alipay DevTools |

## How to choose

- The project needs to share code across H5 and multiple Mini Programs → **uniapp**
- A pure native Alipay Mini Program project, pursuing zero-framework overhead and a direct connection to the native ecosystem → **alipay**

## Shared assets

The two editions share `@lh-ui/share`'s core pure functions, locales copy, and the single SCSS style source; the style purification pipeline (`build-styles`), the `verify-acss` whitelist gate, and the iconfont pipeline are **same-source and kept in sync across the three Mini Program editions** (uniapp / wxapp / alipay) — a change in one must be synchronized to all three repos.
