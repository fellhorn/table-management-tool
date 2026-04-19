import type { IOptimizer } from './IOptimizer'
import { GreedyOptimizer } from './GreedyOptimizer'

// Replace the returned implementation to swap in a different optimizer (e.g. WASM).
export function createOptimizer(): IOptimizer {
  return new GreedyOptimizer()
}
