# インストール

## 前提条件

- Alipay 開発者ツール（Stable 版を推奨）
- ミニプログラム Base Library ≥ 3.5.0

## npm でインストール

ミニプログラムプロジェクトのルート（`project.config.json` があるディレクトリ）でインストールします：

```bash
npm i @lh-ui/alipay @lh-ui/share
```

その後、Alipay 開発者ツールのメニュー：**ツール → npm のビルド** で `mini_npm/` を生成します。

## テーマとアイコンの読み込み

`app.acss` でトークンと iconfont を読み込みます。**プラットフォームの仕様に注意**：ACSS の `@import` は npm パッケージ名を解決しません（パッケージ名 → `mini_npm` のマッピングは `usingComponents` の js/json にのみ適用）。acss は相対パスで書く必要があります。`app.acss` と `mini_npm` はどちらも miniappRoot にあるため、`./mini_npm/...` と統一して記述します：

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> コンポーネントが依存する `@lh-ui/share` のランタイムは、同じ npm ビルドの処理で cjs 形式として解決されるため、手動で読み込む必要はありません。

## コンポーネントのオンデマンド読み込み

ページまたはコンポーネントの `.json` で `usingComponents` を宣言します（本来的にオンデマンドで、未使用ページのバンドル容量は増えません）：

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## グローバル設定（任意）

`app.ts` でグローバルなサイズ / テーマ / 言語を設定します（各プラットフォームの ConfigProvider と揃っています）：

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
