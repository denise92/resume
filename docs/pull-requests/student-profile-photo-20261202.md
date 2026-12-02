# feat(student): 空大自我介紹頁大頭照換成潛水照

## Why

作者想把空大自我介紹頁的個人照片換成自己的潛水照片。

## What

- 新增 `src/assets/images/student-profile.jpg`（作者提供，300×300，45 KB）
- `src/student/data.ts`：`profileImg` 改為引用 `student-profile.jpg`
- 履歷頁的大頭照 `profile.webp` 不變，只有空大頁換照片

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：Hero 的圓形大頭照顯示新照片（顯示約 141px，原圖 300px，高解析度螢幕也清楚），console 沒有錯誤

## Risk

低，只換一張圖。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
