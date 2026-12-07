<!-- 空大頁的工作經歷（淺色版）：資料與履歷共用 src/data/experience.ts -->
<script setup lang="ts">
import { jobs } from '../../data/experience'
</script>

<template>
  <ol class="space-y-4">
    <li
      v-for="job in jobs"
      :key="job.company + job.start"
      class="grid gap-x-6 gap-y-2 rounded-2xl border border-line-soft bg-card p-5 sm:p-6 lg:grid-cols-[170px_minmax(0,1fr)]"
    >
      <!-- 左：期間 -->
      <div class="text-sm">
        <p class="font-semibold text-ink">{{ job.start }} ～ {{ job.end }}</p>
        <p class="text-ink-3">{{ job.duration }}</p>
      </div>

      <!-- 右：職稱、說明、網站、技術 -->
      <div>
        <h3 class="text-lg font-bold text-ink">
          {{ job.title }}<span class="font-normal text-ink-3"> ｜ </span><span class="text-brand">{{ job.company }}</span>
        </h3>
        <p class="mt-1.5 text-sm leading-relaxed text-ink-2">{{ job.summary }}</p>

        <ul v-if="job.bullets" class="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-2">
          <li v-for="b in job.bullets" :key="b.label" class="flex gap-2">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-soft"></span>
            <span><strong class="font-semibold text-ink">{{ b.label }}</strong>：{{ b.text }}</span>
          </li>
        </ul>

        <!-- 經手網站：還在營運的做成連結；已關閉的只標示名稱 -->
        <div class="mt-3 flex flex-wrap gap-2 text-sm">
          <template v-for="site in job.sites" :key="site.name">
            <a
              v-if="site.url && !site.closed"
              :href="site.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-lg border border-brand-soft/60 bg-hover px-2.5 py-1 font-medium text-brand transition hover:border-brand hover:text-brand-hover"
            >{{ site.name }} <span aria-hidden="true">↗</span></a>
            <span v-else class="inline-flex items-center gap-1 rounded-lg border border-line-soft bg-muted px-2.5 py-1 text-ink-2">
              {{ site.name }}<span v-if="site.closed" class="text-xs text-ink-3">（已關站）</span>
            </span>
          </template>
        </div>

        <div class="mt-3 flex flex-wrap gap-1.5 text-xs">
          <span v-for="tag in job.tags" :key="tag.label" class="rounded-md bg-section px-2 py-0.5 text-brand-pressed">{{ tag.label }}</span>
        </div>
      </div>
    </li>
  </ol>
</template>
