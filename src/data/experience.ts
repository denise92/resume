// 工作經歷資料：履歷頁（src/components/Experience.vue）與空大自我介紹頁共用。
// 改這裡，兩個頁面會一起更新。網站預覽的 description 沒寫時，沿用該段經歷的 summary，
// 確保頁面文字與預覽說明一致。
import img1758 from '@/assets/images/1758play.webp'
import imgJoinBao from '@/assets/images/joinbao.webp'
import imgCrazyMike from '@/assets/images/crazymike.webp'
import imgJmag from '@/assets/images/jmag.webp'
import imgAmz from '@/assets/images/amz.webp'
import imgBeanfun from '@/assets/images/beanfun.webp'
import imgAib from '@/assets/images/aib.webp'
import imgWinner from '@/assets/images/winnertek.webp'
import imgAsuka from '@/assets/images/asuka.webp'

export type JobSite = {
  name: string
  image: string
  modalTitle: string
  url?: string
  closed?: boolean // 網站已關閉：只顯示網址，不做成連結
  description?: string // 預覽說明；沒寫就用該段經歷的 summary
}

export type JobTag = { label: string; accent?: 'sky' | 'emerald' }

export type Job = {
  title: string
  company: string
  start: string
  end: string
  duration: string
  tone: 'latest' | 'recent' | 'early' | 'earliest' // 時間軸圓點的深淺
  summary: string
  bullets?: { label: string; text: string }[]
  // 空大自我介紹頁用的精簡版（只刪減、不新增事實）；履歷頁仍用 summary / bullets
  brief: string
  briefBullets?: { label: string; text: string }[]
  sites: JobSite[]
  tags: JobTag[]
}

const t = (...labels: string[]): JobTag[] => labels.map((label) => ({ label }))

export const jobs: Job[] = [
  {
    title: '資深全端工程師',
    company: '購金車有限公司',
    start: '2016/03',
    end: '2026/12', // 2026/12/11 離職
    duration: '10年9個月',
    tone: 'latest',
    brief:
      '以 Python（FastAPI）、PostgreSQL 與 Docker 重寫電子發票、物流與廣告數據系統，延續先前在 a.m.z 以 PHP 建置第一代的經驗，改善背景排程與失敗重試、對帳自動化，以及新增物流商的擴充性。',
    briefBullets: [
      { label: '電子發票', text: '平均每天自動開立 100 張以上，失敗時自動重試並通知，月底自動產出對帳報表。' },
      { label: '物流', text: '串接 7-11、全家等四大超商與黑貓、新竹等 6 家宅配，共 10 家物流商，同步出貨並追蹤配送狀態。' },
      { label: '廣告', text: '以 OAuth 串接 Meta / Google Ads API，統一管理旗下粉絲專頁與廣告帳號，每日拉回成效數據並產出營運報表。' },
      { label: '全程負責', text: '從需求訪談、設計、開發到上線與維運。' },
    ],
    summary:
      '以 Python（FastAPI）+ PostgreSQL + Docker 重寫電子發票、物流與廣告數據系統。延續我在 a.m.z 以 PHP 建置第一代的經驗，這次改善了背景排程與失敗重試、對帳自動化，以及新增物流商的擴充性。',
    bullets: [
      { label: '電子發票', text: '平均每天自動開立 100 張以上，失敗時自動重試並通知，月底對帳自動產出報表。' },
      {
        label: '物流',
        text: '串接 10 家物流商，包含 7-11、全家、萊爾富、OK 四大超商，以及黑貓、新竹、大榮、嘉里、順豐、中華郵政 6 家宅配；同步出貨並追蹤配送狀態，新增物流商不必改動核心流程。',
      },
      {
        label: '廣告',
        text: '透過企業帳號授權（OAuth）串接 Meta / Google Ads API，統一管理旗下所有粉絲專頁與廣告帳號，每日自動拉回成效數據並產出營運報表。',
      },
      { label: '全程負責', text: '從需求訪談、設計、開發到上線與維運。' },
    ],
    sites: [{ name: 'aiB官方網站', url: 'https://www.aib.tw/', image: imgAib, modalTitle: '購金車有限公司：aiB官方網站' }],
    tags: [
      { label: 'Python (FastAPI)', accent: 'sky' },
      { label: 'PostgreSQL', accent: 'emerald' },
      ...t('Linux / Docker', '第三方 API 整合'),
    ],
  },
  {
    title: '資深程式設計師',
    company: '遊戲橘子股份有限公司',
    start: '2015/09',
    end: '2016/03',
    duration: '7個月',
    tone: 'recent',
    brief: '負責手機遊戲後端維運、版本更新與第三方 API 串接，包含《召喚圖板》《五四三國誌》《龍族撲克》等遊戲。',
    summary:
      '負責手機遊戲後端維運與版本更新，包含《召喚圖板》《五四三國誌》《龍族撲克》等，處理第三方 API 串接。使用 PHP（Zend Framework、Laravel、Lumen）。',
    sites: [{ name: '遊戲橘子', url: 'https://tw.beanfun.com/', image: imgBeanfun, modalTitle: '遊戲橘子股份有限公司：遊戲橘子' }],
    tags: t('PHP', 'Zend Framework', 'Laravel', 'Lumen', '手遊後端維運'),
  },
  {
    title: '資深程式設計師',
    company: '購明系雲科技有限公司',
    start: '2014/08',
    end: '2015/08',
    duration: '1年1個月',
    tone: 'recent',
    brief:
      '負責 a.m.z 亞瑪勁線上購物的全端開發與主機維運，以 PHP + MySQL 建置第一代電子發票、物流出貨與貨態追蹤、廣告數據整合系統，並支援雙 11 等大型檔期。',
    summary:
      '負責 a.m.z 亞瑪勁線上購物的全端開發與主機維運。以 PHP + MySQL 負責建置第一代電子發票自動開立、物流出貨與貨態追蹤、廣告數據整合系統，串接電商營運所需的金流、物流與發票流程，並支援雙 11 等大型檔期。',
    sites: [
      { name: 'a.m.z 亞瑪勁線上購物', url: 'https://www.amz.tw/', image: imgAmz, modalTitle: '購明系雲科技有限公司：a.m.z 亞瑪勁線上購物' },
    ],
    tags: t('PHP', 'MySQL', 'Linux', 'API 整合'),
  },
  {
    title: '自由接案',
    company: 'SOHO',
    start: '2013/08',
    end: '2014/07',
    duration: '1年',
    tone: 'early',
    brief: '在家接案，為客戶建置中小型網站。',
    summary: '在家接案，為客戶建置中小型網站。',
    sites: [
      {
        name: '旺安科技企業網站',
        image: imgWinner,
        modalTitle: '自由接案：旺安科技 (Winner Technology)',
        description: '旺安科技企業形象網站。',
      },
      {
        name: '飛鳥井の部屋（ACG 主題網站）',
        image: imgAsuka,
        modalTitle: "自由接案：飛鳥井の部屋 (Akira's ACG room)",
        description: '以 osCommerce 客製開發的動漫主題網站。',
      },
    ],
    tags: t('PHP', 'MySQL', 'osCommerce'),
  },
  {
    title: 'PHP程式設計師',
    company: '東方鴻展遊戲有限公司',
    start: '2012/12',
    end: '2013/07',
    duration: '8個月',
    tone: 'early',
    brief: '負責遊戲點數商城 1758play 的 PHP 開發、前端頁面與 Linux 主機維護。',
    summary: '負責遊戲點數商城 1758play 的 PHP 開發（MVC、Smarty）與前端頁面，並維護 Linux 主機。',
    sites: [
      {
        name: '1758play 數位內容商城',
        url: 'http://1758.1758play.com/',
        closed: true,
        image: img1758,
        modalTitle: '東方鴻展遊戲有限公司：1758play',
      },
    ],
    tags: t('PHP', 'MySQL', 'Smarty', 'MVC', 'SVN', 'Linux'),
  },
  {
    title: 'PHP程式設計師',
    company: '網勁科技股份有限公司（ECnet）',
    start: '2011/10',
    end: '2012/11',
    duration: '1年2個月',
    tone: 'early',
    brief: '負責跨國購物商城「荷包網」的 PHP 開發與維運，處理 PostgreSQL 查詢效能調整與 Discuz 社群模組。',
    summary: '負責跨國購物商城「荷包網」的 PHP 開發與維運，處理 PostgreSQL 查詢效能調整與 Discuz 社群模組。',
    sites: [
      {
        name: '荷包網 (JoinBao) 商城',
        url: 'http://www.joinbao.com/',
        closed: true,
        image: imgJoinBao,
        modalTitle: '網勁科技股份有限公司（ECnet）：荷包網 (JoinBao) 商城',
      },
    ],
    tags: t('PHP', 'PostgreSQL', 'Discuz'),
  },
  {
    title: 'PHP程式設計師',
    company: '地壹創媒',
    start: '2011/01',
    end: '2011/10',
    duration: '10個月',
    tone: 'early',
    brief: '負責「每日一物」團購網站的 PHP 開發與主機維運，調整資料庫查詢與前端效能，撐住每日特賣開檔的尖峰流量。',
    summary:
      '負責「每日一物」團購網站的 PHP 開發與主機維運。每日特賣開檔時流量集中，負責資料庫查詢與前端效能調整，讓網站撐住尖峰。',
    sites: [{ name: '瘋狂賣客團購網', url: 'http://crazymike.tw/', image: imgCrazyMike, modalTitle: '地壹創媒：瘋狂賣客 (CrazyMike)' }],
    tags: t('PHP', 'MySQL', 'Linux'),
  },
  {
    title: '網路工程師 / MIS',
    company: '永漢國際書局 & 藝游館文化事業',
    start: '2005/03',
    end: '2010/12',
    duration: '5年10個月',
    tone: 'earliest',
    brief: '負責「Qbooks 日文雜誌 MOOK 網路書店」的程式開發，以及公司內部 IT：LAMP 環境、DNS 與郵件伺服器、網路安全與資料庫管理。',
    summary:
      '負責「Qbooks 日文雜誌 MOOK 網路書店」的程式開發，以及公司內部 IT：架設 LAMP 環境、DNS 與郵件伺服器，並負責網路安全與資料庫管理。',
    sites: [
      {
        name: 'Qbooks 日文雜誌 MOOK 網路書店',
        url: 'http://www.qbooks.com.tw/',
        image: imgJmag,
        modalTitle: '永漢國際書局：Qbooks 日文雜誌 MOOK 網路書店',
      },
    ],
    tags: t('PHP', 'MySQL', 'Linux', 'DNS / Mail Server'),
  },
]

/** 網站預覽說明：沒有單獨寫的，就用該段經歷的 summary */
export const siteDescription = (job: Job, site: JobSite) => site.description ?? job.summary
