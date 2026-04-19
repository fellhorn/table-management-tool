<script setup lang="ts">
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import type { TableWithFamilies, Family } from '../../types'
import FamilyChip from './FamilyChip.vue'
import CapacityBar from '../shared/CapacityBar.vue'

const props = defineProps<{
  table: TableWithFamilies
}>()

const emit = defineEmits<{
  change: [families: Family[]]
}>()

const isOverCapacity = computed(() => props.table.usedSeats > props.table.capacity)

function onUpdate(families: Family[]) {
  emit('change', families)
}
</script>

<template>
  <div class="card" :class="{ 'card--over': isOverCapacity }">
    <div class="card__header">
      <span class="card__name">{{ props.table.name }}</span>
      <CapacityBar :used="props.table.usedSeats" :total="props.table.capacity" />
    </div>

    <div v-if="isOverCapacity" class="card__warning">
      Over capacity — please move {{ props.table.usedSeats - props.table.capacity }} person(s) away
    </div>

    <VueDraggable
      :model-value="props.table.families"
      group="families"
      class="card__list"
      :class="{ 'card__list--empty': !props.table.families.length }"
      item-key="id"
      @update:model-value="onUpdate"
    >
      <template #item="{ element }">
        <FamilyChip :family="element" :overflow="isOverCapacity" />
      </template>
    </VueDraggable>
  </div>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: border-color 0.2s;
}

.card--over {
  border-color: #e74c3c;
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.card__name {
  font-weight: 700;
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card__warning {
  font-size: 0.78rem;
  color: #e74c3c;
  background: #fff3f3;
  border-radius: 4px;
  padding: 0.2rem 0.5rem;
}

.card__list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-height: 48px;
}

.card__list--empty::after {
  content: 'Drop families here';
  color: var(--color-muted);
  font-size: 0.82rem;
  font-style: italic;
  padding: 0.5rem 0;
  display: block;
  text-align: center;
}
</style>
