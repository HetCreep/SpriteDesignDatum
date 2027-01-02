// Tests for watch-sources.mjs. Node 18.18+ (--import), zero dependencies: node --test tools/watch-sources.test.mjs
//
// The watch is a script, not a module, and it finds SOURCES.md relative to its own file. So
// each case copies the script into a fresh temporary repository with a fixture SOURCES.md and runs
// it there. Most use --dry-run and rows with no URL, so nothing is fetched. The cases that follow a
// URL load a stand-in for fetch first, and the ones that write the register run with an empty PATH,
// so the formatter cannot start: no test needs a network.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'watch-sources.mjs')
const CANNOT_WATCH = 2
const HEADER =
  '| id | cited as | line | class | url | version | accessed | revalidate |\n' +
  '| --- | --- | --- | --- | --- | --- | --- | --- |\n'

// Answers every address from a list: { asked: final address }. An address not in the list is an error.
const standIn = (answers) =>
  'const answers = ' +
  JSON.stringify(answers) +
  '\nglobalThis.fetch = async (url) => {\n' +
  '  if (!(url in answers)) throw new Error("no answer for " + url)\n' +
  '  return { ok: true, status: 200, statusText: "", url: answers[url], redirected: answers[url] !== url }\n' +
  '}\n'

function run(rows, { answers, register } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'watch-sources-test-'))
  try {
    mkdirSync(join(root, 'tools'))
    copyFileSync(SCRIPT, join(root, 'tools', 'watch-sources.mjs'))
    writeFileSync(join(root, 'SOURCES.md'), '# Sources\n\n' + HEADER + rows.join('\n') + '\n')
    const args = [join(root, 'tools', 'watch-sources.mjs')]
    let env = process.env
    if (answers) {
      writeFileSync(join(root, 'stand-in.mjs'), standIn(answers))
      args.unshift('--import', pathToFileURL(join(root, 'stand-in.mjs')).href)
    }
    const file = join(root, 'REVALIDATION.md')
    if (register === undefined) args.push('--dry-run')
    else {
      writeFileSync(file, register)
      env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^path$/i.test(k)))
      env.PATH = join(root, 'nothing-here')
    }
    const r = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 60000, env })
    const after = register === undefined ? null : readFileSync(file, 'utf8')
    const out = (r.stdout || '') + (r.stderr || '')
    return { status: r.status, stderr: r.stderr || '', out, register: after }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('a revalidating row with a blank url cell fails the run as CANNOT_WATCH', () => {
  const r = run(['| S-901 | Example spec | 10 | SPECIFICATION |  | 1.0 | 2026-09-01 | 90d |'])
  assert.equal(r.status, CANNOT_WATCH, r.out)
  assert.match(r.stderr, /revalidate but carry no URL: S-901/)
})

test('a url cell holding text but no URL fails the run as CANNOT_WATCH', () => {
  const r = run([
    '| S-902 | Example spec | 10 | SPECIFICATION | see the spec | 1.0 | 2026-09-01 | 90d |',
  ])
  assert.equal(r.status, CANNOT_WATCH, r.out)
  assert.match(r.stderr, /revalidate but carry no URL: S-902/)
})

test('an UNREACHABLE row with a finite interval is still skipped, and the run passes', () => {
  const r = run([
    '| S-903 | Example spec | 10 | SPECIFICATION | UNREACHABLE—403 everywhere | 1.0 | 2026-09-01 | 90d |',
  ])
  assert.equal(r.status, 0, r.out)
})

test('a backslash in a cell is escaped in the register table, so the markdown keeps the value as written', () => {
  const r = run([
    '| S-905 | Example spec | 1 | SPECIFICATION | UNREACHABLE: C:\\share\\ | v1 | 2026-09-01 | 90d |',
  ])
  assert.equal(r.status, 0, r.out)
  assert.ok(r.out.includes('| UNREACHABLE: C:\\\\share\\\\ |'), r.out)
})

test('a revalidate-never row with no URL is still skipped, and the run passes', () => {
  const r = run(['| S-904 | Example corpus | 10 | SPECIFICATION |  | 1.0 | 2026-09-01 | never |'])
  assert.equal(r.status, 0, r.out)
})

const NEVER = '| S-906 | Example corpus | 1 | SPECIFICATION |  | 1.0 | 2026-09-01 | never |'
const live = (id, url) =>
  `| ${id} | Example | 1 | SPECIFICATION | ${url} | 1.0 | 2026-09-01 | 90y |`

test('a row that lost its id is named and fails the run, never dropped from the count in silence', () => {
  const r = run([NEVER, '|  | Example spec | 10 | SPECIFICATION | x | 1.0 | 2026-09-01 | 90d |'])
  assert.equal(r.status, CANNOT_WATCH, r.out)
  assert.match(r.stderr, /not read as rows: line 6\b/)
  const sweep = r.out.slice(0, r.out.indexOf('--dry-run:'))
  assert.match(sweep, /1 line\(s\) of `SOURCES\.md` were not read as rows: line 6\./)
})

test('rows cut off from their header by a stray line are named and fail the run', () => {
  const r = run([NEVER, 'a stray line', '', NEVER.replace('S-906', 'S-907')])
  assert.equal(r.status, CANNOT_WATCH, r.out)
  assert.match(r.stderr, /not read as rows: line 8\b/)
})

test('a table whose only row lost its id names the line, and does not say only that it holds no row', () => {
  const r = run(['|  | Example spec | 10 | SPECIFICATION | x | 1.0 | 2026-09-01 | 90d |'])
  assert.equal(r.status, CANNOT_WATCH, r.out)
  assert.match(r.stderr, /not read as rows: line 5\b/)
})

test('an escaped pipe in a cell stays in its cell, so the columns after it do not shift', () => {
  const r = run([NEVER.replace('Example corpus', 'one \\| other')])
  assert.equal(r.status, 0, r.out)
  assert.match(r.out, /\| S-906 \| skipped \| - \|\s+\| revalidate never \|/)
})

test('a change of scheme is a move, and a bounce to another query is not', () => {
  const r = run([live('S-908', 'http://a.test/doc'), live('S-909', 'https://a.test/doc')], {
    answers: {
      'http://a.test/doc': 'https://a.test/doc',
      'https://a.test/doc': 'https://a.test/doc?hl=he',
    },
  })
  assert.equal(r.status, 0, r.out)
  assert.match(r.out, /\| S-908 \| moved \|/)
  assert.match(r.out, /\| S-909 \| reachable \|/)
})

test('a sweep adds to the register and changes nothing that stood in it', () => {
  const register = '# Revalidation register\n\nAn older verdict.  \n\n\n'
  const r = run([NEVER], { register })
  assert.equal(r.status, 0, r.out)
  assert.ok(r.register.startsWith(register), JSON.stringify(r.register.slice(0, 80)))
  assert.match(r.register, /## Sweep \d{4}-\d{2}-\d{2}/)
})

test('a formatter that could not run is said, so nobody reads the register as formatted', () => {
  const r = run([NEVER], { register: '# Revalidation register\n' })
  assert.match(r.stderr, /REVALIDATION\.md was not formatted/)
})

test('both tools fetch the same one exact version of prettier, never a range', () => {
  const pin = (file) =>
    [
      ...readFileSync(join(dirname(SCRIPT), file), 'utf8').matchAll(
        /--yes(?:', '| )(prettier[^' ]*)/g,
      ),
    ].map((m) => m[1])
  const pins = [...pin('check.mjs'), ...pin('watch-sources.mjs')]
  assert.equal(pins.length, 2)
  assert.match(pins[0], /^prettier@\d+\.\d+\.\d+$/)
  assert.equal(pins[1], pins[0])
})
