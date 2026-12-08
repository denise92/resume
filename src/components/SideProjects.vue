<!-- src/components/SideProjects.vue -->
<script setup lang="ts">
import { nouHelper } from '../data/nouHelper'
</script>

<template>
  <section class="py-20 bg-slate-900 text-white px-6">
    <div class="max-w-5xl mx-auto">
      <!-- 區塊標題 -->
      <div class="mb-12">
        <h2 class="text-2xl md:text-3xl font-bold border-l-4 border-sky-500 pl-4 mb-2">
          學歷與個人專案
        </h2>
      </div>

      <div class="space-y-8">
        <div class="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/80 hover:border-sky-500/50 transition">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h3 class="text-xl font-bold text-white flex items-center gap-2">
              <img 
                src="@/assets/images/nou-logo.webp" 
                alt="國立空中大學" 
                class="mr-1 p-2 bg-white text-emerald-400 rounded-xl w-12 h-12 object-contain"
              />
              國立空中大學 ｜ 管理與資訊學系 
              
            </h3>
            <span class="text-xs bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full border border-sky-500/20 w-fit">
              持續進修中
            </span>
          </div>
          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            在學中，預計 2029 年畢業
          </p>
          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            將系統分析、資料庫設計與軟體工程課程直接應用在下方的個人專案。
          </p>

        </div>

        <!-- 語言能力 -->
        <div class="bg-slate-800/80 px-8 py-5 rounded-2xl border border-slate-700/80">
          <p class="text-slate-300 text-sm md:text-base">
            <strong class="text-white">語言能力</strong>　英文：略懂　｜　日文：略懂
          </p>
        </div>

        <!-- 💻 個人專案列表 (Side Projects)：內容在 src/data/nouHelper.ts，與空大自我介紹頁共用 -->
        <div class="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/80 hover:border-sky-500/50 transition">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h3 class="text-xl font-bold text-white flex items-center gap-2">
              <img 
                :src="nouHelper.logo" 
                :alt="nouHelper.name" 
                class="mr-1 p-2 bg-emerald-500/20 text-emerald-400 rounded-xl w-12 h-12 object-contain"
              />
              <div class="flex flex-wrap items-center gap-1">
                {{ nouHelper.name }} 
                <a :href="nouHelper.url" target="_blank" class="text-xs text-sky-400 font-normal hover:underline">
                  ({{ nouHelper.host }} ↗)
                </a>
              </div>
            </h3>
            <span class="text-xs bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full border border-sky-500/20 w-fit">
              {{ nouHelper.status }}
            </span>
          </div>
          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            {{ nouHelper.intro }}
          </p>
          <ul class="list-disc list-inside text-slate-300 text-sm mb-6 space-y-1.5 leading-relaxed">
            <li v-for="f in nouHelper.features" :key="f.label"><strong class="text-white">{{ f.label }}</strong>：{{ f.text }}</li>
          </ul>
          <p class="text-slate-400 text-sm mb-6">{{ nouHelper.extras.map((e) => e.text).join('') }}</p>
          <div class="flex flex-wrap gap-2 text-xs">
            <span v-for="tag in nouHelper.tags" :key="tag" class="bg-slate-900 px-3 py-1.5 rounded-lg text-slate-300 border border-slate-700">{{ tag }}</span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>