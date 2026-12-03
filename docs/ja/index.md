---
layout: home

hero:
  name: lh-ui-alipay
  text: Alipay ミニプログラムネイティブコンポーネントライブラリ
  tagline: Component コンストラクタ + AXML/ACSS/SJS。サードパーティフレームワーク依存ゼロ。API は vue3 / react / uniapp 版と統一
  actions:
    - theme: brand
      text: クイックスタート
      link: /guide/quickstart
    - theme: alt
      text: インストール
      link: /guide/installation

features:
  - title: ピュアネイティブ・フレームワークゼロ
    details: ミニプログラムのネイティブな Component コンストラクタとテンプレート構文に基づき、uni-app / Vue / Taro などのサードパーティランタイムフレームワークを一切導入しません。
  - title: ファミリー共有層
    details: 唯一のランタイム依存は @lh-ui/share。core 純関数と BEM スタイルの唯一ソースで、トークンとデザイン言語を再利用し、API は各エディション間で統一されています。
  - title: ソース配布
    details: npm ソースとして配布し、開発者ツールの「npm のビルド」ですぐ利用可能。TS ソースは js にコンパイルして公開され、ミニプログラムのランタイムが直接消費します。
  - title: ACSS ゲート
    details: ビルド時の SCSS 浄化パイプラインと verify:acss ホワイトリストゲート（uniapp と同源、3 エディションで同期）により、禁止形式の漏れをゼロにします。
---
