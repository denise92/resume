# feat(student): 新增空大自我介紹頁（/resume/student/）

## Why

空大課程作業需要一個自我介紹網頁，要求：

1. RWD，包含個人姓名與學號、至少 1 張圖片、超連結
2. 上架到 GitHub Pages

作者希望工作只簡單帶過，篇幅放在潛水與水下照片。

## What

### 架構

- 用 Vite 多頁面，在同一個 repo 新增第二個入口 `student/index.html`，網址為 `https://denise92.github.io/resume/student/`
- 和履歷共用 Tailwind 與 `npm run deploy`，不需要另外設定 GitHub Pages
- 新頁面用自己的 `student.css`，不會套用履歷的列印樣式
- 履歷頁面沒有改動

### 頁面內容（`src/student/`）

- Hero：水下照片背景、大頭照、姓名、學號 114222362、國立空中大學 管理與資訊學系
- 關於我：工作（全端工程師，文字與履歷一致）、學習
- 潛水：
  - 證照：PADI Open Water Diver、PADI Advanced Open Water Diver、ADIP Nitrox Diver
  - 去過的潛點：馬爾地夫 四方線、馬來西亞 西巴丹、泰國 斯米蘭、印尼 班達海與土藍奔、菲律賓 吐巴塔哈
  - 印象最深的一次：馬爾地夫夜潛遇到洗衣機流
- 水下照片牆：手機 1 欄、平板 2 欄、桌機 3 欄，點圖放大，可用方向鍵切換、Esc 關閉
- 相關連結：我的履歷、空大學習助手平台、國立空中大學、GitHub（外部連結開新分頁，加 `rel="noopener noreferrer"`）

所有文字集中在 `src/student/data.ts`。

### 照片佔位

作者還在整理照片。照片牆先放 6 格，第 1 格沿用履歷 Hero 的水下照片，其他 5 格顯示「照片準備中」。把檔案放進 `src/assets/images/diving/` 並對應 `photos` 的檔名，就會自動換成照片。做法寫在 README。

### 其他

- README 新增空大自我介紹頁的說明與換照片步驟

## 驗收

- Node 22 執行 `npm run build`：成功，`dist/student/index.html` 有產生
- 本機 `vite preview`：
  - 桌機與手機（375px）版面正常，沒有橫向捲軸
  - 手機漢堡選單、錨點連結、照片放大與 Esc 關閉正常
  - 「我的履歷」連到 `/resume/`，履歷首頁正常
  - console 沒有錯誤

## Risk

低。履歷頁面的程式沒有改，只有 `vite.config.ts` 多了一個 build 入口。學號會公開在網頁上，這是作業要求，作者已提供。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
