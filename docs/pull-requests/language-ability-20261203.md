# docs(resume): 語言能力改為英文、日文略懂，移除 JLPT N4

## Why

作者沒有 JLPT 證照，原本寫的「JLPT N4」不正確；另外英文也要列上，程度和日文一樣是略懂。

## What

`src/components/SideProjects.vue`（履歷頁「學歷與個人專案」區塊）：

- 原本：`語言能力　日文：略懂（JLPT N4）`
- 修改後：`語言能力　英文：略懂　｜　日文：略懂`

空大自我介紹頁沒有語言能力，不受影響。

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：履歷頁顯示「語言能力　英文：略懂　｜　日文：略懂」，console 沒有錯誤

## Risk

低，只改一行文字。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
