# feat(student): 導覽列「潛水」與「潛點照片」合併為一個連結

## Why

作者覺得導覽列右上的「潛水」和「潛點照片」重複，只要留四個字的那一個。

## What

- `NavBar.vue`：移除「潛水」（`#diving`），保留「潛點照片」（`#spots`）
- 導覽列現在是：關於我、工作經歷、潛點照片、相關連結
- 桌機版與手機漢堡選單共用同一份清單，一起生效

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：導覽列顯示 4 個連結，console 沒有錯誤

## Risk

低，只少一個導覽連結。「潛水」區塊本身還在，從「潛點照片」往上捲就能看到證照。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
