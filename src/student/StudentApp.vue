<!-- src/student/StudentApp.vue：國立空中大學 自我介紹頁（淺綠色系、雜誌編輯式版型） -->
<script setup lang="ts">
import { student, work, study, diving, links, agencies, featuredSpotFile } from './data'
import { nouHelper } from '../data/nouHelper'
import { jobs } from '../data/experience'
import NavBar from './components/NavBar.vue'
import SpotGallery from './components/SpotGallery.vue'
import StudentExperience from './components/StudentExperience.vue'
import BackToTop from './components/BackToTop.vue'
import TodoText from './components/TodoText.vue'
import { vReveal } from './reveal'
import TypeText from './components/TypeText.vue'

const currentYear = new Date().getFullYear()

// 潛水心得：第一句一般字色，其餘用主色強調
const [introLead, ...introRest] = diving.intro.split(/(?<=。)/)
const introHighlight = introRest.join('')


// 潛水區背景氣泡（純裝飾）：6 個出氣點，每點 3 顆接連往上冒、左右輕晃，持續循環。
// 延遲用負數，頁面一打開氣泡就已經在半路上，不用等。手機只顯示前 4 個出氣點。
const bubbleVents = [
  { left: '4%', bottom: '4%' },
  { left: '82%', bottom: '58%' },
  { left: '30%', bottom: '28%' },
  { left: '94%', bottom: '10%' },
  { left: '56%', bottom: '76%' },
  { left: '14%', bottom: '52%' },
]
const bubbles = bubbleVents.flatMap((vent, v) =>
  [0, 1, 2].map((k) => {
    const dur = 7 + ((v + k) % 4) * 1.5
    return {
      left: `calc(${vent.left} + ${(k - 1) * 12}px)`,
      bottom: vent.bottom,
      size: [16, 10, 22, 12][(v + k) % 4],
      dur,
      delay: -((k * dur) / 3 + v * 0.7),
      mobile: v < 4,
    }
  }),
)

// 列印時在站內連結下方印出完整網址（外部連結由 CSS 自動印出）
const absUrl = (href: string) => new URL(href, window.location.href).href
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <div id="top" class="paper min-h-screen bg-page font-sans text-ink selection:bg-brand-soft selection:text-white">
    <NavBar />

    <main>
      <!-- 首屏：姓名、學校、學號、大頭照 -->
      <section class="relative overflow-hidden pb-12 pt-24 md:pb-16 md:pt-28">
        <!-- 背景光暈：很淡的綠色，緩慢飄移，列印時隱藏 -->
        <div class="decor pointer-events-none absolute inset-0" aria-hidden="true">
          <span class="glow -left-24 top-10 h-72 w-72 bg-brand-soft/25"></span>
          <span class="glow right-[8%] top-1/3 h-64 w-64 bg-brand-soft/20 [animation-delay:-9s]"></span>
        </div>
        <!-- 左右等高：左欄姓名靠上、學校學號靠下，和右邊照片上下對齊 -->
        <div class="relative mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-[1.15fr_0.85fr] md:gap-20 md:px-8">
          <div class="flex flex-col">
            <!-- 打字機效果打出招呼語，打完姓名等內容才依序浮現 -->
            <p class="eyebrow"><TypeText :segments="[{ text: `HELLO, I'M ${student.nameEn.toUpperCase()}` }]" :speed="65" :delay="250" /></p>
            <h1 class="rise mt-5 font-serif [--d:1150ms] text-6xl font-semibold leading-tight tracking-wide text-ink md:text-7xl">
              {{ student.name }}
              <span class="mt-2 block text-2xl font-medium text-brand md:text-3xl">{{ student.nameEn }}</span>
            </h1>

            <dl class="rise mt-8 grid grid-cols-[auto_1fr] [--d:1400ms] gap-x-5 gap-y-2 border-t border-line pt-6 text-sm sm:mt-auto">
              <dt class="text-ink-3">學校</dt>
              <dd class="text-ink">{{ student.school }} {{ student.department }}</dd>
              <dt class="text-ink-3">學號</dt>
              <dd class="font-semibold tracking-wide text-ink"><TodoText :value="student.studentId" label="學號" /></dd>
            </dl>
          </div>

          <div class="rise [--d:1250ms]">
            <img
              :src="student.profileImg"
              :alt="`${student.name}的潛水照`"
              class="mx-auto aspect-square w-full max-w-[240px] object-cover sm:ml-auto sm:mr-0 md:max-w-[300px]"
            />
          </div>
        </div>
      </section>

      <!-- 關於我：學習、工作 -->
      <section id="about" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header v-reveal class="section-head mb-10">
            <p class="eyebrow">01 / ABOUT ME</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">關於我</h2>
          </header>

          <div class="grid gap-5 sm:grid-cols-2 md:gap-6">
            <article v-reveal class="flex flex-col bg-card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10 md:p-9">
              <p class="text-xs font-bold tracking-[0.2em] text-brand">EDUCATION</p>
              <h3 class="mt-5 font-serif text-xl font-semibold text-ink">學習</h3>
              <p class="mt-3 flex-1 text-sm leading-8 text-ink-2">{{ study.summary }}</p>
              <div class="mt-7 border-t border-line-soft pt-5 text-sm">
                <p class="font-semibold text-ink">{{ student.school }}</p>
                <p class="mt-1 text-xs text-ink-2">{{ student.department }}</p>
              </div>
            </article>

            <article v-reveal="1" class="flex flex-col bg-card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10 md:p-9">
              <p class="text-xs font-bold tracking-[0.2em] text-brand">CAREER</p>
              <h3 class="mt-5 font-serif text-xl font-semibold text-ink">工作</h3>
              <p class="mt-3 flex-1 text-sm leading-8 text-ink-2">{{ work.summary }}</p>
              <div class="mt-7 border-t border-line-soft pt-5 text-sm">
                <p class="font-semibold text-ink">{{ work.title }}</p>
                <p class="mt-1 text-xs text-ink-2">共 {{ jobs.length }} 段工作經歷，詳見下方</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 個人專案：空大學習助手平台 -->
      <section id="project" class="py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header v-reveal class="section-head mb-10">
            <p class="eyebrow">02 / SIDE PROJECT</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">個人專案</h2>
          </header>

          <!-- 左右兩欄等高：左邊文字，右邊截圖隨左欄高度伸縮，按鈕對齊底部 -->
          <div class="grid gap-8 sm:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div v-reveal class="print-avoid flex flex-col">
              <div class="flex items-center gap-4">
                <img :src="nouHelper.logo" alt="" class="h-14 w-14 rounded-xl bg-section p-2" />
                <div>
                  <h3 class="font-serif text-2xl font-semibold text-ink">{{ nouHelper.name }}</h3>
                  <p class="mt-0.5 text-xs text-ink-3">{{ nouHelper.status }}</p>
                </div>
              </div>
              <p class="mb-6 mt-6 text-sm leading-8 text-ink-2">{{ nouHelper.intro }}</p>

              <!-- 使用技術 -->
              <div class="mt-auto border-t border-line-soft pt-5">
                <p class="text-[10px] font-bold tracking-[0.2em] text-brand">TECH STACK</p>
                <div class="mt-3 flex flex-wrap gap-1.5">
                  <span v-for="tag in nouHelper.tags" :key="tag" class="rounded-sm bg-section px-2.5 py-1 text-xs font-medium text-brand-hover">{{ tag }}</span>
                </div>
              </div>

            </div>

            <!-- 網站截圖：外框做成簡單的瀏覽器視窗；下方是前往網站按鈕 -->
            <div v-reveal="1" class="flex flex-col gap-5">
            <a
              :href="nouHelper.url"
              target="_blank"
              rel="noopener noreferrer"
              class="no-print-url print-avoid group flex flex-1 flex-col overflow-hidden rounded-lg border border-line bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10"
              :aria-label="`開啟 ${nouHelper.name}`"
            >
              <span class="flex items-center gap-1.5 border-b border-line-soft bg-muted px-3 py-2">
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="ml-2 truncate text-[11px] text-ink-3">{{ nouHelper.host }}</span>
              </span>
              <span class="relative block aspect-[1280/620] overflow-hidden sm:aspect-auto sm:min-h-48 sm:flex-1">
                <img
                  :src="nouHelper.screenshot"
                  :alt="`${nouHelper.name} 首頁：學分計算器`"
                  class="absolute inset-0 h-full w-full object-cover object-left-top transition duration-500 group-hover:scale-[1.02]"
                />
              </span>
            </a>
            <div data-print="hide">
              <a
                :href="nouHelper.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover active:bg-brand-pressed"
              >前往網站 ↗&#xFE0E;</a>
            </div>
            </div>
          </div>

          <!-- 功能 -->
          <ol class="mt-12 grid gap-x-8 border-t-2 border-brand sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="(f, i) in nouHelper.features" :key="f.label" v-reveal="i % 3" class="border-b border-line-soft py-5">
              <p class="text-xs font-semibold text-brand">{{ pad(i + 1) }} / {{ f.label }}</p>
              <p class="mt-1.5 text-sm leading-7 text-ink-2">{{ f.text }}</p>
            </li>
            <!-- 登入方式、加入主畫面：接在功能後面編號，補滿最後一排 -->
            <li v-for="(e, k) in nouHelper.extras" :key="e.label" v-reveal="(nouHelper.features.length + k) % 3" class="border-b border-line-soft py-5">
              <p class="text-xs font-semibold text-brand">{{ pad(nouHelper.features.length + k + 1) }} / {{ e.label }}</p>
              <p class="mt-1.5 text-sm leading-7 text-ink-2">{{ e.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- 工作經歷 -->
      <section id="experience" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header v-reveal class="section-head mb-10">
            <p class="eyebrow">03 / EXPERIENCE</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">工作經歷</h2>
          </header>
          <StudentExperience />
        </div>
      </section>

      <!-- 潛水興趣 -->
      <section id="diving" class="relative overflow-hidden py-16 md:py-24">
        <!-- 裝飾：自己畫的海底等深線（SVG），列印時隱藏 -->
        <svg
          class="decor sway pointer-events-none absolute -right-24 -top-10 w-[520px] text-brand-soft opacity-40 max-sm:-right-40 max-sm:w-[360px]"
          viewBox="0 0 400 300"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          aria-hidden="true"
        >
          <path d="M210 40c60-14 120 6 150 48s22 104-24 136-128 40-178 14S82 150 104 104s46-50 106-64Z" />
          <path d="M214 70c44-10 86 6 106 36s14 74-20 96-92 26-126 8-48-58-34-88 30-42 74-52Z" />
          <path d="M218 100c30-6 56 4 68 24s8 46-14 60-58 16-80 4-30-36-20-56 18-26 46-32Z" />
          <path d="M222 128c16-3 30 3 36 14s4 24-8 31-30 8-42 1-16-19-10-30 10-13 24-16Z" />
          <path d="M40 250c40-16 90-20 140-8s100 34 160 20" />
          <path d="M20 280c50-18 110-22 170-8s110 30 190 16" />
        </svg>
        <!-- 裝飾：由下往上浮的氣泡，疊在內容上層（從照片前面飄過、不擋點擊），列印時隱藏 -->
        <div class="decor pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <span
            v-for="(b, i) in bubbles"
            :key="i"
            class="bubble"
            :class="{ 'max-sm:hidden': !b.mobile }"
            :style="{ left: b.left, bottom: b.bottom, width: `${b.size}px`, height: `${b.size}px`, '--dur': `${b.dur}s`, '--delay': `${b.delay}s` }"
          ></span>
        </div>
        <div class="relative mx-auto max-w-6xl px-5 md:px-8">
          <header v-reveal class="section-head mb-6">
            <p class="eyebrow">04 / DIVING</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">潛水興趣</h2>
          </header>
          <!-- 引言用打字機效果，捲到這裡才開始打 -->
          <p class="section-head mb-10 max-w-3xl font-serif text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">
            <TypeText :segments="[{ text: introLead }, { text: introHighlight, class: 'text-brand' }]" :speed="38" trigger="view" />
          </p>

          <SpotGallery :spots="diving.spots" :featured-file="featuredSpotFile">
            <!-- 主視覺（馬爾地夫）旁：這次潛旅的故事 -->
            <template #aside>
              <article v-reveal="1" class="flex flex-col justify-center border border-line-soft bg-card p-6 md:p-8">
                <p class="eyebrow">MY STORY</p>
                <p class="mt-1 text-xs text-ink-3">印象最深的一次潛水</p>
                <h3 class="mt-4 font-serif text-xl font-semibold leading-relaxed text-ink">{{ diving.story.title }}</h3>
                <p class="mt-4 text-sm leading-8 text-ink-2">{{ diving.story.body }}</p>
              </article>
            </template>

            <!-- 照片網格最後一格：潛水證照 -->
            <div v-reveal="2" class="print-avoid flex flex-col justify-center gap-2 bg-section p-4 sm:p-5">
              <p class="text-[10px] font-bold tracking-[0.2em] text-brand">CERTIFICATIONS</p>
              <h3 class="font-serif text-base font-semibold text-ink">潛水證照</h3>
              <ul class="space-y-1.5 text-xs">
                <li v-for="cert in diving.certs" :key="cert.agency + cert.name">
                  <!-- 手機格子窄：徽章接著名稱排成一段，徽章和第一個字不拆開 -->
                  <p class="font-semibold leading-5 text-ink sm:hidden">
                    <span class="whitespace-nowrap"
                      ><span
                        class="mr-1.5 inline-block rounded-sm border px-1 py-px align-[1px] text-[9px] font-bold leading-normal tracking-widest"
                        :class="agencies[cert.agency].badge"
                        :title="agencies[cert.agency].full"
                      >{{ cert.agency }}</span
                      >{{ cert.name.split(' ')[0] }}</span
                    >{{ cert.name.includes(' ') ? ' ' + cert.name.split(' ').slice(1).join(' ') : '' }}
                  </p>
                  <!-- sm 以上：徽章與名稱左右兩欄，名稱下方加等級 -->
                  <div class="flex items-baseline gap-2 max-sm:hidden">
                    <span
                      class="shrink-0 rounded-sm border px-1 py-px text-[9px] font-bold tracking-widest"
                      :class="agencies[cert.agency].badge"
                      :title="agencies[cert.agency].full"
                    >{{ cert.agency }}</span>
                    <span class="min-w-0">
                      <span class="block font-semibold text-ink">{{ cert.name }}</span>
                      <span class="block text-[11px] text-ink-3">{{ cert.level }}</span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </SpotGallery>
        </div>
      </section>

      <!-- 相關連結 -->
      <section id="links" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header v-reveal class="section-head mb-10">
            <p class="eyebrow">05 / LINKS</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">相關連結</h2>
          </header>

          <ol class="border-t border-line">
            <li v-for="(link, i) in links" :key="link.href" v-reveal="i" class="border-b border-line">
              <a
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener noreferrer' : undefined"
                class="no-print-url group grid grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-4 px-2 py-5 transition hover:bg-hover md:px-3"
              >
                <span class="text-xs font-bold text-brand">{{ pad(i + 1) }}</span>
                <span>
                  <span class="block font-semibold text-ink group-hover:text-brand"><span class="link-line">{{ link.label }}</span></span>
                  <span class="mt-1 block text-xs text-ink-3">{{ link.desc }}</span>
                  <span class="print-url hidden break-all text-xs text-ink-3">{{ absUrl(link.href) }}</span>
                </span>
                <span class="text-brand" aria-hidden="true">{{ link.external ? '↗︎' : '→' }}</span>
              </a>
            </li>
          </ol>
        </div>
      </section>
    </main>

    <footer class="border-t border-line py-9">
      <!-- 文字靠左，右側留空間給右下角的返回頁首按鈕 -->
      <div class="mx-auto flex max-w-6xl flex-col items-start gap-3 px-5 pr-20 md:flex-row md:items-baseline md:gap-6 md:px-8 md:pr-24">
        <p class="font-serif font-semibold text-brand">{{ student.name }} <span class="text-xs tracking-[0.2em]">{{ student.nameEn.toUpperCase() }}</span></p>
        <p class="text-xs text-ink-3">© {{ currentYear }} {{ student.name }}｜{{ student.school }} {{ student.department }}</p>
      </div>
    </footer>

    <BackToTop />
  </div>
</template>
