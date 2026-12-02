<script setup lang="ts">
import { ref } from 'vue'
import { student } from '../data'

const isMenuOpen = ref(false)
const navItems = [
  { href: '#about', label: '關於我' },
  { href: '#experience', label: '工作經歷' },
  { href: '#diving', label: '潛水' },
  { href: '#spots', label: '潛點照片' },
  { href: '#links', label: '相關連結' },
]
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-cyan-900/60 bg-slate-950/70 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      <a href="#top" class="flex items-center gap-2 font-bold text-white transition hover:text-cyan-300">
        <span class="h-2.5 w-2.5 rounded-full bg-cyan-400"></span>
        {{ student.name }}
      </a>

      <nav class="hidden items-center gap-6 text-sm text-slate-300 md:flex">
        <a v-for="item in navItems" :key="item.href" :href="item.href" class="transition hover:text-cyan-300">
          {{ item.label }}
        </a>
      </nav>

      <button
        type="button"
        class="p-2 text-slate-300 hover:text-white md:hidden"
        :aria-expanded="isMenuOpen"
        aria-label="開啟選單"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="text-xl">☰</span>
      </button>
    </div>

    <div v-if="isMenuOpen" class="space-y-3 border-b border-cyan-900/60 bg-slate-950/95 px-6 py-4 text-sm md:hidden">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        class="block py-1 text-slate-300 hover:text-cyan-300"
        @click="isMenuOpen = false"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>
