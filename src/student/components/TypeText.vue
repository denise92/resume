<!-- 打字機效果：文字逐字出現，最後一個字後面有閃爍游標，打完游標閃一下就消失。
     - 每個字先佔好位置（只是透明），打字過程中區塊高度不變，下方內容不會被推動
     - 螢幕閱讀器讀隱藏的完整句子；列印與「減少動態效果」時直接顯示全文
     - trigger：load = 頁面載入就開始；view = 捲進畫面才開始 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    segments: { text: string; class?: string }[]
    speed?: number // 每個字的毫秒數
    delay?: number // 開始前等待的毫秒數
    trigger?: 'load' | 'view'
  }>(),
  { speed: 60, delay: 0, trigger: 'load' },
)

const chars = computed(() =>
  props.segments.flatMap((seg) => Array.from(seg.text).map((ch) => ({ ch, cls: seg.class }))),
)
const fullText = computed(() => props.segments.map((s) => s.text).join(''))

const root = ref<HTMLElement>()
const count = ref(0)
const typing = ref(false)
const showCaret = ref(false)

let timer: number | undefined
let observer: IntersectionObserver | undefined

const finish = () => {
  count.value = chars.value.length
  typing.value = false
}

const start = () => {
  showCaret.value = true
  typing.value = true
  timer = window.setTimeout(function tick() {
    count.value++
    if (count.value < chars.value.length) {
      timer = window.setTimeout(tick, props.speed)
      return
    }
    typing.value = false
    // 打完後游標再閃約 1.6 秒就收起
    timer = window.setTimeout(() => (showCaret.value = false), 1600)
  }, props.delay)
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) return finish()

  if (props.trigger === 'load') return start()

  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return
      observer?.disconnect()
      start()
    },
    { threshold: 0.4 },
  )
  if (root.value) observer.observe(root.value)
})

onUnmounted(() => {
  window.clearTimeout(timer)
  observer?.disconnect()
})

// 游標掛在最後一個已出現的字後面；還沒出現任何字時掛在第一個字前面
const caretIndex = computed(() => (count.value === 0 ? 0 : count.value - 1))
</script>

<template>
  <span ref="root">
    <span class="sr-only">{{ fullText }}</span>
    <span aria-hidden="true"
      ><span
        v-for="(c, i) in chars"
        :key="i"
        class="tw-char"
        :class="[
          c.cls,
          { 'tw-pending': i >= count },
          showCaret && i === caretIndex ? (count === 0 ? 'tw-caret tw-caret-start' : 'tw-caret') : '',
          { 'tw-caret-solid': typing },
        ]"
        >{{ c.ch }}</span
      ></span
    >
  </span>
</template>
