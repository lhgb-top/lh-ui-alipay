# プラットフォーム能力と検証

Alipay ミニプログラムのネイティブランタイムにおける能力の境界、コンポーネントライブラリの
適合戦略、そして「単体テスト合格 ≠ ミニプログラムで利用可能」を補う実機検証のフローです。

## プラットフォーム能力マトリクス（P0 コンポーネントの個別結論）

| コンポーネント | ネイティブ実装方法 | デグレ / 注意 |
| --- | --- | --- |
| button | 内蔵 `<button>` タグ + カスタムスタイル | open-type の Alipay オープン機能（getAuthorize など）を維持。コールバックは `onGetAuthorize` / `onError` 経由で一律 `opentypeevent` として転送 |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 フォント | `<svg>` 非対応。iconfont パイプラインは uniapp と同源 |
| input | 内蔵 `<input>` / `<textarea>` タグ | v-model は `onInput` + 制御された `value` に対応。プラットフォーム属性をそのまま転送 |
| tag | スタイルのみの `<view>` | プラットフォーム差異なし |
| checkbox / radio | 自前描画の view（スタイル制御可能、vue3 と視覚的に一致） | group のセマンティクスはコンポーネント内 `triggerEvent` でエミュレート |
| switch | 自前描画の view | 内蔵 `<switch>` はスタイルを統一しづらいため不使用 |
| dialog | ページレベルのマスク + カスタムアニメーション。`catchTouchMove` でスクロール貫通をブロック | ESC 閉じるは機能しない（キーボードなし） |
| config-provider | JS モジュールのシングルトン + イベント送出 | provide/inject なし |
| message / loading | マウントポイントコンポーネント + モジュールレベルの store プッシュ | ページごとに host を一つ配置。未配置時は開発時警告 |

以降のバッチのコンポーネントに関するプラットフォーム適合結論は、随時この表に
反映されます（オーバーレイの配置、picker、scroll-view の再利用など）。

## ACSS ホワイトリスト

ミニプログラムは対応していないスタイルを黙って破棄します（エラーにならず、ただ効かなくなる）。
コンポーネントライブラリは二重の防線を持ちます:

1. **ビルド時の浄化**：`build:styles` が share のスタイルソースを機械的に正当な ACSS へ
   変換します（[プラットフォームの違い](/guide/differences) のスタイル一覧を参照）。
2. **産物ゲート**：`verify:acss` がすべての生成産物（theme / iconfont / コンポーネント /
   サービス host）をスキャンし、ワイルドカード、属性セレクタ、`:not()`、`:nth-*`、
   裸タグ、`:hover`、`@media prefers-*` にヒットするとビルドを失敗させます。
   `prepublishOnly` のハードゲートです。

## 実機検証（代替不可）

単体テスト / typecheck / ゲートの合格は JS ロジック層と産物の合法性しかカバーしません。
**視覚とインタラクションは実機ルートが必須**です:

1. Alipay 開発者ツールで `miniapp/` ディレクトリを開く
2. ツールメニュー「npm のビルド」（本リポジトリの demo ミラーは `mini_npm/` を
   事前配置済みで、ビルド後に一貫した形態で上書きされます）
3. コンパイルしてホームページをプレビューし、各コンポーネントの demo ページを確認
4. 重点：ライト/ダークテーマの切り替え（config-provider が `.dark` カスケードをラップ）、
   オーバーレイマスク（dialog のスクロール貫通）、命令型サービス
   （message / loading のマウントポイント）

## 最低 Base Library とプロジェクト設定

- コンポーネントライブラリは基本コンポーネント API（`Component` / CSS 変数）しか使用せず、
  上位の Base Library 依存はありません。demo プロジェクトは Alipay 開発者ツールで
  `miniapp/` ディレクトリを直接開いてコンパイルします。
- 利用側プロジェクトは **npm ビルド**と **CSS 変数**をサポートする必要があります
  （Base Library 2.x はすべて満たします）。
