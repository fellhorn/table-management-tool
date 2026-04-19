<script setup lang="ts">
import { VueDraggable } from 'vue-draggable-plus'
import type { Family } from '../../types'
import FamilyChip from './FamilyChip.vue'

const props = defineProps<{
  families: Family[]
}>()

const emit = defineEmits<{
  change: [families: Family[]]
}>()

// Local mutable list driven by parent; updates propagated back on drag end
function onUpdate(families: Family[]) {
  emit('change', families)
}
</script>

<template>
  <div class="pool">
    <h3 class="pool__title">
      Unassigned
      <span class="pool__count">{{ props.families.length }}</span>
    </h3>
    <VueDraggable
      :model-value="props.families"
      group="families"
      class="pool__list"
      :class="{ 'pool__list--empty': !props.families.length }"
      item-key="id"
      @update:model-value="onUpdate"
    >
      <template #item="{ element }">
        <FamilyChip :family="element" />
      </template>
    </VueDraggable>
  </div>
</template>

<style scoped>
.pool {
  background: var(--color-surface);
  border: 2px dashed var(--color-border);
  border-radius: 10px;
  padding: 0.75rem;
}

.pool__title {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.pool__count {
  background: var(--color-primary);
  color: #fff;
  border-radius: 99px;
  font-size: 0.75rem;
  padding: 0.1em 0.5em;
  font-weight: 700;
}

.pool__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  min-height: 48px;
}

.pool__list--empty::after {
  content: 'All families are assigned';
  color: var(--color-muted);
  font-size: 0.82rem;
  font-style: italic;
  padding: 0.5rem 0;
}
</style>
