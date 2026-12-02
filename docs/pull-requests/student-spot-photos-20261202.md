# feat(student): 潛點與水下照片整合成一個區塊

## Why

作者覺得「去過的潛點」只有地名，看起來很空，希望和下方的水下照片整合，一個潛點放一張照片。

## What

- 拿掉獨立的「水下照片」區塊，改在「去過的潛點」顯示照片卡片
  - 每張卡片：照片（4:3），國家與潛點名稱疊在照片下緣
  - 照片檔不存在時顯示「🐠 照片準備中」佔位框，名稱照常顯示
  - 點照片放大，燈箱下方顯示潛點名稱；方向鍵切換、Esc 關閉
- 「印尼：班達海、土藍奔」拆成兩個潛點，共 6 個，桌機剛好兩排
- `data.ts`：`spots` 每筆加上 `file`、`caption`，移除 `photos`
  - 檔名：`maldives`、`sipadan`、`similan`、`banda`、`tulamben`、`tubbataha`（`.webp`）
- `PhotoGallery.vue` 改名為 `SpotGallery.vue`
- 導覽列「水下照片」改為「潛點照片」，連到 `#spots`
- 移除 `diving/01.webp`（是履歷 Hero 照片的複本，不確定是哪個潛點），資料夾用 `.gitkeep` 保留
- README 換照片說明同步更新

## 驗收

- Node 22 執行 `npm run build`：成功
- 本機 `vite preview`：
  - 6 張潛點卡片都有顯示，沒有照片的顯示佔位框
  - 暫時放一張 `maldives.webp` 測試：照片自動出現、點擊放大、燈箱顯示「馬爾地夫 四方線」、Esc 關閉都正常；測試檔驗證後已刪除
  - 導覽列連結正確，console 沒有錯誤

## Risk

低，只改潛點區塊。目前 6 個潛點都還沒放照片，Hero 背景與大頭照仍符合「至少 1 張圖片」。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
