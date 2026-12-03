# TabPane タブペイン

常駐レンダリングのタブペイン（hidden による表示切り替え、内部状態を保持）です。lh-tabs のデータ駆動コンテナと組み合わせるか、単独で使用します。

> 端末側の適用：wxapp では name / label / disabled が parent relations 経由でコンテナに登録され、アクティブ状態はコンテナから伝達されます。支付宝端末ではコンテナが items データ駆動の単一コンポーネント（relations 登録のインターフェースがなく）、本コンポーネントは**独立した宣言型コンポーネント**に変更されました：active は使用側が直接指定します（コンテナの activeName に基づいて判断）。

<div class="sim-frame">
  <div class="lh-tab-pane">「ペイン A」の内容（active の時に表示）</div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tab-pane name="a" label="ペイン A" active="{{activeName === 'a'}}">ペイン A の内容</lh-tab-pane>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| name | タブ名（一意の識別子。コンテナの modelValue と照合） | string | `''` |
| label | タブヘッダーのテキスト | string | `''` |
| disabled | 無効化（ヘッダー項目はクリック不可。コンテナが担う） | boolean | `false` |
| active | アクティブ状態（ペインの可視性） | boolean | `false` |
