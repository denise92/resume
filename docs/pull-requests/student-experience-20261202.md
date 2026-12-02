# feat(student): 空大自我介紹頁加入工作經歷

## Why

作者希望把履歷的「工作經歷」也放到空大自我介紹頁。

## What

- `StudentApp.vue` 直接引用履歷的 `src/components/Experience.vue`，放在「關於我」和「潛水」之間（`id="experience"`）
  - 不複製一份，內容只維護一處：之後修改履歷的工作經歷，兩個頁面會同時更新，頁面文字與 modal `description` 也不會出現兩套
  - 用 Tailwind important 修飾（`bg-transparent!`、`px-0!`、`py-0!`、`border-0!`）去掉元件自帶的背景、留白與上框線，融入空大頁的版面；履歷頁不受影響
  - 因為 `tsconfig` 沒有設定 `@` 路徑別名，用相對路徑 `../components/Experience.vue` 引用
- 導覽列新增「工作經歷」，連到 `#experience`
- README 註明工作經歷與履歷共用元件
- `Experience.vue` 本身沒有修改

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：
  - 8 段工作經歷完整顯示，順序為 關於我 → 工作經歷 → 潛水 → 相關連結
  - 背景、留白、框線已移除，和其他區塊一致
  - 點網站卡片會開啟 modal，按 ✕ 關閉正常
  - 手機（375px）沒有橫向捲軸
  - console 沒有錯誤

## Risk

低。履歷頁沒有改動。modal 沿用履歷的行為：點背景或 ✕ 關閉，不支援 Esc（履歷頁原本就是這樣）。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
