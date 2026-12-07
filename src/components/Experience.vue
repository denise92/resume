<!-- src/components/Experience.vue：履歷頁的工作經歷。資料在 src/data/experience.ts（與空大頁共用） -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { jobs, siteDescription, type Job, type JobSite } from '../data/experience'

// 定義燈箱 Modal 狀態
interface HistoryProject {
  title: string
  period: string
  description: string
  image: string
}

const selectedImage = ref<HistoryProject | null>(null)

const openSite = (job: Job, site: JobSite) => {
  selectedImage.value = {
    title: site.modalTitle,
    period: `${job.start} - ${job.end}`,
    description: siteDescription(job, site),
    image: site.image,
  }
}

const closeModal = () => {
  selectedImage.value = null
}

// 按 Esc 關閉網站預覽
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedImage.value) closeModal()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

// 時間軸圓點與日期顏色
const dotClass: Record<Job['tone'], string> = {
  latest: 'bg-sky-500',
  recent: 'bg-slate-600',
  early: 'bg-slate-700',
  earliest: 'bg-slate-800',
}
const tagBorder = { sky: 'border-sky-500/20', emerald: 'border-emerald-500/20' } as const
</script>
<template>
  <section class="py-20 bg-slate-950 text-white px-6 border-t border-slate-900">
    <div class="max-w-4xl mx-auto">
      <div class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold border-l-4 border-sky-500 pl-4 mb-2">
          工作經歷
        </h2>
      </div>

      <div class="space-y-12 border-l-2 border-slate-800 pl-6 ml-2">
        <div v-for="job in jobs" :key="job.company + job.start" class="relative">
          <span class="absolute -left-7.75 top-1.5 w-4 h-4 rounded-full border-4 border-slate-950" :class="dotClass[job.tone]"></span>
          <div class="text-xs font-semibold mb-1" :class="job.tone === 'latest' ? 'text-sky-400' : 'text-slate-400'">
            {{ job.start }} ～ {{ job.end }} ({{ job.duration }})
          </div>
          <h3 class="text-xl font-bold text-white">{{ job.title }} ｜ {{ job.company }}</h3>

          <p class="text-slate-300 text-sm mt-2 leading-relaxed mb-4">{{ job.summary }}</p>

          <ul v-if="job.bullets" class="list-disc list-inside text-slate-300 text-sm mb-4 space-y-1.5 leading-relaxed">
            <li v-for="b in job.bullets" :key="b.label"><strong class="text-white">{{ b.label }}</strong>：{{ b.text }}</li>
          </ul>

          <div :class="job.sites.length > 1 ? 'grid sm:grid-cols-2 gap-3' : ''">
            <div
              v-for="site in job.sites"
              :key="site.name"
              class="bg-slate-900/80 border border-slate-800 rounded-xl p-4 hover:border-sky-500/50 transition cursor-pointer group flex items-center gap-4"
              @click="openSite(job, site)"
            >
              <img data-print="hide" :src="site.image" :alt="site.name" class="w-24 h-16 object-cover rounded-lg border border-slate-800 group-hover:scale-105 transition" />
              <div>
                <span v-if="site.url" class="text-xs text-sky-400 font-semibold">{{ site.closed ? '(closed) ' : '' }}{{ site.url }}</span>
                <h4 class="text-sm font-bold text-white" :class="site.url ? 'mt-0.5' : ''">{{ site.name }}</h4>
              </div>
            </div>
          </div>

          <!-- 技術棧標籤 -->
          <div class="flex flex-wrap gap-2 mt-4 text-xs">
            <span
              v-for="tag in job.tags"
              :key="tag.label"
              class="bg-slate-900 text-slate-300 px-3 py-1 rounded-lg border"
              :class="tag.accent ? tagBorder[tag.accent] : 'border-slate-700'"
            >{{ tag.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 圖片放大燈箱 Modal -->
    <div
      v-if="selectedImage"
      class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
      @click="closeModal"
    >
      <div
        class="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative cursor-default"
        @click.stop
      >
        <div class="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 class="font-bold text-lg text-white">{{ selectedImage.title }}</h3>
          <button
            class="text-slate-400 hover:text-white text-xl font-bold px-3 py-1 rounded-lg bg-slate-800 cursor-pointer"
            @click="closeModal"
          >
            ✕
          </button>
        </div>
        <div class="p-6 bg-slate-950 flex justify-center">
          <img :src="selectedImage.image" :alt="selectedImage.title" class="max-h-[60vh] object-contain rounded-lg" />
        </div>
        <div class="p-6">
          <p class="text-slate-300 text-sm mb-2"><strong class="text-white">維運期間：</strong>{{ selectedImage.period }}</p>
          <p class="text-slate-400 text-sm leading-relaxed">{{ selectedImage.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
