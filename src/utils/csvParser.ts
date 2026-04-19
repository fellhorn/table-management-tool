import Papa from 'papaparse'
import { nanoid } from 'nanoid'
import type { Family } from '../types'

interface ParseResult {
  families: Family[]
  errors: string[]
}

export function parseCSV(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const families: Family[] = []
        const errors: string[] = []

        for (let i = 0; i < results.data.length; i++) {
          const row = results.data[i]
          const rowNum = i + 2 // 1-based, account for header row

          // Normalize keys to lowercase with underscores
          const normalized: Record<string, string> = {}
          for (const key of Object.keys(row)) {
            normalized[key.toLowerCase().replace(/\s+/g, '_')] = row[key]
          }

          const name = (normalized['name'] ?? '').trim()
          if (!name) {
            errors.push(`Row ${rowNum}: missing "name" field`)
            continue
          }

          const sizeRaw = normalized['size'] ?? normalized['people'] ?? normalized['num_people'] ?? ''
          const size = parseInt(sizeRaw, 10)
          if (isNaN(size) || size < 1) {
            errors.push(`Row ${rowNum}: "size" must be a positive integer (got "${sizeRaw}")`)
            continue
          }

          const agesRaw = normalized['kid_ages'] ?? normalized['kidages'] ?? normalized['ages'] ?? ''
          const kidAges: number[] = []
          if (agesRaw.trim()) {
            for (const part of agesRaw.split(',')) {
              const age = parseInt(part.trim(), 10)
              if (isNaN(age)) {
                errors.push(`Row ${rowNum}: invalid age value "${part.trim()}" in kid_ages`)
                continue
              }
              kidAges.push(age)
            }
          }

          families.push({ id: nanoid(), name, size, kidAges })
        }

        // Append any PapaParse errors
        for (const e of results.errors) {
          errors.push(`Parse error (row ${e.row ?? '?'}): ${e.message}`)
        }

        resolve({ families, errors })
      },
    })
  })
}
