import type { Family, Table, Assignment } from '../types'
import type { IOptimizer } from './IOptimizer'
import { OptimizerError } from './IOptimizer'

function median(ages: number[]): number {
  if (ages.length === 0) return 0
  const sorted = [...ages].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid]
}

export class GreedyOptimizer implements IOptimizer {
  async optimize(families: Family[], tables: Table[]): Promise<Assignment[]> {
    // Sort families largest-first so hard-to-fit families are placed early
    const sorted = [...families].sort((a, b) => b.size - a.size)

    // Track used seats per table
    const usedSeats = new Map<string, number>(tables.map(t => [t.id, 0]))
    // Track representative ages of families assigned to each table
    const tableAges = new Map<string, number[]>(tables.map(t => [t.id, []]))

    const assignments: Assignment[] = []

    for (const family of sorted) {
      const familyAge = median(family.kidAges)

      // Collect tables with enough remaining capacity
      const candidates = tables.filter(
        t => (usedSeats.get(t.id) ?? 0) + family.size <= t.capacity,
      )

      if (candidates.length === 0) {
        throw new OptimizerError(
          `Cannot place family "${family.name}" (size ${family.size}): no table has enough remaining capacity.`,
        )
      }

      // Score each candidate: avg absolute age difference from already-assigned families
      let bestTable = candidates[0]
      let bestScore = Infinity
      let bestRemaining = Infinity

      for (const table of candidates) {
        const ages = tableAges.get(table.id) ?? []
        let score: number
        if (ages.length === 0) {
          score = 0
        } else {
          const totalDiff = ages.reduce((sum, a) => sum + Math.abs(familyAge - a), 0)
          score = totalDiff / ages.length
        }
        const remaining = table.capacity - (usedSeats.get(table.id) ?? 0)

        // Lower score wins; tiebreak by tightest fit (smallest remaining)
        if (score < bestScore || (score === bestScore && remaining < bestRemaining)) {
          bestScore = score
          bestTable = table
          bestRemaining = remaining
        }
      }

      // Assign
      assignments.push({ familyId: family.id, tableId: bestTable.id })
      usedSeats.set(bestTable.id, (usedSeats.get(bestTable.id) ?? 0) + family.size)
      tableAges.get(bestTable.id)!.push(familyAge)
    }

    return assignments
  }
}
