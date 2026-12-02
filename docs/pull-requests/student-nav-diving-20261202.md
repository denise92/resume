# feat(student): 導覽列「潛點照片」改為「潛水興趣」，連到潛水區塊

## Why

作者希望導覽列不要連到「潛點照片」，改連到「潛水」區塊的開頭，名稱改為「潛水興趣」。

## What

- `NavBar.vue`：`{ href: '#spots', label: '潛點照片' }` 改為 `{ href: '#diving', label: '潛水興趣' }`
- 導覽列現在是：關於我、工作經歷、潛水興趣、相關連結
- 頁面上的「潛水」區塊標題不變

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：點「潛水興趣」捲到「潛水」標題，標題在導覽列下方，沒有被擋住；console 沒有錯誤

## Risk

低，只改一個導覽連結。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
