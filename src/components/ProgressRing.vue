<script setup>
defineProps({ value: { type: Number, default: 0 }, size: { type: Number, default: 64 }, stroke: { type: Number, default: 7 }, color: { type: String, default: 'var(--brand)' } })
</script>

<template>
  <div class="ring" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <circle :cx="size / 2" :cy="size / 2" :r="(size - stroke) / 2" fill="none" stroke="var(--bg-2)" :stroke-width="stroke" />
      <circle :cx="size / 2" :cy="size / 2" :r="(size - stroke) / 2" fill="none" :stroke="color" :stroke-width="stroke"
              stroke-linecap="round"
              :stroke-dasharray="Math.PI * (size - stroke)"
              :stroke-dashoffset="Math.PI * (size - stroke) * (1 - Math.min(1, value))"
              :transform="`rotate(-90 ${size / 2} ${size / 2})`" style="transition: stroke-dashoffset 0.6s ease" />
    </svg>
    <div class="ring-label"><slot /></div>
  </div>
</template>

<style scoped>
.ring { position: relative; flex: none; }
.ring-label { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; font-size: 0.85rem; text-align: center; line-height: 1.1; }
</style>
