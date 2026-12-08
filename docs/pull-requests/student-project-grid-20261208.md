# fix(student): 個人專案的說明與技術標籤移進功能網格

## Why

桌機版功能網格是 3 欄，7 項功能排到第三排只剩「07 / 課表分享」一格，右邊兩格空著；下方的登入與 PWA 說明、技術標籤又另外佔一段。作者希望把說明和標籤移進右邊的空位。

## What

- 在功能清單最後加一格「登入與技術」，放登入與 PWA 說明（`nouHelper.note`）和技術標籤；文字沿用原資料，沒有改寫
- 桌機（3 欄）這格跨 2 欄，補滿第三排；平板（2 欄）剛好補在第四排右邊；手機單欄接在最後
- 移除原本在網格下方的說明與標籤

## 驗收

- Node 22 執行 `npm run build`（含 vue-tsc）：成功
- 本機 `vite preview`：桌機 1280px、平板 768px、手機 375px 網格都沒有空格；沒有橫向捲軸；console 沒有錯誤

## Risk

低，只動學生頁個人專案區塊的排版。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
