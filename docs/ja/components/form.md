# Form フォーム

データ収集、検証、送信の機能を持つフォームコンテナ（lh-form）+ フォーム項目（lh-form-item）です。
ミニプログラムには provide/inject がないため、form の model / rules / ラベル設定は
relations 経由で各 form-item に能動的に配信され、item 自身の同名 props が優先されます。

> 検証：`validate()`（selectComponent 経由で呼び出し）が各項目を await した後、
> 「フィールド → エラーテキスト」オブジェクトを集約して `validate` イベントを発火します。
> 空のオブジェクトが返されればすべての検証を通過です（plus の reject セマンティクスは採用しません）。
> リセット：`resetFields()` は外層の model を直接変更しません（制御されたデータは
> 使用側に帰属します）——各項目の子ノードの resetField を順にトリガーし、
> form-item が `reset` イベントで initialValue を送るため、使用側はこれに基づいて model を書き戻します。

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>ユーザー名</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="ユーザー名を入力してください" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>年齢</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="年齢を入力してください" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">規約</div>
      <div class="lh-form-item__content">フォームコントロールはデフォルトスロットに配置します</div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="ユーザー名" prop="name">
    <lh-input value="{{model.name}}" placeholder="ユーザー名を入力してください" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="年齢" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">検証</lh-button>
    <lh-button onClick="onReset">リセット</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: 'ユーザー名を入力してください' },
        { min: 2, max: 8, message: '長さは 2 から 8 文字にしてください' },
      ],
      age: [{ required: true, message: '年齢を入力してください' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // errors が空のオブジェクトならすべて通過
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model は制御されたデータ、外層が書き戻す
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model | データモデル（フィールドの値は prop パスで読み取り） | object | `{}` |
| rules | 検証ルール：{ フィールド名: LhFormRule[] } | object | — |
| inline | インラインレイアウトにするか | boolean | `false` |
| label-position | ラベルの位置（left / right / top / bottom） | string | `right` |
| label-width | ラベルの幅（数値は px） | string / number | — |
| show-message | 検証エラーのテキストを表示するか | boolean | `true` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | lh-form-item のリスト |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onValidate | 検証の完了 | `{ errors }`（フィールド → エラーテキスト、空のオブジェクトならすべて通過） |
| onReset | リセットの完了 | — |

## インスタンスメソッド（selectComponent 経由で取得）

| メソッド | 説明 | 戻り値 |
| --- | --- | --- |
| validate() | すべてのフィールドを検証（非同期、ショートサーキットしない） | `Promise<Record<string, string>>` |
| validateField(prop) | 単一のフィールドを検証 | `Promise<Record<string, string>>` |
| resetFields() | すべてのフィールドをリセット（各項目の子ノードの resetField を順にトリガー） | — |

## Form.Item フォーム項目

`lh-form-item` はフォーム項目のコンテナです：ラベル（必須の赤い星）+ コンテンツ
（デフォルトスロットがコントロールを担う）+ エラーテキストで構成されます。
親 form がない場合はフォールバック設定を使用し、item 自身の rules / labelWidth /
labelPosition props が form 級の配信より優先されます。

```xml
<lh-form-item label="ユーザー名" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| prop | フィールド名（a.b パスをサポート、model パスから値を取得） | string | — |
| label | ラベルのテキスト | string | — |
| rules | フィールド級のルール（未指定時は form 級 rules[prop] にフォールバック） | array | `[]` |
| required | 必須にするか（赤い星を追加、同時に検証の合成にも関与） | boolean | `false` |
| label-width | ラベルの幅（未指定時は form 級にフォールバック） | string / number | — |
| label-position | ラベルの位置（未指定時は form 級にフォールバック） | string | — |
| show-message | 検証エラーのテキストを表示するか（form 級も同時に有効） | boolean | `true` |
| value | 独立した値の取得（指定時は form model の prop パスからの値取得より優先） | any | — |

### Slots

| スロット | 説明 |
| --- | --- |
| default | フォームコントロール |

### Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onValidate | フィールド検証の完了 | `{ prop, error, valid }` |
| onReset | フィールドのリセット | `{ prop, initialValue }` |

### LhFormRule ルールの構造

| フィールド | 説明 |
| --- | --- |
| required | 必須にするか |
| message | エラーテキスト |
| trigger | トリガーのタイミングのマーク（blur / change……、core は解釈せず、UI 層がイベントでフィルタリング） |
| type | 内蔵の型検証（string / number / boolean / array / email / url；空の値はスキップ） |
| pattern | 正規表現による検証（文字列の値にのみ有効） |
| min / max | 数値の下限 / 上限；文字列 / 配列の場合は長さ |
| len | 厳密な長さ（string / array） |
| validator | カスタムバリデーター：エラーテキストを返し、非同期（Promise）をサポート |
