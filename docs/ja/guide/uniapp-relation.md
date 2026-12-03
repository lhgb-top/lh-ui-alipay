# lh-ui-uniapp との関係

`@lh-ui/alipay` と `@lh-ui/uniapp` はどちらも lh-ui ファミリーの web 系統に属し、
どちらも Alipay ミニプログラムを対象としますが、**並行関係であり代替関係ではありません**：

| 項目 | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| 技術スタック | uni-app（Vue 3 構文、H5 + Alipay ミニプログラムへコンパイル） | Alipay ミニプログラムネイティブ（Component + AXML/ACSS/SJS） |
| 適したプロジェクト | H5 とミニプログラムでコードを共有 | 純粋な Alipay ミニプログラムネイティブプロジェクト |
| 実行時依存 | vue3 ランタイム（uni-app コンパイルチェーン） | **サードパーティフレームワークゼロ**、`@lh-ui/share` のみ |
| コンポーネント形態 | easycom SFC ソース（`.vue`） | ネイティブコンポーネントディレクトリ（`.ts` + `.axml` + `.acss` + `.json`） |
| 配布 | npm ソース（easycom パス） | npm ソース（`usingComponents` 宣言） |
| 実機検証 | uni-app コンパイル + 開発者ツール | Alipay 開発者ツールで demo プロジェクトを直接開く |

## 選び方

- H5 と複数のミニプログラムでコードを共有する必要がある → **uniapp**
- 純粋な Alipay ミニプログラムプロジェクトで、フレームワークのオーバーヘッドをゼロにし
  ネイティブエコシステムに直接つなげたい → **alipay**

## 共有資産

両エディションは `@lh-ui/share` の core 純関数、locales テキスト、唯一の SCSS スタイル
ソースを共有します。スタイル浄化パイプライン（`build-styles`）、`verify-acss` ホワイト
リストゲート、iconfont パイプラインは**同源で三つのミニプログラム版が同期**
（uniapp / wxapp / alipay）。一か所変更した場合は三リポジトリへ同期してください。
