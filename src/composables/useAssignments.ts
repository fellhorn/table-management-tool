import { ref, computed, watch } from 'vue'
import type { Ref } from 'vue'
import type { Family, Table, TableWithFamilies } from '../types'
import { createOptimizer } from '../optimizer'
import { OptimizerError } from '../optimizer/IOptimizer'

// Module-level reactive state so it persists across composable calls
const tableData = ref<Record<string, Family[]>>({})
const unassigned = ref<Family[]>([])
const optimizerError = ref<string | null>(null)
const isOptimizing = ref(false)

export function useAssignments(families: Ref<Family[]>, tables: Ref<Table[]>) {
  const optimizer = createOptimizer()

  // Ensure tableData has an entry for every table
  watch(
    tables,
    (newTables) => {
      const next: Record<string, Family[]> = {}
      for (const t of newTables) {
        next[t.id] = tableData.value[t.id] ?? []
      }
      tableData.value = next
    },
    { immediate: true },
  )

  // When a new family list is loaded, reset all to unassigned
  watch(families, (newFamilies) => {
    tableData.value = Object.fromEntries(tables.value.map((t) => [t.id, []]))
    unassigned.value = [...newFamilies]
    optimizerError.value = null
  })

  async function runOptimizer() {
    optimizerError.value = null
    isOptimizing.value = true
    try {
      const result = await optimizer.optimize(families.value, tables.value)
      const familyMap = new Map(families.value.map((f) => [f.id, f]))
      const next: Record<string, Family[]> = Object.fromEntries(
        tables.value.map((t) => [t.id, []]),
      )
      const assignedIds = new Set<string>()
      for (const a of result) {
        const f = familyMap.get(a.familyId)
        if (f) {
          next[a.tableId].push(f)
          assignedIds.add(f.id)
        }
      }
      tableData.value = next
      unassigned.value = families.value.filter((f) => !assignedIds.has(f.id))
    } catch (e) {
      optimizerError.value =
        e instanceof OptimizerError ? e.message : 'An unexpected error occurred during optimization.'
      tableData.value = Object.fromEntries(tables.value.map((t) => [t.id, []]))
      unassigned.value = [...families.value]
    } finally {
      isOptimizing.value = false
    }
  }

  function clearAssignments() {
    tableData.value = Object.fromEntries(tables.value.map((t) => [t.id, []]))
    unassigned.value = [...families.value]
    optimizerError.value = null
  }

  const tablesWithFamilies = computed<TableWithFamilies[]>(() =>
    tables.value.map((table) => {
      const assigned = tableData.value[table.id] ?? []
      return {
        ...table,
        families: assigned,
        usedSeats: assigned.reduce((s, f) => s + f.size, 0),
      }
    }),
  )

  return {
    tableData,
    unassigned,
    tablesWithFamilies,
    optimizerError,
    isOptimizing,
    runOptimizer,
    clearAssignments,
  }
}
