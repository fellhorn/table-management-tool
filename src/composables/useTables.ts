import { ref, watch } from 'vue'
import { nanoid } from 'nanoid'
import type { Table } from '../types'

const STORAGE_KEY = 'table-tool:tables:v1'

function loadFromStorage(): Table[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Table[]
  } catch {
    return []
  }
}

const tables = ref<Table[]>(loadFromStorage())

watch(
  tables,
  (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  },
  { deep: true },
)

export function useTables() {
  function addTable() {
    const n = tables.value.length + 1
    tables.value.push({ id: nanoid(), name: `Table ${n}`, capacity: 8 })
  }

  function removeTable(id: string) {
    tables.value = tables.value.filter(t => t.id !== id)
  }

  function updateTable(id: string, patch: Partial<Omit<Table, 'id'>>) {
    const t = tables.value.find(t => t.id === id)
    if (t) Object.assign(t, patch)
  }

  function clearTables() {
    tables.value = []
  }

  return { tables, addTable, removeTable, updateTable, clearTables }
}
