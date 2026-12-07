<!-- 潛點照片（便當格）：第一個潛點放大成 2×2，其他 1×1；最後一格可放額外內容（slot）。
     點照片放大，可用方向鍵切換、Esc 關閉；照片檔不存在時顯示佔位框 -->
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
  <div class="grid grid-flow-dense auto-rows-[minmax(170px,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
    <figure
      v-for="(spot, i) in items"
      :key="spot.file"
      class="group relative overflow-hidden rounded-2xl border border-line-soft bg-section"
      :class="i === 0 ? 'col-span-2 row-span-2' : i === items.length - 1 ? 'max-lg:col-span-2' : ''"
    >
      <button
        v-if="spot.src"
        type="button"
        class="absolute inset-0 block h-full w-full cursor-zoom-in"
        :aria-label="`放大 ${spot.country} ${spot.site} 的照片`"
        @click="open(spot.file)"
      >
        <img
          :src="spot.src"
          :alt="`${spot.country} ${spot.site}${spot.caption ? '：' + spot.caption : ''}`"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </button>
      <div v-else class="absolute inset-0 flex items-center justify-center text-sm text-ink-3">照片準備中</div>

      <!-- 潛點名稱：淺色標籤貼在左下角 -->
      <figcaption class="pointer-events-none absolute bottom-2.5 left-2.5 rounded-lg bg-card/90 px-2.5 py-1 backdrop-blur-sm">
        <span class="block text-[11px] leading-tight text-ink-3">{{ spot.country }}</span>
        <span class="block text-sm font-semibold leading-tight text-ink">{{ spot.site }}</span>
      </figcaption>
    </figure>

    <!-- 額外的格子（例如潛水故事），排在照片之後 -->
    <slot />
  </div>

  <Teleport to="body">
    <div
      v-if="active"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click.self="close"
    >
      <button type="button" class="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1.5 text-white hover:bg-white/25" aria-label="關閉" @click="close">✕</button>
      <button
        v-if="ready.length > 1"
        type="button"
        class="absolute left-2 rounded-full bg-white/15 px-3 py-2 text-2xl text-white hover:bg-white/25 md:left-6"
        aria-label="上一張"
        @click="step(-1)"
      >‹</button>
      <figure class="max-w-4xl">
        <img :src="active.src" :alt="`${active.country} ${active.site}`" class="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl" />
        <figcaption class="mt-3 text-center text-sm text-white/85">
          {{ active.country }} {{ active.site }}<template v-if="active.caption">｜{{ active.caption }}</template>
        </figcaption>
      </figure>
      <button
        v-if="ready.length > 1"
        type="button"
        class="absolute right-2 rounded-full bg-white/15 px-3 py-2 text-2xl text-white hover:bg-white/25 md:right-6"
        aria-label="下一張"
        @click="step(1)"
      >›</button>
    </div>
  </Teleport>
</template>
