# Denise｜Personal Resume & Portfolio

個人履歷與技術作品集網站，透過網頁呈現專業經歷、技術能力、企業系統開發實績及個人專案，讓訪客能快速了解開發者的技術背景與實務經驗。

-   **Live Website:** https://denise92.github.io/resume/
-   **空大自我介紹頁:** https://denise92.github.io/resume/student/
-   **GitHub Repository:** https://github.com/denise92/resume

------------------------------------------------------------------------

## 專案簡介

本專案是以 Vue 3
建置的個人履歷與作品集網站。內容以軟體開發、企業系統整合及全端工程實務為主軸，整理工作經歷、技術能力、企業系統案例、個人作品與教育背景。

網站不只是靜態履歷，也作為持續更新的技術作品入口，方便求職者展示專業經驗，並讓招募人員與技術面試官進一步了解專案內容。

## 主要內容

網站目前以單頁式履歷呈現以下資訊：

-   **Professional Profile**：個人介紹與專業定位。
-   **Technical
    Skills**：程式語言、前後端技術、資料庫、系統整合與開發工具。
-   **Enterprise
    Systems**：電子發票自動化與對帳、物流出貨與貨態追蹤、廣告數據整合與投放管理等企業系統實務。
-   **Projects**：個人開發作品與技術實作。
-   **Experience**：工作經歷及負責內容。
-   **Education**：教育背景與持續進修。
-   **Contact**：聯絡及作品相關連結。

> 實際呈現內容以線上網站目前版本為準；企業專案資訊以不揭露公司機密、客戶資料及敏感系統資訊為原則。

## 空大自我介紹頁（/student/）

同一個專案的第二個頁面，給國立空中大學課程使用：姓名與學號、工作簡介、工作經歷、潛水證照、潛點照片與相關連結。

-   版型：淺綠色系「雜誌編輯式」（標題用 Noto Serif TC，在 `student/index.html` 載入），配色定義在 `src/theme.css`（Tailwind `@theme`，例如 `bg-brand`、`text-ink`、`bg-page`），之後履歷頁也會改用同一套
-   「工作經歷」的資料在 `src/data/experience.ts`，履歷頁與空大頁共用；改這個檔案，兩個頁面會同時更新。網站預覽的說明沒有另外寫時，會沿用該段經歷的 `summary`，所以頁面文字和預覽說明不會不一致
-   空大頁的工作經歷讀精簡版欄位 `brief`（只刪減、不新增事實），以時間軸呈現：`tone` 為 latest / recent 的詳列，其餘濃縮成一段；履歷頁仍讀完整的 `summary` / `bullets`
-   「個人專案」（空大學習助手平台）的介紹、功能與技術標籤在 `src/data/nouHelper.ts`，履歷頁與空大頁共用；網站截圖是 `src/assets/images/nou-helper.webp`
-   動態效果：區塊捲進畫面時淡入（`src/student/reveal.ts` 的 `v-reveal`）、首屏開場與背景光暈、時間軸畫線、潛水區等深線漂動與氣泡、首屏招呼語與潛水引言的打字機效果（`src/student/components/TypeText.vue`），樣式都在 `src/student/student.css`；使用者開啟「減少動態效果」或列印時會關閉
-   右上角與首屏的「下載 PDF」會開啟瀏覽器列印視窗，選「另存為 PDF」即可；列印樣式在 `src/student/student.css` 的 `@media print`

-   入口：`student/index.html`，程式在 `src/student/`
-   所有文字都在 `src/student/data.ts`，改內容只要改這個檔案
-   `vite.config.ts` 的 `build.rollupOptions.input` 設定了兩個入口，一次 build、一次部署兩個頁面

### 替換或新增潛點照片

「去過的潛點」一個潛點一張照片，資料在 `src/student/data.ts` 的 `diving.spots`：

``` ts
{ country: '馬爾地夫', site: '四方線', file: 'maldives.webp', caption: '' }
```

1.  把照片放進 `src/assets/images/diving/`，檔名和 `file` 一樣（例如 `maldives.webp`，jpg / png 也可以，副檔名要和 `file` 一致）。每張建議 300 KB 以下
2.  檔案不存在時，該潛點會顯示「照片準備中」佔位框；放入檔案後自動換成照片
3.  要加潛點就在 `spots` 多加一筆；`caption` 是照片說明，留空就不顯示

## 技術架構

  類別                      技術
  ------------------------- ----------------
  Frontend Framework        Vue 3
  Language                  TypeScript
  Build Tool                Vite
  CSS Framework             Tailwind CSS 4
  Diagram / Visualization   Mermaid
  Date Utility              Day.js
  Deployment                GitHub Pages

### 開發工具與套件

-   `@vitejs/plugin-vue`：Vite 的 Vue 單檔元件支援。
-   `@tailwindcss/vite`：Tailwind CSS 與 Vite 整合。
-   `vue-tsc`：Vue 與 TypeScript 型別檢查。
-   `gh-pages`：將 `dist` 建置結果發布至 GitHub Pages。

## 環境需求

請先準備：

-   Node.js（建議使用目前仍受支援的 LTS 版本）
-   Yarn 1.x（專案設定的 package manager 為 Yarn 1.22.22）
-   Git

## 本機開發

### 1. Clone 專案

``` bash
git clone https://github.com/denise92/resume.git
cd resume
```

### 2. 安裝依賴

``` bash
yarn install
```

### 3. 啟動開發伺服器

``` bash
yarn dev
```

依終端機顯示的網址開啟本機網站，Vite 預設通常使用：

``` text
http://localhost:5173/
```

## 建置與預覽

### 建立正式版

``` bash
yarn build
```

建置前會先執行 Vue / TypeScript 型別檢查，再由 Vite
產生正式網站檔案。輸出目錄為：

``` text
dist/
```

### 本機預覽正式版

``` bash
yarn preview
```

請使用終端機顯示的網址檢查正式建置結果。

## 部署至 GitHub Pages

本專案的 Vite `base` 路徑設定為 `/resume/`，對應 GitHub Pages 專案網站：

https://denise92.github.io/resume/

目前 `package.json` 提供以下部署指令：

``` bash
yarn deploy
```

此指令會透過 `gh-pages` 將 `dist/` 目錄發布至 GitHub Pages
使用的部署分支。

### 部署前檢查

1.  確認 `vite.config.ts` 的 `base` 為 `/resume/`。
2.  執行 `yarn build`，確認型別檢查與正式建置成功。
3.  使用 `yarn preview` 檢查正式版頁面。
4.  確認圖片、字型、圖示及其他靜態資源均能正確載入。
5.  確認頁面內的錨點導覽、外部連結與互動功能正常。
6.  執行 `yarn deploy` 發布網站。
7.  部署完成後，重新檢查線上網站及手機版顯示。

> 若未來更改 GitHub Repository 名稱或部署網域，請同步確認
> `vite.config.ts` 的 `base` 路徑，避免靜態資源路徑錯誤。

## 專案結構

目前 Repository 的主要目錄如下：

``` text
resume/
├── public/          # 公開靜態資源
├── src/             # Vue 與 TypeScript 應用程式原始碼
├── index.html       # 網頁入口 HTML
├── package.json     # 專案依賴與指令
├── package-lock.json
├── yarn.lock
├── tsconfig.json    # TypeScript 專案設定
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts   # Vite、Vue、Tailwind 與部署路徑設定
```

## 維護原則

更新履歷或作品內容時，建議遵循以下原則：

-   **內容真實**：清楚區分已正式導入、開發中及規劃中的功能。
-   **成果可驗證**：只有在有紀錄或可說明測量方式時，才使用量化成效。
-   **保護機密**：企業系統案例不得公開客戶個資、帳號憑證、內部網址、商業機密或未授權的程式碼。
-   **保持一致**：中英文職稱、日期格式、技術名稱及專案狀態應一致。
-   **定期檢查**：每次更新後檢查桌面版、手機版、導覽連結與 GitHub Pages
    部署結果。

## License

本 Repository
主要用於個人履歷與作品展示。除非另有明確授權，網站中的個人資料、履歷內容、圖片及專案素材均不代表可自由複製或再利用。
