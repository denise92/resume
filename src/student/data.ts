// 空大自我介紹頁的所有內容集中在這裡，改文字只需要改這個檔案。
// 空字串會在畫面上顯示「待補」，上線前要全部填完。
import coverImg from '@/assets/images/cover.webp'
// 空大頁使用潛水照當大頭照；履歷頁仍用 profile.webp
import profileImg from '@/assets/images/student-profile.jpg'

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
    '從事網站的前後端開發工作，主要是在電商公司負責網站功能的開發與維護，資料庫結構設計與管理。',
}

export const study = {
  summary: '在空大讀管理與資訊學系，學習系統分析、資料庫設計和軟體工程的課程，並將修課的內容整合後運用在自己的個人專案上。',
}

export type Cert = { agency: 'PADI' | 'ADIP'; name: string; level: string }
// file：照片檔名，放在 src/assets/images/diving/；caption：照片說明，留空就不顯示
export type DiveSpot = { country: string; site: string; file: string; caption: string }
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
  // 一個潛點一張照片：照片檔不存在時顯示佔位框，放入檔案後自動換成照片
  spots: [
    { country: '馬爾地夫', site: '四方線', file: 'maldives.jpg', caption: '' },
    { country: '馬來西亞', site: '西巴丹', file: 'sipadan.jpg', caption: '' },
    { country: '泰國', site: '斯米蘭', file: 'similan.jpg', caption: '' },
    { country: '印尼', site: '班達海', file: 'banda.jpg', caption: '' },
    { country: '帛琉', site: '德國水道', file: 'palau.jpg', caption: '' },
    { country: '菲律賓', site: '吐巴塔哈', file: 'tubbataha.jpg', caption: '' },
  ] as DiveSpot[],
  story: {
    title: '馬爾地夫：差點被洗衣機流捲走',
    body: '剛學會潛水拿到了OW證照，為了考 AOW，就直接報名了馬爾地夫的潛旅團。在夜潛時遇到了洗衣機強流差點被捲走，後來在氧氣用盡之前被教練找到並且安全返回。',
  },
}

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
