# feat(student): 放入班達海潛點照片

## Why

作者補上最後一張潛點照片 `banda.jpg`。

## What

- 新增 `src/assets/images/diving/banda.jpg`（作者提供，36 KB，雙髻鯊群）
- `data.ts`：印尼 班達海的 `file` 由 `banda.webp` 改為 `banda.jpg`

6 個潛點現在都有照片，沒有佔位框了。

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：6 個潛點都顯示照片，console 沒有錯誤

## Risk

低，只加一張照片和改一個檔名。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
