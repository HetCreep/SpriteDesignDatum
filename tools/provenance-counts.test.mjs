// Tests for provenance-counts.mjs. Node 18+, zero dependencies:
//   node --test tools/provenance-counts.test.mjs
//
// The tool is a script, not a module, and it finds README.md and SPRITE-DESIGN-DATUM.md relative
// to its own file. So each case copies the script into a fresh temporary folder with two fixture
// files and runs it there. Nothing is fetched.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'provenance-counts.mjs')
const USAGE = 64

// Two correction notes (one wrapped inside a block quote), three tolerance values in two tables,
// two unbounded quantities. The Provenance paragraph, a fenced block and the anchor register are
// there to be left out.
const DATUM = [
  '# Fixture',
  '',
  '> **Provenance.** Each passage that says an earlier edition was wrong is a correction note:',
  '> **2 correction notes**, **3 values in the tolerance',
  '> register** and **2 quantities in the unbounded register**.',
  '',
  '> An earlier',
  '> edition wrote one thing. That is wrong.',
  '',
  '**Two corrections to how earlier editions argued this.**',
  '',
  '```',
  'an earlier edition, inside a fence',
  '```',
  '',
  '## The anchor tolerance register—measured',
  '',
  '| set | value |',
  '| --- | ----- |',
  '| a   | 1     |',
  '| b   | 2     |',
  '| c   | 3     |',
  '| d   | 4     |',
  '',
  '## The tolerance register—published external values',
  '',
  '### Hard',
  '',
  '| quantity | value |',
  '| -------- | ----- |',
  '| one      | 1 px  |',
  '| two      | 2 px  |',
  '',
  '### Tool default',
  '',
  '| quantity | value | source |',
  '| -------- | ----- | ------ |',
  '| three    | 3 px  | a tool |',
  '',
  '## The unbounded register—quantities with no published external value',
  '',
  '| quantity | why no external source exists |',
  '| -------- | ----------------------------- |',
  '| four     | nobody publishes it           |',
  '| five     | nobody publishes it           |',
  '',
  '### Known coverage gap in this register',
  '',
  'Prose.',
  '',
  '## Conformance',
  '',
  '| not | counted |',
  '| --- | ------- |',
  '| x   | y       |',
  '',
]

const README = [
  '# Fixture',
  '',
  '## Provenance',
  '',
  'The standard holds **2 correction notes**, **3 values in the tolerance register** and **2',
  'quantities in the unbounded register**.',
  '',
]

function run({ datum = DATUM, readme = README, args = [] } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'provenance-counts-test-'))
  try {
    mkdirSync(join(root, 'tools'))
    copyFileSync(SCRIPT, join(root, 'tools', 'provenance-counts.mjs'))
    if (datum) writeFileSync(join(root, 'SPRITE-DESIGN-DATUM.md'), datum.join('\n'))
    if (readme) writeFileSync(join(root, 'README.md'), readme.join('\n'))
    const r = spawnSync(process.execPath, [join(root, 'tools', 'provenance-counts.mjs'), ...args], {
      cwd: root,
      encoding: 'utf8',
      timeout: 30000,
    })
    return { status: r.status, out: r.stdout, err: r.stderr }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

const swap = (lines, from, to) => {
  assert.equal(lines.filter((l) => l.includes(from)).length, 1, `fixture has one "${from}" line`)
  return lines.map((l) => l.replace(from, to))
}

test('prints the three counts and exits 0 when both files print them', () => {
  const r = run()
  assert.equal(r.status, 0, r.out + r.err)
  assert.match(r.out, /^correction notes: 2$/m)
  assert.match(r.out, /^tolerance register values: 3$/m)
  assert.match(r.out, /^unbounded register quantities: 2$/m)
  assert.doesNotMatch(r.out, /FAIL/)
})

test('fails and names the file when the README prints another figure', () => {
  const r = run({ readme: swap(README, '2 correction notes', '4 correction notes') })
  assert.equal(r.status, 1)
  assert.match(r.out, /^FAIL README\.md: prints 4 correction notes, the standard holds 2$/m)
})

test('fails when the standard prints no figure for one count', () => {
  const r = run({ datum: swap(DATUM, '**2 quantities in the unbounded register**', 'more') })
  assert.equal(r.status, 1)
  assert.match(
    r.out,
    /^FAIL SPRITE-DESIGN-DATUM\.md: prints no figure for unbounded register quantities$/m,
  )
})

test('fails when a register gains a row and the printed figure stays', () => {
  const r = run({ datum: swap(DATUM, '| two      | 2 px  |', '| two | 2 px |\n| six | 6 px |') })
  assert.equal(r.status, 1)
  assert.match(r.out, /^tolerance register values: 4$/m)
  assert.match(
    r.out,
    /^FAIL README\.md: prints 3 tolerance register values, the standard holds 4$/m,
  )
})

test('fails when a correction note is added and the printed figure stays', () => {
  const r = run({ datum: [...DATUM, 'An earlier edition said a third thing.', ''] })
  assert.equal(r.status, 1)
  assert.match(r.out, /^correction notes: 3$/m)
})

test('fails by name when a register heading is gone', () => {
  const r = run({ datum: swap(DATUM, '## The unbounded register', '## Another register') })
  assert.equal(r.status, 1)
  assert.match(r.out, /^FAIL no level-2 heading "The unbounded register"/m)
  assert.doesNotMatch(r.out + r.err, /\bat .+:\d+:\d+/)
})

test('fails by name when the README cannot be read', () => {
  const r = run({ readme: null })
  assert.equal(r.status, 1)
  assert.match(r.out, /^FAIL README\.md: cannot be read \(ENOENT\)$/m)
})

test('--help prints usage to stdout and exits 0', () => {
  const r = run({ args: ['--help'] })
  assert.equal(r.status, 0)
  assert.match(r.out, /^usage: node tools\/provenance-counts\.mjs/)
})

test('an unknown argument is a usage error on stderr', () => {
  const r = run({ args: ['--nope'] })
  assert.equal(r.status, USAGE)
  assert.match(r.err, /unknown argument: --nope/)
  assert.equal(r.out, '')
})

test('a table inside a fence under a register is an example, not rows', () => {
  const fence = ['```', '| quantity | why |', '| -------- | --- |', '| example  | x   |', '```', '']
  const at = DATUM.indexOf('### Known coverage gap in this register')
  assert.ok(at > 0, 'fixture has the coverage-gap heading')
  const r = run({ datum: [...DATUM.slice(0, at), ...fence, ...DATUM.slice(at)] })
  assert.equal(r.status, 0, r.out + r.err)
  assert.match(r.out, /^unbounded register quantities: 2$/m)
})

test('a level-1 heading ends a register, as a level-2 heading does', () => {
  const r = run({ datum: swap(DATUM, '## Conformance', '# Conformance') })
  assert.equal(r.status, 0, r.out + r.err)
  assert.match(r.out, /^unbounded register quantities: 2$/m)
})
