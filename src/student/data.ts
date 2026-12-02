// 空大自我介紹頁的所有內容集中在這裡，改文字只需要改這個檔案。
// 空字串或空陣列會在畫面上顯示「待補」，上線前要全部填完。
import coverImg from '@/assets/images/cover.webp'
import profileImg from '@/assets/images/profile.webp'

export const student = {
  name: '徐瑄伶',
  nameEn: 'Denise',
  studentId: '', // 待補：學號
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

export type DiveStat = { label: string; value: string }
export type DiveSpot = { name: string; note: string }
export type Photo = { src: string; caption: string }
export type LinkItem = { label: string; desc: string; href: string; external: boolean }

export const diving = {
  intro: '工作之餘喜歡休閒潛水。水下的環境教會我保持冷靜、按部就班地處理突發狀況。',
  // 待補：證照等級與發證機構、開始潛水的年份、累積潛水次數
  stats: [
    { label: '證照', value: '' },
    { label: '開始潛水', value: '' },
    { label: '累積潛水', value: '' },
  ] as DiveStat[],
  // 待補：去過的潛點，例如 { name: '綠島 石朗', note: '第一次看到…' }
  spots: [] as DiveSpot[],
  // 待補：印象最深的一次潛水
  story: '',
}

// 待補：更多水下照片（建議 4～9 張），放在 src/assets/images/diving/ 並在這裡 import
export const photos: Photo[] = [{ src: coverImg, caption: '' }]

const base = import.meta.env.BASE_URL

export const links: LinkItem[] = [
  { label: '我的履歷', desc: '工作經歷與技術能力', href: base, external: false },
  { label: '空大學習助手平台', desc: '我為空大同學開發的學習輔助網站', href: 'https://nou.rudebao.com.tw', external: true },
  { label: '國立空中大學', desc: '學校官方網站', href: 'https://www.nou.edu.tw', external: true },
  { label: 'GitHub', desc: '我的程式碼與作品', href: 'https://github.com/denise92', external: true },
]
