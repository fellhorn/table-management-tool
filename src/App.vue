<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTables } from './composables/useTables'
import { useFamilies } from './composables/useFamilies'
import TableSetupPanel from './components/setup/TableSetupPanel.vue'
import FamilyCsvImport from './components/import/FamilyCsvImport.vue'
import SeatingBoard from './components/seating/SeatingBoard.vue'

type Tab = 'setup' | 'import' | 'seat'

const activeTab = ref<Tab>('setup')

const { tables, addTable, removeTable, updateTable, clearTables } = useTables()
const { families, parseErrors, loadCSV, clearFamilies } = useFamilies()

function onConfirmImport() {
  activeTab.value = 'seat'
}

const tabs: { key: Tab; label: string }[] = [
  { key: 'setup', label: '1. Tables' },
  { key: 'import', label: '2. Families' },
  { key: 'seat', label: '3. Seating' },
]

const canGoToImport = computed(() => tables.value.length > 0)
const canGoToSeat = computed(() => families.value.length > 0)
</script>

<template>
  <div class="app">
    <header class="app-header">
      <div class="app-header__inner">
        <h1 class="app-header__title">Table Tool</h1>
        <nav class="app-header__nav">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            class="tab-btn"
            :class="{ 'tab-btn--active': activeTab === tab.key }"
            :disabled="
              (tab.key === 'import' && !canGoToImport) ||
              (tab.key === 'seat' && !canGoToSeat)
            "
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </nav>
      </div>
    </header>

    <main class="app-main">
      <TableSetupPanel
        v-show="activeTab === 'setup'"
        :tables="tables"
        @add-table="addTable"
        @remove-table="removeTable"
        @update-table="updateTable"
        @clear-tables="() => { clearTables(); clearFamilies() }"
      />

      <FamilyCsvImport
        v-show="activeTab === 'import'"
        :families="families"
        :parse-errors="parseErrors"
        @load-c-s-v="loadCSV"
        @confirm="onConfirmImport"
      />

      <SeatingBoard
        v-show="activeTab === 'seat'"
        :families="families"
        :tables="tables"
      />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.app-header__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 56px;
}

.app-header__title {
  font-size: 1.15rem;
  font-weight: 700;
  white-space: nowrap;
  margin: 0;
}

.app-header__nav {
  display: flex;
  gap: 0.25rem;
}

.tab-btn {
  padding: 0.35rem 1rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--color-muted);
  transition: background 0.15s, color 0.15s;
}

.tab-btn:hover:not(:disabled) {
  background: var(--color-primary-faint);
  color: var(--color-primary);
}

.tab-btn--active {
  background: var(--color-primary-faint);
  color: var(--color-primary);
  font-weight: 600;
}

.tab-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.app-main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 1.5rem;
}
</style>
