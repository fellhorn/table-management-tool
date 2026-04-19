<script setup lang="ts">
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import type { Family, Table } from '../../types'
import { useAssignments } from '../../composables/useAssignments'
import FamilyChip from './FamilyChip.vue'
import CapacityBar from '../shared/CapacityBar.vue'

const props = defineProps<{
  families: Family[]
  tables: Table[]
}>()

// Convert props to refs for the composable
const familiesRef = computed(() => props.families)
const tablesRef = computed(() => props.tables)

const {
  tableData,
  unassigned,
  tablesWithFamilies,
  optimizerError,
  isOptimizing,
  runOptimizer,
} = useAssignments(familiesRef, tablesRef)
</script>

<template>
  <div class="board">
    <div class="board__toolbar">
      <h2>Seating</h2>
      <div class="board__actions">
        <span v-if="!props.tables.length" class="hint">Set up tables first.</span>
        <span v-else-if="!props.families.length" class="hint">Import families first.</span>
        <button
          v-else
          class="btn btn--primary"
          :disabled="isOptimizing"
          @click="runOptimizer"
        >
          {{ isOptimizing ? 'Optimizing…' : '✨ Auto-assign' }}
        </button>
      </div>
    </div>

    <div v-if="optimizerError" class="error-banner">{{ optimizerError }}</div>

    <!-- Unassigned pool -->
    <div v-if="props.families.length" class="pool">
      <h3 class="pool__title">
        Unassigned
        <span class="pool__count">{{ unassigned.length }}</span>
      </h3>
      <VueDraggable
        v-model="unassigned"
        group="families"
        class="pool__list"
        :class="{ 'pool__list--empty': !unassigned.length }"
        :animation="150"
      >
        <FamilyChip v-for="f in unassigned" :key="f.id" :family="f" />
      </VueDraggable>
    </div>

    <!-- Tables grid -->
    <div v-if="tablesWithFamilies.length" class="tables-grid">
      <div
        v-for="table in tablesWithFamilies"
        :key="table.id"
        class="card"
        :class="{ 'card--over': table.usedSeats > table.capacity }"
      >
        <div class="card__header">
          <span class="card__name">{{ table.name }}</span>
          <CapacityBar :used="table.usedSeats" :total="table.capacity" />
        </div>

        <div v-if="table.usedSeats > table.capacity" class="card__warning">
          Over capacity — move {{ table.usedSeats - table.capacity }} person(s) away
        </div>

        <VueDraggable
          v-model="tableData[table.id]"
          group="families"
          class="card__list"
          :class="{ 'card__list--empty': !table.families.length }"
          :animation="150"
        >
          <FamilyChip
            v-for="f in tableData[table.id]"
            :key="f.id"
            :family="f"
            :overflow="table.usedSeats > table.capacity"
          />
        </VueDraggable>
      </div>
    </div>

    <p v-else-if="props.tables.length" class="empty-hint">
      Tables are ready. Import families and click Auto-assign to get started.
    </p>
  </div>
</template>

<style scoped>
.board {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.board__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.board__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.hint {
  font-size: 0.85rem;
  color: var(--color-muted);
  font-style: italic;
}

.error-banner {
  background: #fff3f3;
  border: 1px solid #f5a5a5;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: #c0392b;
  font-size: 0.9rem;
}

/* Unassigned pool */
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

/* Tables */
.tables-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}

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

.empty-hint {
  color: var(--color-muted);
  font-style: italic;
}
</style>
