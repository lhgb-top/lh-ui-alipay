# vue3 / uniapp との差異

lh-ui-alipay は vue3 版（lh-ui-plus）および uniapp 版と、同じ契約の真源（share の
`core/<name>/types.ts`）と同じ SCSS スタイルソースを共有します。**API の命名、
BEM クラス名、トークンは完全に統一**されています。差異はすべて、ミニプログラムの
ネイティブランタイムと Vue ランタイムの境界に起因します。コンポーネントを移行する
際は本ページをチェックリストとして照らし合わせてください。

## コンポーネントモデル

| 項目 | vue3 / uniapp | alipay |
| --- | --- | --- |
| 描画の载体 | Vue コンポーネント / uni SFC | ネイティブ `Component` コンストラクタ + AXML/ACSS/SJS |
| コンポーネント登録 | グローバル / ローカル import | ページ json での `usingComponents` 明示宣言（本来的にオンデマンド） |
| テンプレート構文 | Vue テンプレート | AXML（`a:if` / `a:for`） |
| 複雑な class 計算 | computed | observers で算出して data に格納、または SJS をインライン記述 |

## データとイベント

- **v-model はありません**：フォームコンポーネントは常に明示的な制御です——`value`
  属性を渡し `onChange` イベントで書き戻します。状態は利用側が保持します
  （各コンポーネントの例にある `Page({ data })` の付随コードを参照）。
- **イベント名は vue3 と統一**：イベント名 `click` / `change` / `close` など
  （コンポーネント内部は `triggerEvent` で発火し、`detail` がコールバック引数を運ぶ）。
  AXML のバインド記法は `on` + 先頭大文字（`onClick` / `onChange` / `onClose`）。
- **provide/inject はありません**：グローバル設定（size / zIndex / locale / theme）は
  [ConfigProvider](/components/config-provider) の JS モジュールシングルトン
  （`setLhConfig` / `getLhConfig`）経由で、`app.ts` の起動時に一度だけ設定します。

## スタイル

- **ACSS は CSS のサブセット**：share のスタイルソースはビルド時に浄化されます——
  `:root` → `page`、暗色 `[data-theme='dark']` → `page.dark`、H5 専用ルール
  （`:hover` / `:focus` / `::placeholder` / `@media prefers-*`）は削除、
  論理プロパティ（margin-inline-start など）は等価の物理プロパティに置換、
  `:not()` とワイルドカードはマッピングまたは削除されます。浄化は CI ゲート
  `verify:acss` で強制されます。
- **px をそのまま出力**：uniapp の D-1 決定と同様、rpx は使用しません
  （rpx が必要な場合は各自で換算してください）。
- **色は常に `var(--lh-*, fallback)`**：テーマトークンは `src/theme/index.acss`
  （利用側の app.acss から `@import`）によって注入され、暗色は `page.dark` または
  ConfigProvider でラップされた `.dark` クラスからカスケードします。
- **アイコンは iconfont フォント**（base64 埋め込み）であり svg ではありません——
  ミニプログラムは `<svg>` をサポートしていません。

## 挙動の差異

- **グローバル設定の反映タイミング**：コンポーネントは class の計算時にグローバルの
  size フォールバックを読み取ります。マウント済みのインスタンスは自身の属性が
  変化したときにのみ再計算します。`app.ts` の起動時に一度 `setLhConfig` を呼ぶ
  用法には影響しません。実行中にグローバル設定を動的に変更し、既存インスタンスに
  即座に反映させたい場合は、属性の更新を一度トリガーするかノードを再構築してください。
- **オーバーレイ系コンポーネント**（Dialog など）のスクロール貫通は `catchTouchMove`
  でブロックします。`position: fixed` の親要素に連鎖する問題はありませんが、
  ESC キーで閉じるなどのデスクトップ操作は機能しません。
- **Alipay オープン機能**：Button は `open-type`（getAuthorize / share など）を
  そのまま渡し、コールバックは `onGetAuthorize` / `onError` 経由で一律に
  `opentypeevent` イベントとして転送されます（detail の形はプラットフォームに依存）——
  vue3 版にこの属性は存在しません。

## wxapp 版とのプラットフォーム差異（本リポジトリは wxapp から翻訳、ここに登録）

本リポジトリのコンポーネント props / イベント / クラス名は wxapp と完全に一致します。
差異は Alipay ランタイムにのみあります:

| 項目 | wxapp（WeChat） | alipay（Alipay） |
| --- | --- | --- |
| テンプレートディレクティブ | `wx:if` / `wx:for` | `a:if` / `a:for` |
| イベントバインド | `bindtap` / `onClick` | `onTap` / `onClick`（`catchtap`→`catchTap`） |
| ホストの仮想化 | layout 系の json が `virtualHost: true` を宣言 | Alipay にこの仕組みはなく、ホストは実ノード。flex は影響を受けず、CSS Grid の行はホストノードを子項目とする（IDE 実測による） |
| 画像プレビュー | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: index })`、lh-image が既に変換 |
| Button のオープン機能 | `open-type="getUserInfo"` などの WeChat 機能 | Alipay の `open-type="getAuthorize"` + `onGetAuthorize` 認可フロー |
| グローバル API | `wx.*` | `my.*` |

> 上記のうち、Grid の配置と `mini_npm` ビルドチェーンの項目は **Alipay 開発者ツールでの
> 実機検証待ち**（計画 R1 / R3）です。検証結論は本ページと `AGENTS.md` §5 に反映されます。
