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

const currentYear = new Date().getFullYear()

// 潛水心得：第一句一般字色，其餘用主色強調
const [introLead, ...introRest] = diving.intro.split(/(?<=。)/)
const introHighlight = introRest.join('')

// 學員人數：從介紹文字取出，避免兩處數字不一致
const learnerCount = nouHelper.intro.match(/(\d+)\s*位學員/)?.[1]

// 列印時在站內連結下方印出完整網址（外部連結由 CSS 自動印出）
const absUrl = (href: string) => new URL(href, window.location.href).href
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <div id="top" class="paper min-h-screen bg-page font-sans text-ink selection:bg-brand-soft selection:text-white">
    <NavBar />

    <main>
      <!-- 首屏：姓名、學校、學號、大頭照 -->
      <section class="pb-16 pt-28 md:pb-20 md:pt-36">
        <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:grid-cols-[1.15fr_0.85fr] md:gap-20 md:px-8">
          <div>
            <p class="eyebrow">HELLO, I'M {{ student.nameEn.toUpperCase() }}</p>
            <h1 class="mt-5 font-serif text-6xl font-semibold leading-tight tracking-wide text-ink md:text-7xl">
              {{ student.name }}
              <span class="mt-2 block text-2xl font-medium text-brand md:text-3xl">{{ student.nameEn }}</span>
            </h1>

            <dl class="mt-8 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line pt-6 text-sm">
              <dt class="text-ink-3">學校</dt>
              <dd class="text-ink">{{ student.school }} {{ student.department }}</dd>
              <dt class="text-ink-3">學號</dt>
              <dd class="font-semibold tracking-wide text-ink"><TodoText :value="student.studentId" label="學號" /></dd>
            </dl>
          </div>

          <div>
            <img
              :src="student.profileImg"
              :alt="`${student.name}的潛水照`"
              class="mx-auto aspect-square w-full max-w-[300px] object-cover sm:ml-auto sm:mr-0 md:max-w-[390px]"
            />
          </div>
        </div>
      </section>

      <!-- 關於我：學習、工作 -->
      <section id="about" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
            <p class="eyebrow">01 / ABOUT ME</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">關於我</h2>
          </header>

          <div class="grid gap-5 sm:grid-cols-2 md:gap-6">
            <article class="flex flex-col bg-card p-7 md:p-9">
              <p class="text-xs font-bold tracking-[0.2em] text-brand">EDUCATION</p>
              <h3 class="mt-5 font-serif text-xl font-semibold text-ink">學習</h3>
              <p class="mt-3 flex-1 text-sm leading-8 text-ink-2">{{ study.summary }}</p>
              <div class="mt-7 border-t border-line-soft pt-5 text-sm">
                <p class="font-semibold text-ink">{{ student.school }}</p>
                <p class="mt-1 text-xs text-ink-2">{{ student.department }}</p>
              </div>
            </article>

            <article class="flex flex-col bg-card p-7 md:p-9">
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
          <header class="section-head mb-10">
            <p class="eyebrow">02 / SIDE PROJECT</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">個人專案</h2>
          </header>

          <div class="grid items-start gap-8 sm:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div class="print-avoid">
              <div class="flex items-center gap-4">
                <img :src="nouHelper.logo" alt="" class="h-14 w-14 rounded-xl bg-section p-2" />
                <div>
                  <h3 class="font-serif text-2xl font-semibold text-ink">{{ nouHelper.name }}</h3>
                  <p class="mt-0.5 text-xs text-ink-3">{{ nouHelper.status }}</p>
                </div>
              </div>
              <p class="mt-6 text-sm leading-8 text-ink-2">{{ nouHelper.intro }}</p>

              <div class="mt-6 flex flex-wrap items-stretch gap-4">
                <div class="flex bg-accent text-ink">
                  <p v-if="learnerCount" class="px-5 py-3">
                    <span class="font-serif text-4xl font-semibold">{{ learnerCount }}</span>
                    <span class="ml-1 text-sm">位學員</span>
                  </p>
                  <p class="border-l border-ink/15 px-5 py-3">
                    <span class="font-serif text-4xl font-semibold">{{ nouHelper.features.length }}</span>
                    <span class="ml-1 text-sm">項功能</span>
                  </p>
                </div>
                <a
                  :href="nouHelper.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-print="hide"
                  class="flex items-center rounded-md bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-hover active:bg-brand-pressed"
                >前往網站 ↗&#xFE0E;</a>
              </div>
            </div>

            <!-- 網站截圖：外框做成簡單的瀏覽器視窗 -->
            <a
              :href="nouHelper.url"
              target="_blank"
              rel="noopener noreferrer"
              class="no-print-url print-avoid group block overflow-hidden rounded-lg border border-line bg-card shadow-sm"
              :aria-label="`開啟 ${nouHelper.name}`"
            >
              <span class="flex items-center gap-1.5 border-b border-line-soft bg-muted px-3 py-2">
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-line"></span>
                <span class="ml-2 truncate text-[11px] text-ink-3">{{ nouHelper.host }}</span>
              </span>
              <img
                :src="nouHelper.screenshot"
                :alt="`${nouHelper.name} 首頁：學分計算器`"
                class="block w-full transition duration-500 group-hover:scale-[1.02]"
              />
            </a>
          </div>

          <!-- 功能 -->
          <ol class="mt-12 grid gap-x-8 border-t-2 border-brand sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="(f, i) in nouHelper.features" :key="f.label" class="border-b border-line-soft py-5">
              <p class="text-xs font-semibold text-brand">{{ pad(i + 1) }} / {{ f.label }}</p>
              <p class="mt-1.5 text-sm leading-7 text-ink-2">{{ f.text }}</p>
            </li>
            <!-- 登入與 PWA 說明、技術標籤：接在功能後面，補滿最後一排 -->
            <li class="border-b border-line-soft py-5 lg:col-span-2">
              <p class="text-xs font-semibold text-brand">登入與技術</p>
              <p class="mt-1.5 text-sm leading-7 text-ink-2">{{ nouHelper.note }}</p>
              <div class="mt-3 flex flex-wrap gap-1.5">
                <span v-for="tag in nouHelper.tags" :key="tag" class="rounded-sm bg-section px-2.5 py-1 text-[11px] font-medium text-brand-hover">{{ tag }}</span>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- 工作經歷 -->
      <section id="experience" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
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
          class="decor pointer-events-none absolute -right-24 -top-10 w-[520px] text-brand-soft opacity-40 max-sm:-right-40 max-sm:w-[360px]"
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
        <div class="relative mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-6">
            <p class="eyebrow">04 / DIVING</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">潛水興趣</h2>
          </header>
          <p class="section-head mb-10 max-w-3xl font-serif text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">
            {{ introLead }}<span class="text-brand">{{ introHighlight }}</span>
          </p>

          <SpotGallery :spots="diving.spots" :featured-file="featuredSpotFile">
            <!-- 主視覺（馬爾地夫）旁：這次潛旅的故事 -->
            <template #aside>
              <article class="flex flex-col justify-center border border-line-soft bg-card p-6 md:p-8">
                <p class="eyebrow">MY STORY</p>
                <p class="mt-1 text-xs text-ink-3">印象最深的一次潛水</p>
                <h3 class="mt-4 font-serif text-xl font-semibold leading-relaxed text-ink">{{ diving.story.title }}</h3>
                <p class="mt-4 text-sm leading-8 text-ink-2">{{ diving.story.body }}</p>
              </article>
            </template>

            <!-- 照片網格最後一格：潛水證照 -->
            <div class="print-avoid flex flex-col justify-center gap-2 bg-section p-4 sm:p-5">
              <p class="text-[10px] font-bold tracking-[0.2em] text-brand">CERTIFICATIONS</p>
              <h3 class="font-serif text-base font-semibold text-ink">潛水證照</h3>
              <ul class="space-y-1.5 text-xs">
                <li v-for="cert in diving.certs" :key="cert.agency + cert.name" class="flex items-baseline gap-2">
                  <span
                    class="shrink-0 rounded-sm border px-1 py-px text-[9px] font-bold tracking-widest"
                    :class="agencies[cert.agency].badge"
                    :title="agencies[cert.agency].full"
                  >{{ cert.agency }}</span>
                  <span class="min-w-0">
                    <span class="block font-semibold text-ink">{{ cert.name }}</span>
                    <span class="block text-[11px] text-ink-3 max-sm:hidden">{{ cert.level }}</span>
                  </span>
                </li>
              </ul>
            </div>
          </SpotGallery>
        </div>
      </section>

      <!-- 相關連結 -->
      <section id="links" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
            <p class="eyebrow">05 / LINKS</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">相關連結</h2>
          </header>

          <ol class="border-t border-line">
            <li v-for="(link, i) in links" :key="link.href" class="border-b border-line">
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
      <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 md:flex-row md:items-center md:px-8">
        <p class="font-serif font-semibold text-brand">{{ student.name }} <span class="text-xs tracking-[0.2em]">{{ student.nameEn.toUpperCase() }}</span></p>
        <p class="text-xs text-ink-3">© {{ currentYear }} {{ student.name }}｜{{ student.school }} {{ student.department }}</p>
      </div>
    </footer>

    <BackToTop />
  </div>
</template>
