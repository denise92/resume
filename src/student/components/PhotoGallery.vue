<!-- 水下照片牆：手機 1 欄、平板 2 欄、桌機 3 欄；點圖放大，可用方向鍵切換、Esc 關閉 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { Photo } from '../data'
import TodoText from './TodoText.vue'

const props = defineProps<{ photos: Photo[] }>()

const activeIndex = ref<number | null>(null)
const active = computed(() => (activeIndex.value === null ? null : props.photos[activeIndex.value]))

const open = (i: number) => (activeIndex.value = i)
const close = () => (activeIndex.value = null)
const step = (delta: number) => {
  if (activeIndex.value === null) return
  const n = props.photos.length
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
      v-for="(photo, i) in photos"
      :key="i"
      class="group overflow-hidden rounded-2xl border border-cyan-900/50 bg-slate-900/60"
    >
      <button type="button" class="block w-full cursor-zoom-in overflow-hidden" :aria-label="`放大第 ${i + 1} 張照片`" @click="open(i)">
        <img
          :src="photo.src"
          :alt="photo.caption || `水下照片 ${i + 1}`"
          loading="lazy"
          class="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </button>
      <figcaption class="px-4 py-3 text-sm text-slate-300">
        <TodoText :value="photo.caption" label="照片說明（地點、看到什麼）" />
      </figcaption>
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
        v-if="photos.length > 1"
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
        v-if="photos.length > 1"
        type="button"
        class="absolute right-2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white hover:bg-white/20 md:right-6"
        aria-label="下一張"
        @click="step(1)"
      >›</button>
    </div>
  </Teleport>
</template>
