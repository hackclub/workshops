// Reads docs/cut-guides.csv, the list of guides that were taken off the site on purpose. The scripts that add guides
// use it, so a guide that was cut doesn't come back by accident.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** @returns {{ guide: string, title: string, original_address: string, cut_on: string, reason: string, goes_to: string }[]} */
export function readCutGuides(root) {
  const text = readFileSync(join(root, 'docs/cut-guides.csv'), 'utf8')
    .replace(/\r\n?/g, '\n')
    .trim()
  const [head, ...rows] = text
    .split('\n')
    .map(line =>
      [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(m =>
        (m[1] ?? m[2]).replace(/""/g, '"')
      )
    )
  return rows.map(row =>
    Object.fromEntries(head.map((name, i) => [name, row[i] ?? '']))
  )
}
