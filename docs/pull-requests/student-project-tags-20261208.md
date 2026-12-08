# fix(student): 個人專案的橘色數字改為技術標籤

## Why

作者覺得「626 位學員」「7 項功能」兩個橘色數字區塊沒有意義（學員人數介紹文字裡已經寫了），希望把技術標籤移到這個位置。

## What

- 移除橘色數字區塊與從介紹文字取學員人數的程式
- 介紹文字下方改放「TECH STACK」技術標籤（沿用 `nouHelper.tags`），再接「前往網站」按鈕
- 功能網格最後一格只留登入與 PWA 說明，小標由「登入與技術」改為「登入與安裝」

## 驗收

- Node 22 執行 `npm run build`（含 vue-tsc）：成功
- 本機 `vite preview`：桌機 1280px 標籤在介紹與按鈕之間、網格仍補滿；手機 375px 沒有橫向捲軸；console 沒有錯誤

## Risk

低，只動學生頁個人專案區塊。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
