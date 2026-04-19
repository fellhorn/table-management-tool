<script setup lang="ts">
import type { Table } from '../../types'

const props = defineProps<{ table: Table }>()

const emit = defineEmits<{
  update: [patch: Partial<Omit<Table, 'id'>>]
  remove: []
}>()
</script>

<template>
  <div class="table-row">
    <input
      class="input input--name"
      type="text"
      :value="props.table.name"
      placeholder="Table name"
      @input="emit('update', { name: ($event.target as HTMLInputElement).value })"
    />
    <label class="capacity-label">
      <span>Seats</span>
      <input
        class="input input--capacity"
        type="number"
        min="1"
        max="999"
        :value="props.table.capacity"
        @input="
          emit('update', {
            capacity: Math.max(1, parseInt(($event.target as HTMLInputElement).value) || 1),
          })
        "
      />
    </label>
    <button class="btn btn--ghost btn--danger" title="Remove table" @click="emit('remove')">
      ✕
    </button>
  </div>
</template>

<style scoped>
.table-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.input {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 0.375rem 0.625rem;
  font-size: 0.9rem;
  background: var(--color-surface);
  color: inherit;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.input--name {
  flex: 1;
}

.capacity-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  white-space: nowrap;
  color: var(--color-muted);
}

.input--capacity {
  width: 4rem;
  text-align: center;
}
</style>
