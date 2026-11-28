<script setup>
// <Icon name="Calculator" /> — renders a Lucide icon by name. Only the icons listed in
// src/icons.js are bundled, so data files can refer to icons by plain string names.
import { computed } from 'vue'
import { ICONS } from '../icons'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
  stroke: { type: [Number, String], default: 2 },
})
const comp = computed(() => ICONS[props.name] || ICONS.FileText)
</script>

<template>
  <component :is="comp" :size="size" :stroke-width="stroke" class="icon" aria-hidden="true" />
</template>

<style scoped>
.icon { flex: none; display: inline-block; vertical-align: -0.18em; }
</style>
