import fs from 'fs'
import path from 'path'

// Centralizes how spec files pull in their data sets, so the data-driven
// test files don't each hand-roll their own file path / JSON.parse logic.
export function readTestData<T>(fileName: string): T {
  const filePath = path.join(__dirname, '..', 'testdata', fileName)
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as T
}
