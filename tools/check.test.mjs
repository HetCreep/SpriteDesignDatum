// Tests for check.mjs. Node 18+, zero dependencies: node --test tools/check.test.mjs
//
// The checker finds the repository relative to its own file, so the case copies it into a fresh
// temporary repository. The odd name is refused before prettier is called, so no network is needed.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
// A git hook sets GIT_DIR and others; a child that inherited them would write into the real repository.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_/i.test(k)))

// Runs the checker in a repository of its own that holds one file with an odd name and `files`.
function check(files = {}) {
  const root = mkdtempSync(join(tmpdir(), 'check-test-'))
  try {
    mkdirSync(join(root, 'tools'))
    for (const name of ['check.mjs', 'twin-checks.mjs'])
      copyFileSync(join(HERE, name), join(root, 'tools', name))
    writeFileSync(join(root, 'a;echo hit;.md'), '# a\n')
    for (const [name, text] of Object.entries(files)) writeFileSync(join(root, name), text)
    execFileSync('git', ['init', '-q'], { cwd: root, timeout: 30000, env })
    execFileSync('git', ['add', '-A'], { cwd: root, timeout: 30000, stdio: 'ignore', env })
    return spawnSync(process.execPath, [join(root, 'tools', 'check.mjs')], {
      encoding: 'utf8',
      timeout: 200000,
      env,
    })
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('a tracked name that holds a shell character fails the format check and never reaches the shell', () => {
  const r = check()
  assert.equal(r.status, 1, r.stdout + r.stderr)
  assert.match(
    r.stdout,
    /FAIL {2}prettier --check\n\s+"a;echo hit;\.md"\n\s+has a name the format check cannot pass/,
  )
})

test('a counter that ends well and prints no count, or one short, is a FAIL and not a pass', () => {
  for (const text of ['', "console.log('correction notes: 6')\nconsole.log('a: 1')\n"]) {
    const r = check({ 'tools/provenance-counts.mjs': text })
    assert.match(r.stdout, /FAIL {2}provenance counts\n.*\n\s+printed \d of its 3 counts/, r.stdout)
  }
  const three = "for (const k of ['a', 'b', 'c']) console.log(k + ': 1')\n"
  assert.match(check({ 'tools/provenance-counts.mjs': three }).stdout, /PASS {2}provenance counts/)
})

test('a rule heading quoted in a fence, or standing in another file, defines no rule', () => {
  const datum = '# Datum\n\n### A1 · One\n\n```\n### P1 · Quoted\n```\n\nSee P1 and L1.\n'
  const r = check({
    'SPRITE-DESIGN-DATUM.md': datum,
    'EXAMPLE-CONFORMANCE.md': '### L1—our answer\n',
  })
  assert.match(r.stdout, /SPRITE-DESIGN-DATUM\.md:9\n\s+references P1, which no heading defines/)
  assert.match(r.stdout, /SPRITE-DESIGN-DATUM\.md:9\n\s+references L1, which no heading defines/)
  assert.doesNotMatch(r.stdout, /references A1/)
})

test('a shorter fence inside a longer one does not end it, so a rule after it is still defined', () => {
  const datum = '# Datum\n\n````\n```\n### P1 · Quoted\n````\n\n### A1 · One\n\nSee A1 and P1.\n'
  const r = check({ 'SPRITE-DESIGN-DATUM.md': datum })
  assert.match(r.stdout, /SPRITE-DESIGN-DATUM\.md:10\n\s+references P1, which no heading defines/)
  assert.doesNotMatch(r.stdout, /references A1/)
})

test('an empty CITATION.cff fails by name, and a repository without one does not', () => {
  const says = /CITATION\.cff\n\s+exists but declares no "version:" field/
  assert.match(check({ 'CITATION.cff': '' }).stdout, says)
  assert.doesNotMatch(check().stdout, says)
})
