# Result 結果

状態アイコン + タイトル + サブタイトル + 追加操作領域からなる結果ページです（Ant Design Mini / Vant / TDesign にも同様のものがあります）。

> 端末側適応：結果アイコンは iconfont の字形で実現し（MP テンプレートは svg をサポートしない）、状態のデフォルトアイコンは share の getResultIconName が出力します。title / sub-title は宣言型の文案 props で、デフォルトスロットが追加操作領域を担います。

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作成功</div>
    <div class="lh-result__subtitle">下書き箱に保存しました</div>
    <div class="lh-result__extra">追加操作領域</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作失敗</div>
    <div class="lh-result__subtitle">ネットワーク異常です。少し経ってから再試行してください</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-result status="success" title="操作成功" sub-title="保存済み">
  <view>デフォルトスロットが追加操作領域を担います</view>
</lh-result>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| status | 結果ステータス（info / success / warning / error） | string | `info` |
| icon | カスタムアイコン名（iconfont 字形；空文字 = ステータスのデフォルトアイコン） | string | — |
| icon-size | アイコンのフォントサイズ（px） | number | `64` |
| title | タイトル | string | `''` |
| sub-title | サブタイトル | string | `''` |
