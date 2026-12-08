# fix(student): 登入方式與 PWA 加入主畫面拆成兩格

## Why

作者希望個人專案功能網格中「登入與安裝」那格再拆開，PWA 加入主畫面單獨一格。

## What

- `src/data/nouHelper.ts`：`note` 改為 `extras`，分成「登入方式」「加入主畫面（PWA）」兩筆，文字與原本相同
- 空大頁：兩筆接在 7 項功能後面，編號 08、09，桌機剛好排成 3×3
- 履歷頁 `SideProjects.vue`：把 `extras` 的文字接成一段顯示，畫面與原本相同

## 驗收

- Node 22 執行 `npm run build`（含 vue-tsc）：成功
- 本機 `vite preview`：空大頁功能網格 3×3 補滿；履歷頁那段文字與原本逐字相同；console 沒有錯誤

## Risk

低。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
