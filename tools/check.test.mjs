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

test('a tracked name that holds a shell character fails the format check and never reaches the shell', () => {
  const root = mkdtempSync(join(tmpdir(), 'check-test-'))
  try {
    mkdirSync(join(root, 'tools'))
    copyFileSync(join(HERE, 'check.mjs'), join(root, 'tools', 'check.mjs'))
    writeFileSync(join(root, 'a;echo hit;.md'), '# a\n')
    execFileSync('git', ['init', '-q'], { cwd: root, timeout: 30000 })
    execFileSync('git', ['add', '-A'], { cwd: root, timeout: 30000, stdio: 'ignore' })
    const r = spawnSync(process.execPath, [join(root, 'tools', 'check.mjs')], {
      encoding: 'utf8',
      timeout: 200000,
    })
    assert.equal(r.status, 1, r.stdout + r.stderr)
    assert.match(
      r.stdout,
      /FAIL {2}prettier --check\n\s+"a;echo hit;\.md"\n\s+has a name the format check cannot pass/,
    )
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
