// 空大自我介紹頁的所有內容集中在這裡，改文字只需要改這個檔案。
// 空字串會在畫面上顯示「待補」，上線前要全部填完。
import coverImg from '@/assets/images/cover.webp'
import profileImg from '@/assets/images/profile.webp'

export const student = {
  name: '徐瑄伶',
  nameEn: 'Denise',
  studentId: '114222362',
  school: '國立空中大學',
  department: '管理與資訊學系',
  status: '在學中，預計 2029 年畢業',
  profileImg,
  coverImg,
}

// 工作：簡單帶過，用字與履歷一致
export const work = {
  title: '全端工程師',
  summary:
    '我在電商公司寫程式，負責公司內部的系統：電子發票開立與對帳、物流出貨與貨態追蹤、廣告數據整合。工作的重點是把每天重複的人工作業改成自動處理。',
}

export const study = {
  summary: '在空大讀管理與資訊學系，把系統分析、資料庫設計和軟體工程的課程內容用在自己的個人專案上。',
}

export type Cert = { agency: 'PADI' | 'ADIP'; name: string; level: string }
export type DiveSpot = { country: string; site: string }
export type Photo = { file: string; caption: string }
export type LinkItem = { label: string; desc: string; href: string; external: boolean }

// 證照機構以文字徽章呈現（非會員不得使用 PADI 等機構的官方 logo）
export const agencies = {
  PADI: { full: 'Professional Association of Diving Instructors', badge: 'bg-sky-500/15 text-sky-300 border-sky-400/40' },
  ADIP: { full: 'Association Des Instructeurs de Plongée', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40' },
} as const

export const diving = {
  intro: '工作之餘喜歡休閒潛水。水下的環境教會我保持冷靜、按部就班地處理突發狀況。',
  certs: [
    { agency: 'PADI', name: 'Open Water Diver', level: '開放水域潛水員' },
    { agency: 'PADI', name: 'Advanced Open Water Diver', level: '進階開放水域潛水員' },
    { agency: 'ADIP', name: 'Nitrox Diver', level: '高氧潛水員' },
  ] as Cert[],
  spots: [
    { country: '馬爾地夫', site: '四方線' },
    { country: '馬來西亞', site: '西巴丹' },
    { country: '泰國', site: '斯米蘭' },
    { country: '印尼', site: '班達海、土藍奔' },
    { country: '菲律賓', site: '吐巴塔哈' },
  ] as DiveSpot[],
  story: {
    title: '馬爾地夫：差點被洗衣機流捲走',
    body: '剛學會潛水，為了考 AOW，就直接報名了馬爾地夫的潛旅團。夜潛時遇到洗衣機流，水流方向一直亂轉，差點被捲走。',
  },
}

// 水下照片：把照片放進 src/assets/images/diving/，檔名對應下面的 file。
// 檔案不存在時會顯示佔位框；要加照片就在陣列多加一筆。
export const photos: Photo[] = [
  { file: '01.webp', caption: '' },
  { file: '02.webp', caption: '' },
  { file: '03.webp', caption: '' },
  { file: '04.webp', caption: '' },
  { file: '05.webp', caption: '' },
  { file: '06.webp', caption: '' },
]

// 自動讀取 diving 資料夾內的照片（支援 webp / jpg / jpeg / png）
const divingImages = import.meta.glob<string>('../assets/images/diving/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
})
export const photoSrc = (file: string): string | undefined =>
  divingImages[`../assets/images/diving/${file}`]

const base = import.meta.env.BASE_URL

export const links: LinkItem[] = [
  { label: '我的履歷', desc: '工作經歷與技術能力', href: base, external: false },
  { label: '空大學習助手平台', desc: '我為空大同學開發的學習輔助網站', href: 'https://nou.rudebao.com.tw', external: true },
  { label: '國立空中大學', desc: '學校官方網站', href: 'https://www.nou.edu.tw', external: true },
  { label: 'GitHub', desc: '我的程式碼與作品', href: 'https://github.com/denise92', external: true },
]
