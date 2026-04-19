<script setup lang="ts">
import type { Table } from '../../types'
import TableSetupRow from './TableSetupRow.vue'

const props = defineProps<{
  tables: Table[]
}>()

const emit = defineEmits<{
  addTable: []
  removeTable: [id: string]
  updateTable: [id: string, patch: Partial<Omit<Table, 'id'>>]
  clearTables: []
}>()

const totalSeats = computed(() => props.tables.reduce((s, t) => s + t.capacity, 0))

import { computed } from 'vue'
</script>

<template>
  <div class="setup-panel">
    <div class="setup-panel__header">
      <h2>Table Setup</h2>
      <span v-if="props.tables.length" class="total-hint">
        {{ props.tables.length }} tables · {{ totalSeats }} total seats
      </span>
    </div>

    <p v-if="!props.tables.length" class="empty-hint">
      No tables yet. Add your first table below.
    </p>

    <div class="table-list">
      <TableSetupRow
        v-for="table in props.tables"
        :key="table.id"
        :table="table"
        @update="(patch) => emit('updateTable', table.id, patch)"
        @remove="emit('removeTable', table.id)"
      />
    </div>

    <div class="actions">
      <button class="btn btn--primary" @click="emit('addTable')">+ Add table</button>
      <button
        v-if="props.tables.length"
        class="btn btn--ghost btn--danger"
        @click="emit('clearTables')"
      >
        Clear all
      </button>
    </div>
  </div>
</template>

<style scoped>
.setup-panel {
  max-width: 540px;
}

.setup-panel__header {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.total-hint {
  font-size: 0.85rem;
  color: var(--color-muted);
}

.empty-hint {
  color: var(--color-muted);
  font-style: italic;
  margin-bottom: 1rem;
}

.table-list {
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  gap: 0.75rem;
}
</style>
