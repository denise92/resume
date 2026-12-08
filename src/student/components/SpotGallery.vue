<!-- 潛點照片：指定的潛點放大當主視覺（旁邊放 aside 插槽），其他潛點排成 4:3 照片網格，最後可接額外格子（預設插槽）。
     點照片放大，可用方向鍵切換、Esc 關閉；照片檔不存在時顯示佔位框 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { photoSrc, type DiveSpot } from '../data'
import { vReveal } from '../reveal'

const props = defineProps<{ spots: DiveSpot[]; featuredFile?: string }>()

const items = computed(() => props.spots.map((s) => ({ ...s, src: photoSrc(s.file) })))
const featured = computed(() => items.value.find((s) => s.file === props.featuredFile))
const others = computed(() => items.value.filter((s) => s !== featured.value))

// 燈箱只切換已放入照片的潛點，順序：主視覺在前，其他照片依序
const ready = computed(() =>
  [featured.value, ...others.value].filter((s): s is NonNullable<typeof s> & { src: string } => !!s?.src),
)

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
  <!-- 主視覺 + 旁欄 -->
  <div v-if="featured" class="mb-10 grid gap-6 sm:grid-cols-[1.35fr_0.65fr] md:gap-8">
    <figure v-reveal class="min-w-0">
      <button
        v-if="featured.src"
        type="button"
        class="group block w-full cursor-zoom-in overflow-hidden bg-section transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/15"
        :aria-label="`放大 ${featured.country} ${featured.site} 的照片`"
        @click="open(featured.file)"
      >
        <img
          :src="featured.src"
          :alt="`${featured.country} ${featured.site}${featured.caption ? '：' + featured.caption : ''}`"
          class="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </button>
      <div v-else class="flex aspect-[4/3] items-center justify-center bg-section text-sm text-ink-3">照片準備中</div>
      <figcaption class="mt-4">
        <p class="text-[10px] font-bold tracking-[0.2em] text-brand">{{ featured.countryEn }}</p>
        <p class="mt-1 font-serif text-xl font-semibold text-ink">{{ featured.country }} {{ featured.site }}</p>
      </figcaption>
    </figure>

    <slot name="aside" />
  </div>

  <!-- 其他潛點 -->
  <div class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6">
    <figure v-for="(spot, i) in others" :key="spot.file" v-reveal="i % 3" class="min-w-0">
      <button
        v-if="spot.src"
        type="button"
        class="group block w-full cursor-zoom-in overflow-hidden bg-section transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/15"
        :aria-label="`放大 ${spot.country} ${spot.site} 的照片`"
        @click="open(spot.file)"
      >
        <img
          :src="spot.src"
          :alt="`${spot.country} ${spot.site}${spot.caption ? '：' + spot.caption : ''}`"
          loading="lazy"
          class="block aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </button>
      <div v-else class="flex aspect-[4/3] items-center justify-center bg-section text-sm text-ink-3">照片準備中</div>
      <figcaption class="mt-3">
        <p class="text-[10px] font-bold tracking-[0.2em] text-brand">{{ spot.countryEn }}</p>
        <p class="mt-1 font-serif text-sm font-semibold text-ink md:text-base">{{ spot.country }} {{ spot.site }}</p>
      </figcaption>
    </figure>

    <!-- 額外的格子（例如潛水證照），排在照片之後補滿最後一排 -->
    <slot />
  </div>

  <Teleport to="body">
    <div
      v-if="active"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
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
        <img :src="active.src" :alt="`${active.country} ${active.site}`" class="max-h-[80vh] w-auto object-contain shadow-2xl" />
        <figcaption class="mt-3 text-center text-sm text-white/85">
          {{ active.country }} {{ active.site }}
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
