#!/usr/bin/env node
// Counts the three figures the Provenance paragraphs print, from the standard itself.
// Node 18+, zero dependencies.
//
//   node tools/provenance-counts.mjs      print the three counts; exit 1 if README.md or
//                                         SPRITE-DESIGN-DATUM.md prints a different figure
//   node tools/provenance-counts.mjs -h   this text
//
// What is counted, all in SPRITE-DESIGN-DATUM.md:
//   correction notes               paragraphs that contain the words "earlier edition" (or
//                                  "earlier editions"), the Provenance paragraph itself left out
//   tolerance register values      data rows of the tables under the level-2 heading
//                                  "The tolerance register", fenced examples left out
//   unbounded register quantities  data rows of the tables under the level-2 heading
//                                  "The unbounded register"
//
// A count says how many passages or rows the file holds today. It says nothing about whether a
// row is still true: that is REVALIDATION.md's job.
//
// Exit codes: 0 the printed figures agree with the counts, 1 they do not or a file could not be
// read, 64 usage.

import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATUM = 'SPRITE-DESIGN-DATUM.md'
const PRINTERS = ['README.md', DATUM]
const USAGE = 'usage: node tools/provenance-counts.mjs [-h|--help]'

const FIGURES = [
  { key: 'correction notes', printed: /(\d+)\s+correction\s+notes?\b/gi },
  {
    key: 'tolerance register values',
    printed: /(\d+)\s+values\s+in\s+the\s+tolerance\s+register\b/gi,
  },
  {
    key: 'unbounded register quantities',
    printed: /(\d+)\s+quantit(?:y|ies)\s+in\s+the\s+unbounded\s+register\b/gi,
  },
]

// A paragraph is a run of non-empty lines, with blockquote markers stripped, joined by spaces:
// the formatter wraps prose at column 100, so a phrase can sit across two lines.
function paragraphs(text) {
  const out = []
  let cur = null
  let fenced = false
  for (const raw of text.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(raw)) {
      fenced = !fenced
      cur = null
      continue
    }
    const s = raw.replace(/^\s*(?:>\s?)*/, '').trim()
    if (fenced || s === '') {
      cur = null
      continue
    }
    if (cur === null) out.push((cur = { text: s }))
    else cur.text += ' ' + s
  }
  return out.map((p) => p.text)
}

function correctionNotes(text) {
  return paragraphs(text).filter(
    (p) => /\bearlier\s+editions?\b/i.test(p) && !p.startsWith('**Provenance.**'),
  ).length
}

// Data rows of every table between a level-2 heading and the next heading of level 1 or 2. A
// table is a run of lines that start with "|": its first line is the header, its second the
// separator. A table inside a fenced block is an example and is not counted.
function registerRows(text, title) {
  const lines = text.split(/\r?\n/)
  const start = lines.findIndex((l) => l.startsWith(`## ${title}`))
  if (start < 0) throw new Error(`no level-2 heading "${title}" in ${DATUM}`)
  let rows = 0
  let run = 0
  let fenced = false
  for (let i = start + 1; i <= lines.length; i++) {
    let line = i < lines.length ? lines[i] : ''
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
      line = ''
    } else if (fenced) line = ''
    if (line.startsWith('|')) {
      run++
      if (run === 2 && !/^\|\s*:?-{3,}/.test(line))
        throw new Error(`${DATUM}:${i + 1}: a table's second line is not a separator`)
      continue
    }
    if (run === 1) throw new Error(`${DATUM}:${i}: a table of one line`)
    if (run > 2) rows += run - 2
    run = 0
    if (/^#{1,2}\s/.test(line)) break
  }
  if (rows === 0) throw new Error(`no table row under "${title}" in ${DATUM}`)
  return rows
}

function printedFigures(text, re) {
  return paragraphs(text).flatMap((p) => [...p.matchAll(re)].map((m) => Number(m[1])))
}

function main(argv) {
  if (argv.includes('-h') || argv.includes('--help')) {
    console.log(
      `${USAGE}\nCounts the three figures the Provenance paragraphs print, from ${DATUM}.`,
    )
    return 0
  }
  if (argv.length) {
    console.error(`unknown argument: ${argv[0]}\n${USAGE}`)
    return 64
  }
  const texts = {}
  for (const file of PRINTERS) {
    try {
      const text = readFileSync(join(ROOT, file), 'utf8')
      texts[file] = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
    } catch (e) {
      console.log(`FAIL ${file}: cannot be read (${e.code || 'error'})`)
      return 1
    }
  }
  let counts
  try {
    counts = {
      'correction notes': correctionNotes(texts[DATUM]),
      'tolerance register values': registerRows(texts[DATUM], 'The tolerance register'),
      'unbounded register quantities': registerRows(texts[DATUM], 'The unbounded register'),
    }
  } catch (e) {
    console.log(`FAIL ${e.message}`)
    return 1
  }
  let bad = 0
  for (const { key, printed } of FIGURES) {
    console.log(`${key}: ${counts[key]}`)
    for (const file of PRINTERS) {
      const said = printedFigures(texts[file], printed)
      if (!said.length) {
        bad++
        console.log(`FAIL ${file}: prints no figure for ${key}`)
      }
      for (const n of said.filter((n) => n !== counts[key])) {
        bad++
        console.log(`FAIL ${file}: prints ${n} ${key}, the standard holds ${counts[key]}`)
      }
    }
  }
  return bad ? 1 : 0
}

process.exitCode = main(process.argv.slice(2))
