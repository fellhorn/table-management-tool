import type { Family, Table, Assignment } from '../types'

export interface IOptimizer {
  /**
   * Compute a table assignment for every family.
   * - All families must be placed.
   * - Families are never split.
   * - Table capacities must not be exceeded.
   * @throws OptimizerError if no feasible assignment exists.
   */
  optimize(families: Family[], tables: Table[]): Promise<Assignment[]>
}

export class OptimizerError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'OptimizerError'
  }
}
