# FAQ

## How do I import on demand?

The explicit `usingComponents` declaration in the page json is on-demand by nature — components that are not declared never enter the bundle:

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## Style overrides and theme customization

- The component json sets `addGlobalClass: true` and `styleIsolation: 'shared'`: the page acss can directly override the component's internal class names (BEM classes such as `lh-button--primary`).
- Colors / radii / font sizes all go through `var(--lh-*, fallback)` tokens: change the tokens to re-skin — do not override the concrete properties.
- Dark mode: `page.dark` takes effect automatically; for local dark mode, wrap with the [ConfigProvider](/components/config-provider)'s `mode="dark"` (the `.dark` class cascades along the DOM).

## px and rpx

The component library always outputs px directly (same policy as the uniapp edition). When you need scaling with the screen, convert on your side, or take responsibility for an overall `transform: scale` on the page root node.

## Components did not change after setLhConfig?

The global configuration is a fallback read when components **compute their classes**; mounted instances do not recompute automatically. The recommended pattern is to configure once at `app.ts` startup; if you must switch at runtime, trigger one attribute update on the component (or rebuild the node). See [Platform differences · Behavioral differences](/guide/differences).

## What is the vendor/ directory?

When not in the family layout (no sibling `../lh-ui/share` found), `scripts/local-share-sync.mjs` syncs the npm package `@lh-ui/share`'s output into the gitignored `vendor/` for the build to read. Like `dist/`, it is a local artifact — do not commit it and do not edit it by hand.

## Can the build output be edited by hand?

No. `lh-<name>.acss`, `src/theme/index.acss`, `src/icon/icon-map.ts`, and `docs/.vitepress/theme/lh-styles.css` are all script-generated: after changing the style source in the share repo, re-run `pnpm build:styles`; to change the docs site simulator styles, re-run `pnpm build:docs-styles`.

## How to choose between platforms?

For cross-platform (H5 + Mini Program in one codebase) choose the uniapp edition; for pure native Alipay Mini Program projects with zero framework overhead, choose this repo. The two share the share contract and style source, the APIs are identical, and the migration cost lies at the runtime boundary (see [Platform differences](/guide/differences)).
