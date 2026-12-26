# MINE GRID / 01-9

数字を手掛かりに地雷を避けるオリジナルの論理パズル。外部ライブラリ・通信なし。

## 遊び方
- タップ・左クリックで開く、右クリック・Fで旗。スマートフォンは旗モード。
- 矢印でマス移動、Enter/Spaceで操作。最初の8近傍は安全。
- 安全なマスをすべて開くと勝利。難易度別の最短時間を端末内に保存します。

## 起動
`index.html` をブラウザで開くだけで遊べます。サーバーやビルドは不要です。

## GitHub Pages
リポジトリ Settings → Pages → Build and deployment の Source を Deploy from a branch にし、`main` / `/ (root)` を選んで保存してください。公開完了後、Pages の表示URLから遊べます。このコードには公開設定の変更は含みません。

## 回帰テスト
実行時依存はありません。開発時に実ブラウザを使って確認する場合のみ、リポジトリ直下で次を実行します。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install webkit
node tests/browser-check.cjs
```

320×568、568×320、1280×800で上級盤面の24px操作対象、盤面内スクロール、時計変更への耐性、旗・初手安全・勝利・再挑戦、異常な最高記録の処理を検証し、ページエラーとHTTP外部通信がないことを確認します。
