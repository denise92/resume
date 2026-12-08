// 空大學習助手平台：履歷頁（src/components/SideProjects.vue）與空大自我介紹頁共用。
// 改這裡，兩個頁面會一起更新。
import logo from '@/assets/images/nou-logo-ui.webp'
import screenshot from '@/assets/images/nou-helper.webp'

export const nouHelper = {
  name: '空大學習助手平台',
  url: 'https://nou.rudebao.com.tw',
  host: 'nou.rudebao.com.tw',
  status: '持續更新中',
  logo,
  // 網站首頁（學分計算器）截圖
  screenshot,
  // 履歷頁用：含技術與使用人數
  intro:
    '我獨立開發、給空大同學用的學習輔助平台，目前正式環境有 626 位學員。把課堂上學的系統分析與資料庫設計直接拿來實作，前端 Vue 3 + TypeScript，後端 FastAPI，用 Docker Compose 部署在自己的主機。',
  // 空大自我介紹頁用：單純介紹網站（內容依網站「關於作者」頁整理），不列技術與人數
  about:
    '我數學不太好，每次選課都要花很多時間查科目、算學分，好不容易找到想修的課，又發現衝堂，只好重新整理、重新計算。這個網站就是從這些卡住的地方出發，把修課清單、學分試算、上課與考試時間、二手書交流整理在一起，讓空大同學少花點時間整理資訊，把心力留給學習。',
  features: [
    { label: '學分計算器', text: '查各學期開課、即時試算學分，並提醒面授衝堂。' },
    { label: '畢業進度', text: '記錄已修課程，依入學年度的畢業規則算出還差多少學分。' },
    { label: '學分學程進度', text: '對照各學系學程，列出還差哪些科目。' },
    { label: '空大行事曆', text: '整理官方選課、開播與考試日期。' },
    {
      label: '個人行事曆訂閱',
      text: '依學員輸入的課程與班級，產生個人 iCal 訂閱網址，定期自動同步面授與期中、期末考時間；上課前 1 小時、考試前 1 天及 1 小時提醒。',
    },
    { label: '二手書交流', text: '學員之間買賣、交換教科書，有配對通知。' },
    { label: '課表分享', text: '一鍵產生修課清單連結，同學可直接匯入。' },
  ],
  // 登入與安裝方式：履歷頁接成一段顯示，空大頁拆成兩格
  extras: [
    { label: '登入方式', text: '支援 LINE 登入，或用 email 收 OTP 驗證碼登入。' },
    {
      label: '加入主畫面（PWA）',
      text: '網站採用 PWA（Progressive Web App）技術，可以加到手機主畫面，像 App 一樣開啟使用（非原生 iOS / Android App）。',
    },
  ],
  tags: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'PWA', 'Python / FastAPI', 'Linux / Nginx', 'Docker Compose'],
}
