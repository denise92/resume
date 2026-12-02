# feat(student): 空大自我介紹頁新增返回頁首按鈕

## Why

作者發現空大自我介紹頁沒有履歷頁那樣的「返回頁首」功能。

## What

- 新增 `src/student/components/BackToTop.vue`，放在 `StudentApp.vue` 最下方
  - 往下捲超過 300px 才出現在右下角，點擊後平滑捲回頂端
  - 行為和履歷頁相同，顏色改成這頁的青色系
  - 加上 `aria-label="返回頁首"`

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：
  - 在頁首時不顯示，捲到下方後出現在右下角
  - 點擊後回到頂端（`scrollY = 0`），按鈕自動隱藏
  - console 沒有錯誤

## Risk

低，只新增一個元件。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
