<script setup lang="ts">
import { ref } from 'vue'
import { student } from '../data'

const isMenuOpen = ref(false)
const navItems = [
  { href: '#about', label: '關於我' },
  { href: '#experience', label: '工作經歷' },
  { href: '#diving', label: '潛水興趣' },
  { href: '#links', label: '相關連結' },
]

// 開啟瀏覽器列印對話框，可選「另存為 PDF」
const printPage = () => {
  isMenuOpen.value = false
  window.print()
}
</script>

<template>
  <header data-print="hide" class="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-page/85 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <a href="#top" class="flex items-center gap-2 font-bold text-ink transition hover:text-brand">
        <span class="h-2.5 w-2.5 rounded-full bg-brand"></span>
        {{ student.name }}
      </a>

      <nav class="hidden items-center gap-6 text-sm text-ink-2 md:flex">
        <a v-for="item in navItems" :key="item.href" :href="item.href" class="transition hover:text-brand">
          {{ item.label }}
        </a>
        <button
          type="button"
          class="rounded-lg border border-brand px-3 py-1.5 font-medium text-brand transition hover:bg-hover"
          @click="printPage"
        >
          下載 PDF
        </button>
      </nav>

      <button
        type="button"
        class="p-2 text-ink-2 hover:text-ink md:hidden"
        :aria-expanded="isMenuOpen"
        aria-label="開啟選單"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="text-xl">☰</span>
      </button>
    </div>

    <div v-if="isMenuOpen" class="space-y-1 border-b border-line-soft bg-card px-4 py-3 text-sm md:hidden">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        class="block rounded-lg px-2 py-2 text-ink-2 hover:bg-hover hover:text-brand"
        @click="isMenuOpen = false"
      >
        {{ item.label }}
      </a>
      <button type="button" class="block w-full rounded-lg px-2 py-2 text-left font-medium text-brand hover:bg-hover" @click="printPage">
        下載 PDF
      </button>
    </div>
  </header>
</template>
