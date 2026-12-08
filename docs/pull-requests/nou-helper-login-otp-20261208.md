# docs(nou-helper): 登入方式寫明 email 是收 OTP 驗證碼

## Why

作者說明空大學習助手的 email 登入是寄 OTP 驗證碼，原本「支援 LINE / email 登入」沒有寫清楚。

## What

- `src/data/nouHelper.ts` 登入方式改為「支援 LINE 登入，或用 email 收 OTP 驗證碼登入。」
- 履歷頁與空大頁共用這份資料，兩頁一起更新

## 驗收

- Node 22 執行 `npm run build`（含 vue-tsc）：成功
- 本機 `vite preview`：空大頁「08 / 登入方式」與履歷頁個人專案段落都顯示新文字；console 沒有錯誤

## Risk

低，只改一句文字。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
