# fix: 網站預覽與大頭照預覽可以按 Esc 關閉

## Why

作者回報：工作經歷的網站預覽只能點 ✕ 或背景關閉，按 Esc 沒有反應。這個元件同時用在履歷頁和空大自我介紹頁。

檢查後發現履歷 Hero 的大頭照放大預覽也有一樣的問題。

## What

- `src/components/Experience.vue`：監聽 `keydown`，預覽開啟時按 Esc 會關閉；元件卸載時移除監聽
- `src/components/Hero.vue`：大頭照預覽同樣支援 Esc 關閉
- `HistoryGallery.vue` 沒有任何頁面引用，這次不改

修好後，履歷頁和空大頁都會生效（空大頁引用同一個 `Experience.vue`）。

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：
  - 空大頁：開啟 aiB 網站預覽 → 按 Esc → 關閉
  - 履歷頁：開啟 aiB 網站預覽 → 按 Esc → 關閉
  - 履歷頁：開啟大頭照預覽 → 按 Esc → 關閉
  - 點 ✕、點背景關閉的行為不變
  - console 沒有錯誤

## Risk

低，只新增鍵盤事件。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
