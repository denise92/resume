<!-- 空大頁的工作經歷（雜誌式清單）：資料與履歷共用 src/data/experience.ts -->
<script setup lang="ts">
import { jobs } from '../../data/experience'
</script>

<template>
  <ol class="divide-y divide-line-soft border-t-2 border-brand">
    <li
      v-for="job in jobs"
      :key="job.company + job.start"
      class="grid gap-x-10 gap-y-4 py-7 sm:grid-cols-[150px_minmax(0,1fr)] md:grid-cols-[190px_minmax(0,1fr)] md:py-9"
    >
      <!-- 左：期間與年資 -->
      <div class="text-xs leading-relaxed">
        <p class="font-semibold text-brand">{{ job.start }} ～ {{ job.end }}</p>
        <p class="mt-1 text-ink-2">{{ job.duration }}</p>
      </div>

      <!-- 右：職稱、公司、說明、條列、網站、技術 -->
      <div class="min-w-0">
        <p class="text-xs text-ink-3">{{ job.title }}</p>
        <h3 class="mt-1 font-serif text-lg font-semibold text-ink md:text-xl">{{ job.company }}</h3>
        <p class="mt-3 text-sm leading-7 text-ink-2">{{ job.summary }}</p>

        <dl v-if="job.bullets" class="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div v-for="(b, i) in job.bullets" :key="b.label">
            <dt class="text-xs font-semibold text-brand">{{ String(i + 1).padStart(2, '0') }} / {{ b.label }}</dt>
            <dd class="mt-1 text-xs leading-6 text-ink-2">{{ b.text }}</dd>
          </div>
        </dl>

        <!-- 經手網站：還在營運的做成連結；已關閉的只標示名稱 -->
        <div class="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line-soft pt-4 text-xs">
          <span class="text-[10px] font-semibold tracking-[0.15em] text-ink-3">WEBSITE</span>
          <template v-for="site in job.sites" :key="site.name">
            <a
              v-if="site.url && !site.closed"
              :href="site.url"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-brand underline-offset-4 transition hover:text-brand-hover hover:underline"
            >{{ site.name }} <span aria-hidden="true">↗&#xFE0E;</span></a>
            <span v-else class="text-ink-3">
              {{ site.name }}<span v-if="site.closed" class="ml-1.5 rounded-sm bg-muted px-1.5 py-0.5 text-[10px] text-ink-3">已關站</span>
            </span>
          </template>
        </div>

        <div class="mt-3 flex flex-wrap gap-1.5">
          <span v-for="tag in job.tags" :key="tag.label" class="rounded-sm bg-section px-2.5 py-1 text-[11px] font-medium text-brand-hover">{{ tag.label }}</span>
        </div>
      </div>
    </li>
  </ol>
</template>
