# 空大自介頁：個人專案改成單純介紹網站

## 問題

原本的介紹列了 Vue 3、TypeScript、FastAPI、Docker Compose 等技術，和下方 TECH STACK 標籤重複；「正式環境有 626 位學員」對學生自介頁沒有意義，讀起來也不順。

## 變更內容

- `src/data/nouHelper.ts` 新增 `about`：只給空大自介頁用，單純說明為什麼做這個網站、網站能做什麼。內容依網站「關於作者」頁（https://nou.rudebao.com.tw/about-author）整理，沒有新增其他事實。
- 空大自介頁改讀 `about`。
- 履歷頁仍讀原本的 `intro`（含技術與使用人數，給面試官看），不變。

## 檢查

- `npm run build` 通過
- 空大自介頁顯示新文案，個人專案左右兩欄仍等高；履歷頁文案不變；主控台無錯誤
