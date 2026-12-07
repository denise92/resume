<!-- src/student/StudentApp.vue：國立空中大學 自我介紹頁（淺綠色系、便當格版型） -->
<script setup lang="ts">
import { student, work, study, diving, links, agencies, photoSrc, featuredSpotFile } from './data'
import NavBar from './components/NavBar.vue'
import SpotGallery from './components/SpotGallery.vue'
import StudentExperience from './components/StudentExperience.vue'
import BackToTop from './components/BackToTop.vue'
import TodoText from './components/TodoText.vue'

const currentYear = new Date().getFullYear()

// 首屏大圖：取 spots 裡指定的潛點
const featured = diving.spots.find((s) => s.file === featuredSpotFile)
const featuredSrc = featured ? photoSrc(featured.file) : undefined

// 開啟瀏覽器列印對話框，可選「另存為 PDF」
const printPage = () => window.print()

// 列印時在連結下方印出完整網址
const absUrl = (href: string) => new URL(href, window.location.href).href
</script>

<template>
  <div id="top" class="min-h-screen bg-page font-sans text-ink selection:bg-brand-soft selection:text-white">
    <NavBar />

    <main class="mx-auto max-w-6xl space-y-20 px-4 pb-20 pt-24 sm:px-6">
      <!-- 首屏便當格：名片、大照片、數字、工作、學習 -->
      <section id="about" class="scroll-mt-24">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <!-- 名片 -->
          <div class="tile flex flex-col justify-between gap-6 rounded-3xl border border-line-soft bg-card p-6 sm:col-span-2 sm:p-8 lg:row-span-2">
            <div class="flex items-center gap-4">
              <img :src="student.profileImg" :alt="student.name" class="h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24" />
              <div>
                <p class="text-sm font-medium text-brand">{{ student.school }}</p>
                <p class="text-sm text-ink-2">{{ student.department }}</p>
              </div>
            </div>
            <div>
              <h1 class="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                {{ student.name }}
                <span class="text-xl font-normal text-ink-3 sm:text-2xl">{{ student.nameEn }}</span>
              </h1>
              <dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt class="text-ink-3">學號</dt>
                <dd class="font-semibold tracking-wide text-ink"><TodoText :value="student.studentId" label="學號" /></dd>
                <dt class="text-ink-3">狀態</dt>
                <dd class="text-ink-2">{{ student.status }}</dd>
              </dl>
            </div>
            <div data-print="hide" class="flex flex-wrap gap-2">
              <a href="#diving" class="rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-hover active:bg-brand-pressed">
                看我的潛水紀錄
              </a>
              <button
                type="button"
                class="rounded-xl border border-brand px-4 py-2 text-sm font-medium text-brand transition hover:bg-hover"
                @click="printPage"
              >
                下載 PDF
              </button>
            </div>
          </div>

          <!-- 大照片 -->
          <figure v-if="featuredSrc && featured" class="tile relative min-h-72 overflow-hidden rounded-3xl bg-section sm:col-span-2 lg:row-span-2">
            <img :src="featuredSrc" :alt="`${featured.country} ${featured.site}`" class="absolute inset-0 h-full w-full object-cover" />
            <figcaption class="absolute bottom-3 left-3 rounded-lg bg-card/90 px-3 py-1.5 text-sm backdrop-blur-sm">
              <span class="text-ink-3">{{ featured.country }}</span>
              <span class="ml-1 font-semibold text-ink">{{ featured.site }}</span>
            </figcaption>
          </figure>

          <!-- 數字：證照數、潛點數（由資料計算） -->
          <a href="#diving" class="tile flex flex-col justify-between rounded-3xl bg-accent p-6 text-ink transition hover:brightness-105">
            <span class="text-sm font-medium">潛水證照</span>
            <span><span class="text-5xl font-bold">{{ diving.certs.length }}</span><span class="ml-1 text-lg">張</span></span>
          </a>
          <a href="#spots" class="tile flex flex-col justify-between rounded-3xl bg-section p-6 text-brand-pressed transition hover:bg-hover">
            <span class="text-sm font-medium">去過的潛點</span>
            <span><span class="text-5xl font-bold">{{ diving.spots.length }}</span><span class="ml-1 text-lg">個</span></span>
          </a>

          <!-- 學習 -->
          <div class="tile rounded-3xl border border-line-soft bg-card p-6 sm:col-span-2">
            <p class="text-sm font-medium text-brand">學習</p>
            <p class="mt-2 leading-relaxed text-ink-2">{{ study.summary }}</p>
          </div>

          <!-- 工作 -->
          <div class="tile rounded-3xl border border-line-soft bg-card p-6 sm:col-span-2">
            <p class="text-sm font-medium text-brand">工作｜{{ work.title }}</p>
            <p class="mt-2 leading-relaxed text-ink-2">{{ work.summary }}</p>
          </div>

          <!-- 潛水一句話 -->
          <blockquote class="tile flex items-center rounded-3xl bg-brand p-6 text-lg leading-relaxed text-white sm:col-span-2">
            {{ diving.intro }}
          </blockquote>
        </div>
      </section>

      <!-- 工作經歷 -->
      <section id="experience" class="scroll-mt-24">
        <header class="section-head mb-6">
          <p class="text-sm font-semibold tracking-widest text-brand">EXPERIENCE</p>
          <h2 class="mt-1 text-3xl font-bold text-ink">工作經歷</h2>
        </header>
        <StudentExperience />
      </section>

      <!-- 潛水興趣 -->
      <section id="diving" class="scroll-mt-24">
        <header class="section-head mb-6">
          <p class="text-sm font-semibold tracking-widest text-brand">DIVING</p>
          <h2 class="mt-1 text-3xl font-bold text-ink">潛水興趣</h2>
        </header>

        <h3 class="mb-3 text-lg font-semibold text-ink">潛水證照</h3>
        <div class="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          <div v-for="cert in diving.certs" :key="cert.agency + cert.name" class="tile rounded-2xl border border-line-soft bg-card p-5">
            <span
              class="inline-block rounded-md border px-2 py-0.5 text-xs font-bold tracking-widest"
              :class="agencies[cert.agency].badge"
              :title="agencies[cert.agency].full"
            >{{ cert.agency }}</span>
            <p class="mt-3 font-bold text-ink">{{ cert.name }}</p>
            <p class="text-sm text-ink-3">{{ cert.level }}</p>
          </div>
        </div>

        <h3 id="spots" class="mb-3 scroll-mt-24 text-lg font-semibold text-ink">去過的潛點</h3>
        <SpotGallery :spots="diving.spots">
          <!-- 潛水故事：接在照片後面，填滿最後一排 -->
          <div class="tile col-span-2 flex flex-col justify-center rounded-2xl border border-line-soft bg-warning-bg p-5 lg:col-span-3">
            <p class="text-sm font-medium text-ink-3">印象最深的一次潛水</p>
            <p class="mt-1 font-bold text-ink">{{ diving.story.title }}</p>
            <p class="mt-2 text-sm leading-relaxed text-ink-2">{{ diving.story.body }}</p>
          </div>
        </SpotGallery>
      </section>

      <!-- 相關連結 -->
      <section id="links" class="scroll-mt-24">
        <header class="section-head mb-6">
          <p class="text-sm font-semibold tracking-widest text-brand">LINKS</p>
          <h2 class="mt-1 text-3xl font-bold text-ink">相關連結</h2>
        </header>
        <div class="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="tile group flex flex-col justify-between gap-6 rounded-2xl border border-line-soft bg-card p-5 transition hover:border-brand-soft hover:bg-hover"
          >
            <span class="text-xl text-ink-3 transition group-hover:text-brand" aria-hidden="true">{{ link.external ? '↗' : '→' }}</span>
            <span>
              <span class="block font-semibold text-ink group-hover:text-brand">{{ link.label }}</span>
              <span class="block text-sm text-ink-3">{{ link.desc }}</span>
              <span class="print-url hidden break-all text-xs text-ink-3">{{ absUrl(link.href) }}</span>
            </span>
          </a>
        </div>
      </section>
    </main>

    <footer class="border-t border-line-soft py-8 text-center text-xs text-ink-3">
      <p>© {{ currentYear }} {{ student.name }}｜{{ student.school }} {{ student.department }}</p>
    </footer>

    <BackToTop />
  </div>
</template>
