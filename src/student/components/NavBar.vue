<script setup lang="ts">
import { ref } from 'vue'
import { student } from '../data'

const isMenuOpen = ref(false)
const navItems = [
  { href: '#about', label: '關於我' },
  { href: '#project', label: '個人專案' },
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
  <header data-print="hide" class="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-card/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
      <a href="#top" class="flex items-baseline gap-2 transition hover:text-brand">
        <span class="font-serif text-lg font-semibold text-ink">{{ student.name }}</span>
        <span class="text-[10px] font-semibold tracking-[0.2em] text-brand">{{ student.nameEn.toUpperCase() }}</span>
      </a>

      <nav class="hidden items-center gap-7 text-[13px] font-medium text-ink-2 lg:flex">
        <a v-for="item in navItems" :key="item.href" :href="item.href" class="transition hover:text-brand">
          {{ item.label }}
        </a>
        <button
          type="button"
          class="rounded-md bg-brand px-4 py-2 font-semibold text-white transition hover:bg-brand-hover active:bg-brand-pressed"
          @click="printPage"
        >
          下載 PDF
        </button>
      </nav>

      <button
        type="button"
        class="p-2 text-ink-2 hover:text-ink lg:hidden"
        :aria-expanded="isMenuOpen"
        aria-label="開啟選單"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="text-xl">☰</span>
      </button>
    </div>

    <div v-if="isMenuOpen" class="border-t border-line-soft bg-card px-5 py-2 text-sm lg:hidden">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        class="block border-b border-line-soft py-3 text-ink-2 hover:text-brand"
        @click="isMenuOpen = false"
      >
        {{ item.label }}
      </a>
      <button type="button" class="block w-full py-3 text-left font-semibold text-brand" @click="printPage">
        下載 PDF
      </button>
    </div>
  </header>
</template>
