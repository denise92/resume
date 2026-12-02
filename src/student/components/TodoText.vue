<!-- 內容為空時顯示醒目的「待補」，避免漏填就上線 -->
<script setup lang="ts">
defineProps<{ value: string; label?: string }>()
</script>

<template>
  <template v-if="value">{{ value }}</template>
  <span
    v-else
    class="inline-block rounded border border-dashed border-amber-400/70 bg-amber-400/10 px-2 text-amber-300 text-[0.85em] font-normal"
  >待補{{ label ? `：${label}` : '' }}</span>
</template>
