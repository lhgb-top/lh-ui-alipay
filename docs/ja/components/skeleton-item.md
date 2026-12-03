# SkeletonItem スケルトン項目

単一ビューのスケルトンプレースホルダー（text / rect / circle バリアント）です。必要に応じてスケルトンシーンを組み立てて単独で利用できます。セットになったスケルトン（行 + アバター）には lh-skeleton を使います。

> 端末側の適用：スタイルは share styles/skeleton を再利用します（acss は build-styles が skeleton のエイリアスとして生成し、lh-skeleton と同源です）。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| variant | プレースホルダーの形状（text / rect / circle） | string | `text` |
| animated | アニメーション（shimmer）を有効にするか | boolean | `true` |
