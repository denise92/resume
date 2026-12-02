<!-- 水下照片牆：手機 1 欄、平板 2 欄、桌機 3 欄；點圖放大，可用方向鍵切換、Esc 關閉
     照片檔不存在時顯示佔位框，放入檔案後會自動換成照片 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { photoSrc, type Photo } from '../data'

const props = defineProps<{ photos: Photo[] }>()

const items = computed(() => props.photos.map((p) => ({ ...p, src: photoSrc(p.file) })))
// 燈箱只切換已放入的照片
const ready = computed(() => items.value.filter((p): p is typeof p & { src: string } => !!p.src))

const activeIndex = ref<number | null>(null)
const active = computed(() => (activeIndex.value === null ? null : ready.value[activeIndex.value]))

const open = (file: string) => (activeIndex.value = ready.value.findIndex((p) => p.file === file))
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
      v-for="(photo, i) in items"
      :key="photo.file"
      class="group overflow-hidden rounded-2xl border border-cyan-900/50 bg-slate-900/60"
    >
      <button
        v-if="photo.src"
        type="button"
        class="block w-full cursor-zoom-in overflow-hidden"
        :aria-label="`放大第 ${i + 1} 張照片`"
        @click="open(photo.file)"
      >
        <img
          :src="photo.src"
          :alt="photo.caption || `水下照片 ${i + 1}`"
          loading="lazy"
          class="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </button>
      <div
        v-else
        class="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 border-b border-dashed border-cyan-800/70 bg-gradient-to-b from-cyan-950/40 to-slate-950/60 text-cyan-700"
      >
        <span class="text-4xl">🐠</span>
        <span class="text-sm">照片準備中</span>
      </div>
      <figcaption v-if="photo.caption" class="px-4 py-3 text-sm text-slate-300">{{ photo.caption }}</figcaption>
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
        <img :src="active.src" :alt="active.caption || '水下照片'" class="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl" />
        <figcaption v-if="active.caption" class="mt-3 text-center text-sm text-slate-300">{{ active.caption }}</figcaption>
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
