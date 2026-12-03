# ランタイムデバッグチェックリスト（Alipay 開発者ツール）

このドキュメントは lh-ui-alipay の**実機検証**チェックリストです。単体テスト /
typecheck / verify:acss のゲート合格 ≠ ミニプログラム側で利用可能——以下の項目は
Alipay 開発者ツールでページごとに実測し、結論を反映してください。

## 現在の規模

- 61 コンポーネント（初回 23 + 追加 38、share core の純関数を直接消費）+ 2 つの命令型サービス
- demo ページ 57（ホームに全エントリーを含む）。docs ページ 55
- ゲート状態（2026-11-06 このセッションで実行）: `pnpm build` ✅ / `verify:acss`
  65 産物ゼロ違反 ✅ / `pnpm test` 625 テストすべて成功 ✅ / `typecheck` ✅ /
  `lint` クリーン ✅

## 準備

1. `pnpm build`（dist/components/、dist/theme/、dist/icon/ を生成）
2. Alipay 開発者ツールで `miniapp/` を開く（appid は `mini.project.json` 参照。
   mini_npm は build ミラーに同梱）
3. ホームに 57 個すべての demo エントリーが表示されるはず

## リスク登録（反映欄）

| ID | リスク | 実測結論 |
| --- | --- | --- |
| R1 | npm ビルドチェーン（mini.project.json の形式、dist が mini_npm をミラーリング） | 未反映 |
| R3 | ACSS ホワイトリストと WXSS サポート面の差異 | 未反映 |
| R4 | イベント detail フィールドの形式差異 | 未反映 |

## 基礎とレイアウト（既存 23 コンポーネントの回帰）

- [ ] button: type/size/plain/round/circle/loading/disabled の全形態レンダリング
- [ ] icon: iconfont グリフが正常（app.acss は dist/icon/iconfont.acss を既に読み込み）
- [ ] input: float label の浮き上がり、文字数カウント `3/20`、clear ボタン
- [ ] tag / checkbox / radio / switch: 修飾クラスとチェック状態（チェックマークは
      `::after` 疑似要素で描画されるため要確認）
- [ ] dialog: マスク表示、catchtouchmove によるスクロール貫通ブロック、z-index は
      グローバル設定経由
- [ ] divider / space / row+col グリッド（Grid の配置はホストノードを子項目とするため要確認）
- [ ] layout / header / aside / main / footer: flex レイアウト
- [ ] avatar / badge / card / empty / image（`my.previewImage` のインデックス変換）
- [ ] message / loading サービス: マウントポイントコンポーネントの購読、キューの切り詰め、
      duration のセマンティクス

## フィードバックとオーバーレイ（B1）

- [ ] alert: 4 つのセマンティックカラー、アイコン、closable、plain
- [ ] drawer: 4 方向、mask-closable、サイズ
- [ ] dropdown: items のレンダリング、command イベントのコールバック引数、
      外側タップで閉じる
- [ ] popover: placement プリセットの配置（純 CSS）、矢印、スロット内容
- [ ] tooltip: dark/light、placement
- [ ] popconfirm: confirm/cancel イベント、ボタンは lh-button を再利用
      （複合 usingComponents の解決）

## ナビゲーションとステップ（B2）

- [ ] tabs: タブ切り替え、スクロール
- [ ] steps: ステップの接続線（offsetTops の等高推定のため要確認）
- [ ] pagination: ページ範囲と省略記号、ページ送り
- [ ] breadcrumb: 非表示項目
- [ ] timeline: タイムラインノード
- [ ] segmented: セグメントセレクター

## フォーム拡張（B3）

- [ ] input-number: 加減、ステップ、無効化
- [ ] select: ドロップダウンパネル、選択値の書き戻し
- [ ] slider: touch ドラッグによる値取得
- [ ] rate: 星選択
- [ ] form / form-item: バリデーションとエラーテキスト

## データ表示（B4）

- [ ] progress: 線形/円形の進捗
- [ ] skeleton: スケルトン行の幅の並び
- [ ] statistic: フォーマットされた数値
- [ ] transfer: 穿梭枠の選択と移動
- [ ] tree: フラットリストのレンダリング、展開/折りたたみ
- [ ] table: ヘッダー/行のレンダリング、scroll-view スクロール
- [ ] cascader: 連鎖パネルの列

## 日付と高度な機能（B5）

- [ ] date-picker: カレンダーグリッド（Date は plain 化済み、選択状態を要確認）
- [ ] time-picker: 時刻の列
- [ ] calendar: 月表示
- [ ] virtual-list: scroll-view のスクロールレンダリングウィンドウ。
      `estimated-item-height` 動的高さモード（測定パッチ後、ウィンドウと totalHeight が
      平滑に収束）
- [ ] notification: visible 駆動、duration 自動閉じる。`stack` 積み上げキューモード
      （複数カードの translateY オフセット。測定補正のタイミングは R3 参照）

## 優先実測項目（ビルドパイプラインを変更したばかりのため最優先）

- [ ] pagination **アクティブページの背景色**: share の `.lh-pagination__page--active` と
      `:hover` バリアントはカンマ結合ルール。浄化パイプラインはフラグメントごとの
      フィルタリングに変更済み（以前は基本スタイルが巻き込まれて削除された）——
      pagination demo を開き、現在のページのハイライトがレンダリングされるか確認
- [ ] table **ゼブラストライプ**: share の `:nth-child(even)` は浄化時に `--even`
      修飾クラスへ書き換えられ、行の縞はプラットフォーム側の事前計算クラスで表現される——
      table に `stripe` 属性を渡して交互の行の背景を確認
- [ ] calendar / date-picker **カレンダーグリッドのレンダリング**: logic 層で Date
      オブジェクトを plain 化済み（year/month/day/状態フィールド）。選択状態と
      無効状態を要確認
- [ ] progress の `type="circle"`: canvas 2d による実描画（弧の色は CSS 変数を解決しない——
      ダークモードでは明示的に color を渡すこと。旧 Base Library で canvas node がない場合は
      静かにスキップ）
- [ ] フォームの aria: checkbox/radio/switch/slider/rate のルートノードの aria 属性
      （実機でスクリーンリーダーの挙動を検証）。空の label が空の aria-label に解決される
      際のスクリーンリーダーのフォールバック
- [ ] config-provider demo のダークモードのランタイム切り替え（`.dark` 分岐 +
      複合 `page.dark` セレクタの ACSS における解析サポート、R3）
- [ ] checkbox / radio / switch / dialog: チェックマークとつまみは share styles の
      `::after` 疑似要素で描画——4 つの状態（デフォルト/選択/無効/不確定）を
      順にレンダリングし、疑似要素が効くか確認

## 市場調査による追加（M-a5 の 8 コンポーネント、新たな実測面）

- [ ] collapse: アコーディオン/複数同時展開、制御された onChange の書き戻し、
      展開アニメーション（grid-template-rows 0fr/1fr）
- [ ] descriptions: border モード、span の列またぎり、column 固定値レイアウト
- [ ] spinner: 3 サイズ、カスタムカラー（border リングの劣化見た目——
      プラットフォーム上の印象を判断）
- [ ] affix: **CSS sticky のページレベルと scroll-view 内での挙動**（R3 は未反映）。
      offset-bottom の精密モードと scroll-top の書き戻し
- [ ] backtop: ページレベルの my.pageScrollTo で先頭へ戻る。visibility-height の
      しきい値による表示/非表示
- [ ] anchor: `my.createSelectorQuery()` のページスコープ一括測定（R3 は未反映）。
      my.pageScrollTo の selector ジャンプ。ハイライトの連動
- [ ] menu: 縦方向アコーディオン展開、横方向/折りたたみのフローティングサブメニュー
      （CSS プリセット配置による近似定位）
- [ ] upload: my.chooseImage でリストへ追加、max-count 超過の exceed、accept/サイズ
      による拒否 reject、my.previewImage のプレビュー、削除の書き戻し

## 反映の規約

- 各項目「✅ 合格 / ⚠️ 異常（スクリーンショット＋コンソールログ）」を記録
- 異常項目は `docs/alipay/alipay组件库计划.md` の R1–R4 リスク表に登録し AGENTS.md §5 に同期
- プラットフォームの差異を確認した後、対応するヘッダーコメントの「IDE 実測待ち」
  マーカーを実測結論と日付に書き換える
