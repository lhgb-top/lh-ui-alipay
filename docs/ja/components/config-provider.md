# ConfigProvider 設定

ミニプログラムには provide/inject がないため、グローバル設定は **JS モジュールのシングルトン + イベント送出** で行います
（share の LhLocale の純粋なイベントエミッター形態と同源です）。

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" のラップ：.dark クラスがカスケードに沿ってダークトークンに切り替えます</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">メインボタン</button>
    <button class="lh-button lh-button--default lh-button--medium">デフォルトボタン</button>
  </div>
  <div class="lh-tag lh-tag--primary">ダークモード時のタグ</div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください（右上のテーマスイッチで明色と比較できます）</p>

## JS による設定（推奨）

`app.ts`：

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // グローバルサイズのフォールバック
      zIndex: 2000,        // ポップアップレイヤーの重ね順の基準
      locale: 'zh-CN',     // 言語
      theme: 'cerblue',    // テーマのプリセット名
    })
  },
})
```

任意の場所で読み取るか、変化をサブスクライブします：

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('設定が変化しました', next)
})
```

## ビューのラップ（ダークモード）

ダークトークンは `.dark` クラスのカスケードで有効になります。ラッパーコンポーネントを 1 層挟むだけでサブツリー全体の明暗を切り替えられます：

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| メソッド / プロパティ | 説明 |
| --- | --- |
| `setLhConfig(patch)` | 設定をマージ更新しリスナーに通知します |
| `getLhConfig()` | 現在の設定を読み取ります（読み取り専用のビュー） |
| `onLhConfigChange(fn)` | 変化をサブスクライブし、サブスクライブ解除関数を返します |

## ConfigProvider Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| mode | テーマモード（light / dark） | string | `light` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラップされるサブツリー |
