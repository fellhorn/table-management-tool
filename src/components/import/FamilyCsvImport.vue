<script setup lang="ts">
import { ref } from 'vue'
import type { Family } from '../../types'

const props = defineProps<{
  families: Family[]
  parseErrors: string[]
}>()

const emit = defineEmits<{
  loadCSV: [file: File]
  confirm: []
}>()

const isDragOver = ref(false)

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) emit('loadCSV', file)
}

function onDrop(e: DragEvent) {
  isDragOver.value = false
  const file = e.dataTransfer?.files?.[0]
  if (file) emit('loadCSV', file)
}

function ageRange(ages: number[]): string {
  if (ages.length === 0) return '—'
  const min = Math.min(...ages)
  const max = Math.max(...ages)
  return min === max ? String(min) : `${min}–${max}`
}
</script>

<template>
  <div class="import-view">
    <h2>Import Families</h2>
    <p class="hint">
      Upload a CSV file with columns: <code>name</code>, <code>size</code>, <code>kid_ages</code><br />
      Example: <code>Smith family,4,"3,7,10"</code>
    </p>

    <label
      class="drop-zone"
      :class="{ 'drop-zone--over': isDragOver }"
      @dragover.prevent="isDragOver = true"
      @dragleave="isDragOver = false"
      @drop.prevent="onDrop"
    >
      <span class="drop-zone__icon">📄</span>
      <span>Drop CSV here or <u>click to browse</u></span>
      <input type="file" accept=".csv,text/csv" @change="onFileChange" />
    </label>

    <div v-if="parseErrors.length" class="errors">
      <strong>Parse errors:</strong>
      <ul>
        <li v-for="(err, i) in parseErrors" :key="i">{{ err }}</li>
      </ul>
    </div>

    <template v-if="props.families.length">
      <h3>Preview ({{ props.families.length }} families)</h3>
      <div class="table-wrapper">
        <table class="preview-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>People</th>
              <th>Kid ages</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in props.families" :key="f.id">
              <td>{{ f.name }}</td>
              <td class="center">{{ f.size }}</td>
              <td class="center">{{ ageRange(f.kidAges) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button class="btn btn--primary" @click="emit('confirm')">
        Use these families →
      </button>
    </template>
  </div>
</template>

<style scoped>
.import-view {
  max-width: 640px;
}

.hint {
  color: var(--color-muted);
  font-size: 0.875rem;
  margin-bottom: 1.25rem;
}

.drop-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  border: 2px dashed var(--color-border);
  border-radius: 8px;
  padding: 2rem;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
  margin-bottom: 1.25rem;
}

.drop-zone:hover,
.drop-zone--over {
  border-color: var(--color-primary);
  background: var(--color-primary-faint);
}

.drop-zone__icon {
  font-size: 2rem;
}

.drop-zone input[type='file'] {
  display: none;
}

.errors {
  background: #fff3f3;
  border: 1px solid #f5a5a5;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #c0392b;
}

.errors ul {
  margin: 0.25rem 0 0 1rem;
  padding: 0;
}

.table-wrapper {
  overflow-x: auto;
  margin-bottom: 1.25rem;
}

.preview-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.preview-table th,
.preview-table td {
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

.preview-table th {
  font-weight: 600;
  background: var(--color-surface);
}

.center {
  text-align: center;
}
</style>
