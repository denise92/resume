# feat(student): 土藍奔改為帛琉德國水道，放入 5 張潛點照片

## Why

- 作者要求把「印尼 土藍奔」改成「帛琉 德國水道」
- 作者已經整理好 5 個潛點的照片，放進 `src/assets/images/diving/`
- 作者自己補充了「印象最深的一次」的內容

## What

- 潛點：`印尼 土藍奔` → `帛琉 德國水道`（`palau.jpg`），位置不變
- 照片（作者提供，jpg，每張 37～106 KB，不另外轉檔）：
  - 馬爾地夫 四方線 `maldives.jpg`
  - 馬來西亞 西巴丹 `sipadan.jpg`
  - 泰國 斯米蘭 `similan.jpg`
  - 帛琉 德國水道 `palau.jpg`（原檔名 `1779461776_帛琉2.jpg`，改成英文檔名）
  - 菲律賓 吐巴塔哈 `tubbataha.jpg`
  - 印尼 班達海：還沒有照片，維持佔位框
- `data.ts` 的 `file` 副檔名改為 `.jpg`
- 「印象最深的一次」：採用作者修改的文字
- README：說明照片可以是 jpg / png，副檔名要和 `file` 一致

## 驗收

- Node 22 執行 `npm run build`：成功，5 張 jpg 都有打包
- 本機 `vite preview`：5 張照片正確顯示在對應潛點，班達海顯示佔位框，console 沒有錯誤

## Risk

低。斯米蘭的照片是水下團體合照，戴著面鏡，看不太出長相；照片由作者提供並同意放上。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
