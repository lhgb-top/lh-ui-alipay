# よくある質問

## オンデマンドで読み込むには？

ページ json の `usingComponents` の明示宣言がそのままオンデマンドになります——
宣言していないコンポーネントはバンドルに含まれません:

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## スタイルの上書きとテーマカスタマイズ

- コンポーネントの json は `addGlobalClass: true` + `styleIsolation: 'shared'` が
  固定です：ページの acss からコンポーネント内部のクラス名（`lh-button--primary` などの
  BEM クラス）を直接上書きできます。
- 色 / 角丸 / フォントサイズはすべて `var(--lh-*, fallback)` トークン経由です。
  トークンを変えればスキンが切り替わります。具体的なプロパティを上書きしないでください。
- ダークモード: `page.dark` が自動的に適用されます。局所的なダークモードは
  [ConfigProvider](/components/config-provider) の `mode="dark"` でラップします
  （`.dark` クラスが DOM に沿ってカスケードします）。

## px と rpx

コンポーネントライブラリは常に px をそのまま出力します（uniapp 版と同じ方針）。
画面に合わせて拡大縮小したい場合は利用側で変換するか、ページのルートノードに対する
`transform: scale` のアプローチを利用側の責任で採用してください。

## setLhConfig 後にコンポーネントが変わらない？

グローバル設定はコンポーネントが **class を計算する際**のフォールバック読み取りであり、
マウント済みインスタンスは自動で再計算されません。`app.ts` の起動時に一度設定することを
推奨します。実行時に切り替える必要がある場合は、コンポーネントの属性更新を一度
トリガーする（またはノードを再構築する）ようにしてください。
詳しくは [プラットフォームの違い · 挙動の差異](/guide/differences) を参照。

## vendor/ ディレクトリとは？

`scripts/local-share-sync.mjs` は、ファミリーレイアウトではない（同级に
`../lh-ui/share` が見つからない）場合、npm パッケージ `@lh-ui/share` の成果物を
gitignore 済みの `vendor/` に同期してビルドが読み取れるようにします。`dist/` と同じく
ローカル成果物です。コミットしないでください。手動で編集しないでください。

## ビルド成果物を手動で編集してもいいですか？

いけません。`lh-<name>.acss`、`src/theme/index.acss`、`src/icon/icon-map.ts`、
`docs/.vitepress/theme/lh-styles.css` はすべてスクリプト生成です。share リポジトリの
スタイルソースを変更したら `pnpm build:styles` を再実行してください。
ドキュメントサイトのシミュレータースタイルを変更する場合は `pnpm build:docs-styles` を
再実行してください。

## プラットフォーム間でどう選ぶ？

クロスプラットフォーム（H5 + ミニプログラムを一つのコードで）なら uniapp 版を、
純粋な Alipay ミニプログラムのネイティブプロジェクトでフレームワークオーバーヘッドを
ゼロにするならこのリポジトリを選んでください。两者は share の契約とスタイルソースを
共有し、API は同一です。移行コストはランタイムの境界にあります
（[プラットフォームの違い](/guide/differences) を参照）。
