# feat(student): 潛水證照改用機構文字徽章

## Why

作者想在證照旁加上機構 logo。查證後發現 PADI 規定非會員（個人或企業）不得使用 PADI 商標與 logo，持證潛水員不是會員，所以改用文字徽章呈現發證機構。

同時確認：

- PADI Open Water Diver、PADI Advanced Open Water Diver 是 PADI 的正式名稱
- ADIP 是比利時的潛水教學系統（Association Des Instructeurs de Plongée），不是 PADI 的筆誤；課程名稱大小寫改為 Nitrox

## What

- `data.ts`：證照拆成 `agency` + `name`；新增 `agencies`，放機構全名與徽章顏色（PADI 藍、ADIP 綠）
- `StudentApp.vue`：每張證照卡片左上角顯示機構徽章，滑鼠移上去會顯示機構全名；🎖️ 改為 🤿
- `ADIP NITROX Diver` 改為 `ADIP Nitrox Diver`（同步修正上一個 PR 說明）

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：三個徽章顏色正確（PADI ×2 藍、ADIP 綠），console 沒有錯誤

## Risk

低，只改證照區塊。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
