import { ref } from 'vue'
import type { Family } from '../types'
import { parseCSV } from '../utils/csvParser'

const families = ref<Family[]>([])
const parseErrors = ref<string[]>([])

export function useFamilies() {
  async function loadCSV(file: File) {
    const result = await parseCSV(file)
    families.value = result.families
    parseErrors.value = result.errors
  }

  function clearFamilies() {
    families.value = []
    parseErrors.value = []
  }

  return { families, parseErrors, loadCSV, clearFamilies }
}
