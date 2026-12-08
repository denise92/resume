// v-reveal：元素捲進畫面時淡入上移（只播一次）。
// 用法：v-reveal 或 v-reveal="i"（i 為順序，每格晚 80ms，最多晚 8 格）。
// 沒有 JS、瀏覽器不支援、或使用者開了「減少動態效果」時，不加任何隱藏狀態，內容直接顯示。
import type { Directive } from 'vue'

const canAnimate =
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observer = canAnimate
  ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
  : null

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    if (!observer) return
    el.classList.add('reveal')
    if (value) el.style.setProperty('--reveal-delay', `${Math.min(value, 8) * 80}ms`)
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
