<!-- src/student/StudentApp.vue：國立空中大學 自我介紹頁 -->
<script setup lang="ts">
import { student, work, study, diving, photos, links, agencies } from './data'
import NavBar from './components/NavBar.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import TodoText from './components/TodoText.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <!-- 背景由淺到深，往下捲就像往下潛 -->
  <div id="top" class="min-h-screen bg-gradient-to-b from-sky-950 via-slate-950 to-[#020617] font-sans text-slate-100 selection:bg-cyan-500 selection:text-white">
    <NavBar />

    <!-- Hero：姓名、學號、學校 -->
    <section class="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-6 pb-16 pt-28">
      <img :src="student.coverImg" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-sky-950/60 via-slate-950/70 to-sky-950"></div>

      <div class="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <img
          :src="student.profileImg"
          :alt="student.name"
          class="mb-6 h-28 w-28 rounded-full border-2 border-cyan-300/60 object-cover shadow-2xl md:h-36 md:w-36"
        />
        <p class="mb-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm text-cyan-200">
          {{ student.school }} ｜ {{ student.department }}
        </p>
        <h1 class="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
          {{ student.name }}
          <span class="text-2xl font-normal text-slate-300 md:text-3xl">({{ student.nameEn }})</span>
        </h1>
        <p class="mb-8 text-lg text-slate-200 md:text-xl">
          學號：<TodoText :value="student.studentId" label="學號" />
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a href="#diving" class="rounded-xl bg-cyan-600 px-6 py-3 font-medium text-white shadow-lg shadow-cyan-950/50 transition hover:bg-cyan-500">
            🤿 看我的潛水紀錄
          </a>
          <a href="#links" class="rounded-xl border border-slate-600 bg-slate-900/60 px-6 py-3 font-medium text-slate-200 transition hover:bg-slate-800">
            🔗 相關連結
          </a>
        </div>
      </div>
    </section>

    <main class="mx-auto max-w-5xl space-y-24 px-6 py-20">
      <!-- 關於我：工作與學習，簡短帶過 -->
      <section id="about" class="scroll-mt-24">
        <h2 class="mb-8 border-l-4 border-cyan-400 pl-4 text-2xl font-bold md:text-3xl">關於我</h2>
        <div class="grid gap-6 md:grid-cols-2">
          <div class="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-6">
            <h3 class="mb-2 font-semibold text-cyan-300">💼 工作：{{ work.title }}</h3>
            <p class="leading-relaxed text-slate-300">{{ work.summary }}</p>
          </div>
          <div class="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-6">
            <h3 class="mb-2 font-semibold text-cyan-300">📚 學習：{{ student.department }}</h3>
            <p class="leading-relaxed text-slate-300">{{ study.summary }}</p>
            <p class="mt-2 text-sm text-slate-400">{{ student.status }}</p>
          </div>
        </div>
      </section>

      <!-- 潛水：主要篇幅 -->
      <section id="diving" class="scroll-mt-24">
        <h2 class="mb-4 border-l-4 border-cyan-400 pl-4 text-2xl font-bold md:text-3xl">潛水</h2>
        <p class="mb-8 max-w-3xl text-lg leading-relaxed text-slate-300">{{ diving.intro }}</p>

        <h3 class="mb-4 text-xl font-semibold text-white">潛水證照</h3>
        <div class="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div
            v-for="cert in diving.certs"
            :key="cert.agency + cert.name"
            class="rounded-2xl border border-cyan-900/60 bg-cyan-950/30 p-5"
          >
            <div class="mb-3 flex items-center justify-between">
              <span
                class="rounded-md border px-2.5 py-0.5 text-xs font-bold tracking-widest"
                :class="agencies[cert.agency].badge"
                :title="agencies[cert.agency].full"
              >{{ cert.agency }}</span>
              <span class="text-xl" aria-hidden="true">🤿</span>
            </div>
            <p class="font-bold text-white">{{ cert.name }}</p>
            <p class="text-sm text-cyan-300">{{ cert.level }}</p>
          </div>
        </div>

        <h3 class="mb-4 text-xl font-semibold text-white">去過的潛點</h3>
        <ul class="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <li
            v-for="spot in diving.spots"
            :key="spot.country"
            class="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 text-center"
          >
            <p class="text-sm text-slate-400">📍 {{ spot.country }}</p>
            <p class="font-semibold text-cyan-200">{{ spot.site }}</p>
          </li>
        </ul>

        <h3 class="mb-4 text-xl font-semibold text-white">印象最深的一次</h3>
        <div class="max-w-3xl rounded-2xl border-l-4 border-amber-400/70 bg-slate-900/60 p-6">
          <p class="mb-2 font-semibold text-amber-200">🌊 {{ diving.story.title }}</p>
          <p class="leading-relaxed text-slate-300">{{ diving.story.body }}</p>
        </div>
      </section>

      <!-- 水下照片 -->
      <section id="photos" class="scroll-mt-24">
        <h2 class="mb-8 border-l-4 border-cyan-400 pl-4 text-2xl font-bold md:text-3xl">水下照片</h2>
        <PhotoGallery :photos="photos" />
      </section>

      <!-- 相關連結 -->
      <section id="links" class="scroll-mt-24">
        <h2 class="mb-8 border-l-4 border-cyan-400 pl-4 text-2xl font-bold md:text-3xl">相關連結</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="group flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 p-5 transition hover:border-cyan-400/60 hover:bg-slate-900"
          >
            <span>
              <span class="block font-semibold text-white group-hover:text-cyan-300">{{ link.label }}</span>
              <span class="block text-sm text-slate-400">{{ link.desc }}</span>
            </span>
            <span class="text-xl text-slate-500 group-hover:text-cyan-300">{{ link.external ? '↗' : '→' }}</span>
          </a>
        </div>
      </section>
    </main>

    <footer class="border-t border-slate-900 py-8 text-center text-xs text-slate-500">
      <p>© {{ currentYear }} {{ student.name }}｜{{ student.school }} {{ student.department }}</p>
    </footer>
  </div>
</template>
