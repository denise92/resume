# feat(student): 潛水區塊標題改為「潛水興趣」

## Why

導覽列已經改成「潛水興趣」，作者希望頁面上的區塊標題一致。

## What

- `StudentApp.vue`：`#diving` 區塊的 h2 由「潛水」改為「潛水興趣」

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：標題顯示「潛水興趣」，console 沒有錯誤

## Risk

低，只改一個標題。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
