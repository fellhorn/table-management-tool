<script setup lang="ts">
import type { Family } from '../../types'

const props = defineProps<{
  family: Family
  overflow?: boolean
}>()

function ageDisplay(ages: number[]): string {
  if (ages.length === 0) return 'no kids'
  if (ages.length === 1) return `age ${ages[0]}`
  const min = Math.min(...ages)
  const max = Math.max(...ages)
  return min === max ? `age ${min}` : `ages ${min}–${max}`
}
</script>

<template>
  <div class="chip" :class="{ 'chip--overflow': props.overflow }" title="Drag to move">
    <span class="chip__handle">⠿</span>
    <div class="chip__info">
      <span class="chip__name">{{ props.family.name }}</span>
      <span class="chip__meta">
        {{ props.family.size }} {{ props.family.size === 1 ? 'person' : 'people' }} ·
        {{ ageDisplay(props.family.kidAges) }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.chip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--color-chip-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 0.45rem 0.65rem;
  cursor: grab;
  user-select: none;
  transition: box-shadow 0.15s, border-color 0.15s;
}

.chip:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  border-color: var(--color-primary);
}

.chip--overflow {
  border-color: #e74c3c;
  background: #fff3f3;
}

.chip__handle {
  color: var(--color-muted);
  font-size: 1.1rem;
  line-height: 1;
  cursor: grab;
}

.chip__info {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.chip__name {
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chip__meta {
  font-size: 0.75rem;
  color: var(--color-muted);
  white-space: nowrap;
}
</style>
