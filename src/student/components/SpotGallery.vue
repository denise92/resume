<!-- 潛點照片牆：一個潛點一張照片。手機 1 欄、平板 2 欄、桌機 3 欄
     點圖放大，可用方向鍵切換、Esc 關閉；照片檔不存在時顯示佔位框 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { photoSrc, type DiveSpot } from '../data'

const props = defineProps<{ spots: DiveSpot[] }>()

const items = computed(() => props.spots.map((s) => ({ ...s, src: photoSrc(s.file) })))
// 燈箱只切換已放入照片的潛點
const ready = computed(() => items.value.filter((s): s is typeof s & { src: string } => !!s.src))

const activeIndex = ref<number | null>(null)
const active = computed(() => (activeIndex.value === null ? null : ready.value[activeIndex.value]))

const open = (file: string) => (activeIndex.value = ready.value.findIndex((s) => s.file === file))
const close = () => (activeIndex.value = null)
const step = (delta: number) => {
  if (activeIndex.value === null) return
  const n = ready.value.length
  activeIndex.value = (activeIndex.value + delta + n) % n
}

const onKey = (e: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <figure
      v-for="spot in items"
      :key="spot.file"
      class="group overflow-hidden rounded-2xl border border-cyan-900/50 bg-slate-900/60"
    >
      <div class="relative aspect-[4/3] overflow-hidden">
        <button
          v-if="spot.src"
          type="button"
          class="block h-full w-full cursor-zoom-in"
          :aria-label="`放大 ${spot.country} ${spot.site} 的照片`"
          @click="open(spot.file)"
        >
          <img
            :src="spot.src"
            :alt="`${spot.country} ${spot.site}${spot.caption ? '：' + spot.caption : ''}`"
            loading="lazy"
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </button>
        <div
          v-else
          class="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-cyan-950/50 to-slate-950/70 text-cyan-700"
        >
          <span class="text-4xl">🐠</span>
          <span class="text-sm">照片準備中</span>
        </div>

        <!-- 潛點名稱疊在照片下緣 -->
        <div class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-4 pb-3 pt-10">
          <p class="text-xs text-slate-300">📍 {{ spot.country }}</p>
          <p class="text-lg font-bold text-white">{{ spot.site }}</p>
        </div>
      </div>
      <figcaption v-if="spot.caption" class="px-4 py-3 text-sm text-slate-300">{{ spot.caption }}</figcaption>
    </figure>
  </div>

  <Teleport to="body">
    <div
      v-if="active"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click.self="close"
    >
      <button type="button" class="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1.5 text-white hover:bg-white/20" aria-label="關閉" @click="close">✕</button>
      <button
        v-if="ready.length > 1"
        type="button"
        class="absolute left-2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20 md:left-6"
        aria-label="上一張"
        @click="step(-1)"
      >‹</button>
      <figure class="max-w-4xl">
        <img :src="active.src" :alt="`${active.country} ${active.site}`" class="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl" />
        <figcaption class="mt-3 text-center text-sm text-slate-300">
          📍 {{ active.country }} {{ active.site }}<template v-if="active.caption">｜{{ active.caption }}</template>
        </figcaption>
      </figure>
      <button
        v-if="ready.length > 1"
        type="button"
        class="absolute right-2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20 md:right-6"
        aria-label="下一張"
        @click="step(1)"
      >›</button>
    </div>
  </Teleport>
</template>
