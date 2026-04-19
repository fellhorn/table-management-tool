<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  used: number
  total: number
}>()

const pct = computed(() => (props.total > 0 ? Math.min(100, (props.used / props.total) * 100) : 0))

const color = computed(() => {
  if (pct.value >= 100) return '#e74c3c'
  if (pct.value >= 80) return '#f39c12'
  return '#27ae60'
})
</script>

<template>
  <div class="capacity-bar">
    <div class="capacity-bar__track">
      <div
        class="capacity-bar__fill"
        :style="{ width: pct + '%', background: color }"
      />
    </div>
    <span class="capacity-bar__label" :style="{ color }">
      {{ props.used }} / {{ props.total }}
    </span>
  </div>
</template>

<style scoped>
.capacity-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.capacity-bar__track {
  flex: 1;
  height: 6px;
  background: var(--color-border);
  border-radius: 99px;
  overflow: hidden;
}

.capacity-bar__fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.25s ease, background 0.25s ease;
}

.capacity-bar__label {
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  transition: color 0.25s ease;
}
</style>
