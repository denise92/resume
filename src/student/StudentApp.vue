<!-- src/student/StudentApp.vue：國立空中大學 自我介紹頁（淺綠色系、雜誌編輯式版型） -->
<script setup lang="ts">
import { student, work, study, diving, links, agencies, featuredSpotFile } from './data'
import NavBar from './components/NavBar.vue'
import SpotGallery from './components/SpotGallery.vue'
import StudentExperience from './components/StudentExperience.vue'
import BackToTop from './components/BackToTop.vue'
import TodoText from './components/TodoText.vue'

const currentYear = new Date().getFullYear()

// 潛水心得：第一句一般字色，其餘用主色強調
const [introLead, ...introRest] = diving.intro.split(/(?<=。)/)
const introHighlight = introRest.join('')

// 開啟瀏覽器列印對話框，可選「另存為 PDF」
const printPage = () => window.print()

// 列印時在站內連結下方印出完整網址（外部連結由 CSS 自動印出）
const absUrl = (href: string) => new URL(href, window.location.href).href
</script>

<template>
  <div id="top" class="min-h-screen bg-page font-sans text-ink selection:bg-brand-soft selection:text-white">
    <NavBar />

    <main>
      <!-- 首屏：姓名、學號、大頭照、潛水心得 -->
      <section class="pb-16 pt-28 md:pb-24 md:pt-36">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <div class="grid items-center gap-10 sm:grid-cols-[1.15fr_0.85fr] md:gap-20">
            <div class="order-2 sm:order-1">
              <p class="eyebrow">HELLO, I'M {{ student.nameEn.toUpperCase() }}</p>
              <h1 class="mt-5 font-serif text-5xl font-semibold leading-tight tracking-wide text-ink md:text-6xl">
                {{ student.name }}
                <span class="mt-2 block text-2xl font-medium text-brand md:text-3xl">{{ student.nameEn }}</span>
              </h1>

              <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
                <span>{{ student.school }}</span>
                <span class="text-line">/</span>
                <span>{{ student.department }}</span>
              </p>

              <div class="mt-4 flex flex-wrap gap-2 text-xs">
                <span class="rounded-sm bg-section px-3 py-2 font-semibold tracking-wide text-brand-pressed">
                  學號 <TodoText :value="student.studentId" label="學號" />
                </span>
                <span class="rounded-sm border border-line-soft bg-card px-3 py-2 text-ink-2">{{ student.status }}</span>
              </div>

              <div data-print="hide" class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#diving"
                  class="rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover active:bg-brand-pressed"
                >看我的潛水紀錄 →</a>
                <button type="button" class="text-sm font-semibold text-brand transition hover:text-brand-hover" @click="printPage">
                  下載 PDF
                </button>
              </div>
            </div>

            <div class="order-1 sm:order-2">
              <img
                :src="student.profileImg"
                :alt="`${student.name}的潛水照`"
                class="mx-auto aspect-square w-full max-w-[300px] object-cover sm:ml-auto sm:mr-0 md:max-w-[390px]"
              />
            </div>
          </div>

          <!-- 潛水心得 -->
          <div class="print-avoid mt-16 grid items-start gap-4 border-t border-line pt-8 md:mt-24 sm:grid-cols-[110px_1fr] md:gap-6">
            <p class="eyebrow pt-1.5">MY BELIEF</p>
            <p class="font-serif text-lg leading-relaxed text-ink md:text-2xl md:leading-relaxed">
              {{ introLead }}<span class="text-brand">{{ introHighlight }}</span>
            </p>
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
                <p class="mt-1 text-xs text-ink-2">{{ student.department }}｜{{ student.status }}</p>
              </div>
            </article>

            <article class="flex flex-col bg-card p-7 md:p-9">
              <p class="text-xs font-bold tracking-[0.2em] text-brand">CAREER</p>
              <h3 class="mt-5 font-serif text-xl font-semibold text-ink">工作</h3>
              <p class="mt-3 flex-1 text-sm leading-8 text-ink-2">{{ work.summary }}</p>
              <div class="mt-7 border-t border-line-soft pt-5 text-sm">
                <p class="font-semibold text-ink">{{ work.title }}</p>
                <a href="#experience" data-print="hide" class="mt-1 inline-block text-xs font-medium text-brand hover:text-brand-hover">看完整工作經歷 →</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 工作經歷 -->
      <section id="experience" class="py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
            <p class="eyebrow">02 / EXPERIENCE</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">工作經歷</h2>
          </header>
          <StudentExperience />
        </div>
      </section>

      <!-- 潛水興趣 -->
      <section id="diving" class="bg-section py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
            <p class="eyebrow">03 / DIVING</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">潛水興趣</h2>
          </header>

          <!-- 證照 -->
          <div class="section-head mb-5 flex items-center gap-4">
            <h3 class="font-serif text-lg font-semibold text-ink">潛水證照</h3>
            <span class="h-px flex-1 bg-line"></span>
            <span class="text-[10px] tracking-[0.2em] text-ink-3">CERTIFICATIONS</span>
          </div>
          <ul class="mb-14 flex flex-wrap gap-3">
            <li
              v-for="cert in diving.certs"
              :key="cert.agency + cert.name"
              class="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-sm border border-line-soft bg-card px-4 py-3 text-sm"
            >
              <span
                class="rounded-sm border px-1.5 py-0.5 text-[10px] font-bold tracking-widest"
                :class="agencies[cert.agency].badge"
                :title="agencies[cert.agency].full"
              >{{ cert.agency }}</span>
              <span class="font-semibold text-ink">{{ cert.name }}</span>
              <span class="text-xs text-ink-3">{{ cert.level }}</span>
            </li>
          </ul>

          <!-- 潛點照片 -->
          <div id="spots" class="section-head mb-6 flex items-center gap-4">
            <h3 class="font-serif text-lg font-semibold text-ink">去過的潛點</h3>
            <span class="h-px flex-1 bg-line"></span>
            <span class="text-[10px] tracking-[0.2em] text-ink-3">DIVE SITES</span>
          </div>
          <SpotGallery :spots="diving.spots" :featured-file="featuredSpotFile">
            <!-- 主視覺旁：潛水故事、數字（由資料計算） -->
            <template #aside>
              <div class="flex flex-col gap-5">
                <article class="flex-1 bg-card p-6 md:p-7">
                  <p class="eyebrow">MY STORY</p>
                  <p class="mt-1 text-xs text-ink-3">印象最深的一次潛水</p>
                  <h3 class="mt-4 font-serif text-lg font-semibold leading-relaxed text-ink">{{ diving.story.title }}</h3>
                  <p class="mt-3 text-sm leading-7 text-ink-2">{{ diving.story.body }}</p>
                </article>
                <div class="print-avoid grid grid-cols-2 bg-accent text-ink">
                  <a href="#spots" class="p-5 transition hover:brightness-105">
                    <span class="font-serif text-4xl font-semibold">{{ diving.spots.length }}</span>
                    <span class="ml-1 text-sm">個潛點</span>
                  </a>
                  <a href="#diving" class="border-l border-ink/15 p-5 transition hover:brightness-105">
                    <span class="font-serif text-4xl font-semibold">{{ diving.certs.length }}</span>
                    <span class="ml-1 text-sm">張證照</span>
                  </a>
                </div>
              </div>
            </template>
          </SpotGallery>
        </div>
      </section>

      <!-- 相關連結 -->
      <section id="links" class="py-16 md:py-24">
        <div class="mx-auto max-w-6xl px-5 md:px-8">
          <header class="section-head mb-10">
            <p class="eyebrow">04 / LINKS</p>
            <h2 class="mt-2 font-serif text-3xl font-semibold tracking-wide text-ink md:text-4xl">相關連結</h2>
          </header>

          <ol class="border-t border-line">
            <li v-for="(link, i) in links" :key="link.href" class="border-b border-line-soft">
              <a
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener noreferrer' : undefined"
                class="no-print-url group grid grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-4 px-2 py-5 transition hover:bg-hover md:px-3"
              >
                <span class="text-xs font-bold text-brand">{{ String(i + 1).padStart(2, '0') }}</span>
                <span>
                  <span class="block font-semibold text-ink group-hover:text-brand">{{ link.label }}</span>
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

    <footer class="border-t border-line bg-section py-9">
      <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 md:flex-row md:items-center md:px-8">
        <p class="font-serif font-semibold text-brand">{{ student.name }} <span class="text-xs tracking-[0.2em]">{{ student.nameEn.toUpperCase() }}</span></p>
        <p class="text-xs text-ink-3">© {{ currentYear }} {{ student.name }}｜{{ student.school }} {{ student.department }}</p>
      </div>
    </footer>

    <BackToTop />
  </div>
</template>
