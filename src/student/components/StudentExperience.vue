<!-- 空大頁的工作經歷：時間軸，近期詳列、早期濃縮。
     資料與履歷共用 src/data/experience.ts，這裡讀精簡版 brief / briefBullets -->
<script setup lang="ts">
import { computed } from 'vue'
import { jobs, type Job } from '../../data/experience'

// 近期（tone 為 latest / recent）詳列，其餘濃縮成一行
const isRecent = (job: Job) => job.tone === 'latest' || job.tone === 'recent'

const groups = computed(() => [
  { key: 'recent', label: '近期經歷', en: 'RECENT', items: jobs.filter(isRecent) },
  { key: 'earlier', label: '早期經歷', en: 'EARLIER', items: jobs.filter((j) => !isRecent(j)) },
])
</script>

<template>
  <div class="space-y-10">
    <section v-for="group in groups" :key="group.key">
      <p class="section-head mb-5 flex items-baseline gap-3">
        <span class="font-serif text-lg font-semibold text-ink">{{ group.label }}</span>
        <span class="text-[10px] font-bold tracking-[0.2em] text-brand">{{ group.en }}</span>
      </p>

      <ol>
        <li v-for="(job, i) in group.items" :key="job.company + job.start" class="flex">
          <!-- 桌機：左側期間 -->
          <div class="hidden w-36 shrink-0 pr-5 text-right text-xs leading-relaxed sm:block" :class="group.key === 'recent' ? 'pt-0.5' : ''">
            <p class="font-semibold" :class="group.key === 'recent' ? 'text-brand' : 'text-ink-2'">{{ job.start }} ～ {{ job.end }}</p>
            <p class="text-ink-3">{{ job.duration }}</p>
          </div>

          <!-- 時間軸：直線＋節點（近期大而深，早期小而淺） -->
          <div class="relative w-5 shrink-0" aria-hidden="true">
            <span
              class="absolute left-1/2 w-px -translate-x-1/2 bg-brand-soft/70"
              :class="[i === 0 ? 'top-2' : 'top-0', i === group.items.length - 1 ? 'h-2' : 'bottom-0']"
            ></span>
            <span
              v-if="group.key === 'recent'"
              class="absolute left-1/2 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-brand ring-4 ring-section"
            ></span>
            <span v-else class="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-soft ring-4 ring-section"></span>
          </div>

          <!-- 近期：完整內容 -->
          <article v-if="group.key === 'recent'" class="min-w-0 flex-1 pb-9 pl-4 sm:pl-6">
            <p class="text-xs font-semibold text-brand sm:hidden">{{ job.start }} ～ {{ job.end }}<span class="ml-2 font-normal text-ink-3">{{ job.duration }}</span></p>
            <p class="mt-1 text-xs text-ink-3 sm:mt-0">{{ job.title }}</p>
            <h3 class="mt-1 font-serif text-lg font-semibold text-ink md:text-xl">{{ job.company }}</h3>
            <p class="mt-3 text-sm leading-7 text-ink-2">{{ job.brief }}</p>

            <dl v-if="job.briefBullets" class="mt-4 grid gap-x-8 gap-y-3 bg-card p-5 sm:grid-cols-2">
              <div v-for="b in job.briefBullets" :key="b.label">
                <dt class="text-xs font-semibold text-brand">{{ b.label }}</dt>
                <dd class="mt-1 text-xs leading-6 text-ink-2">{{ b.text }}</dd>
              </div>
            </dl>

            <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <template v-for="site in job.sites" :key="site.name">
                <a
                  v-if="site.url && !site.closed"
                  :href="site.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-brand underline-offset-4 transition hover:text-brand-hover hover:underline"
                >{{ site.name }} <span aria-hidden="true">↗&#xFE0E;</span></a>
                <span v-else class="text-ink-3">
                  {{ site.name }}<span v-if="site.closed" class="ml-1.5 rounded-sm bg-muted px-1.5 py-0.5 text-[10px]">已關站</span>
                </span>
              </template>
              <span v-for="tag in job.tags" :key="tag.label" class="rounded-sm bg-card px-2 py-0.5 text-[11px] font-medium text-brand-hover">{{ tag.label }}</span>
            </div>
          </article>

          <!-- 早期：濃縮成一段 -->
          <article v-else class="min-w-0 flex-1 pb-6 pl-4 sm:pl-6">
            <p class="text-xs text-ink-3 sm:hidden">{{ job.start }} ～ {{ job.end }}（{{ job.duration }}）</p>
            <p class="text-sm">
              <span class="font-semibold text-ink">{{ job.company }}</span>
              <span class="text-ink-3">｜{{ job.title }}</span>
            </p>
            <p class="mt-1 text-sm leading-7 text-ink-2">{{ job.brief }}</p>
            <p v-if="job.sites.length" class="text-xs leading-6 text-ink-3">
              網站：<template v-for="(site, k) in job.sites" :key="site.name"
                ><template v-if="k">、</template
                ><a
                  v-if="site.url && !site.closed"
                  :href="site.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium text-brand hover:text-brand-hover hover:underline"
                >{{ site.name }} ↗&#xFE0E;</a
                ><span v-else>{{ site.name }}<span v-if="site.closed" class="ml-1 rounded-sm bg-muted px-1 py-px text-[10px]">已關站</span></span></template
              >
            </p>
          </article>
        </li>
      </ol>
    </section>
  </div>
</template>
