// Tests for tools/twin-checks.mjs: the contents-list check and the licence-twin check.
import test from 'node:test'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { contentsFindings, licenceTwinFindings } from './twin-checks.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8')

const DOC = [
  '# Title',
  '',
  '## Contents',
  '',
  '- [First part](#first-part)',
  '- [Rule P1 — the floor](#P1)',
  '',
  '---',
  '',
  '## First part',
  '',
  '<a id="P1"></a>',
  '',
  '### Rule P1 — the floor',
  '',
  '```',
  '## Not a heading inside a fence',
  '```',
  '',
].join('\n')

// A Contents list with one entry swapped for `entry`, and `heading` appended to the body.
const withHeading = (entry, heading) =>
  DOC.replace('- [First part](#first-part)', `- [First part](#first-part)\n${entry}`) +
  `\n${heading}\n`

test('a heading holding a code span keeps the code text in its slug and its text', () => {
  const doc = withHeading('- [Array`<T>` rule](#arrayt-rule)', '## Array`<T>` rule')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a heading holding an autolink keeps the address as its text', () => {
  const doc = withHeading('- [See https://x.org](#see-httpsxorg)', '## See <https://x.org>')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a heading holding an image keeps none of the image in its text', () => {
  const doc = withHeading('- [Shapes](#-shapes)', '## ![logo](a.svg) Shapes')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test("a slug keeps the hyphen of a heading's leading space and every space, as github-slugger does", () => {
  const dead = contentsFindings(withHeading('- [Shapes](#shapes)', '## ![logo](a.svg) Shapes'))
  assert.strictEqual(dead.length, 1)
  assert.match(dead[0].msg, /reaches no anchor/)
  assert.deepStrictEqual(contentsFindings(withHeading('- [A  B](#a--b)', '## A  B')), [])
})

test('a backtick line whose info string holds a backtick opens no fence', () => {
  const doc = DOC.replace('---\n\n## First part', '---\n\n```a`\n\n## First part')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a contents list whose links all reach their headings has no finding', () => {
  assert.deepStrictEqual(contentsFindings(DOC), [])
})

test('a link to a slug no heading makes is reported on its line', () => {
  const f = contentsFindings(DOC.replace('(#first-part)', '(#first-parts)'))
  assert.strictEqual(f.length, 1)
  assert.strictEqual(f[0].line, 5)
  assert.match(f[0].msg, /reaches no anchor/)
})

test('a reworded heading leaves its contents link reported as a text mismatch', () => {
  const f = contentsFindings(
    DOC.replace('### Rule P1 — the floor', '### Rule P1 — the lower floor'),
  )
  assert.strictEqual(f.length, 1)
  assert.strictEqual(f[0].line, 6)
  assert.match(f[0].msg, /does not read as the heading "Rule P1 — the lower floor"/)
})

test('an explicit anchor with text between it and the next heading is reported', () => {
  const f = contentsFindings(DOC.replace('<a id="P1"></a>\n', '<a id="P1"></a>\nA line.\n'))
  assert.strictEqual(f.length, 1)
  assert.match(f[0].msg, /stands above no heading/)
})

test('a heading inside a fence makes no slug a link could reach', () => {
  const doc = DOC.replace(
    '- [First part](#first-part)',
    '- [Not a heading inside a fence](#not-a-heading-inside-a-fence)',
  )
  const f = contentsFindings(doc)
  assert.strictEqual(f.length, 1)
  assert.match(f[0].msg, /reaches no anchor/)
})

test('a second heading of the same text is reached by its -1 slug', () => {
  const doc =
    DOC.replace('- [First part](#first-part)', '- [First part](#first-part-1)') +
    '\n## First part\n'
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a file without a Contents heading, or with an empty one, is reported', () => {
  assert.match(contentsFindings('# Title\n')[0].msg, /no "## Contents"/)
  assert.match(contentsFindings('## Contents\n\n---\n')[0].msg, /holds no link/)
})

test('CRLF line endings read the same as LF', () => {
  assert.deepStrictEqual(contentsFindings(DOC.replace(/\n/g, '\r\n')), [])
})

test('link text with a hyphen where the heading has an em dash, or emphasis marks, still matches', () => {
  assert.deepStrictEqual(
    contentsFindings(DOC.replace('[Rule P1 — the floor]', '[Rule P1 - the **floor**]')),
    [],
  )
})

const LIC = 'A Licence\n\nLine two.\n'
const PAGE = '# Licence\n\nIntro.\n\n```text\nA Licence\n\nLine two.\n```\n\nAfter.\n'

test('a licence page whose block equals LICENSE has no finding', () => {
  assert.deepStrictEqual(licenceTwinFindings(PAGE, LIC), [])
  assert.deepStrictEqual(licenceTwinFindings(PAGE.replace('```text', '```'), LIC), [])
})

test('a licence page saved with CRLF still equals an LF LICENSE', () => {
  assert.deepStrictEqual(licenceTwinFindings(PAGE.replace(/\n/g, '\r\n'), LIC), [])
})

test('a changed line in the block is reported at its page line with the LICENSE line', () => {
  const f = licenceTwinFindings(PAGE.replace('Line two.', 'Line 2.'), LIC)
  assert.strictEqual(f.length, 1)
  assert.strictEqual(f[0].line, 8)
  assert.match(f[0].msg, /LICENSE:3 has "Line two\."/)
})

test('a LICENSE line the block lacks is reported', () => {
  const f = licenceTwinFindings(PAGE, LIC + 'Line three.\n')
  assert.strictEqual(f.length, 1)
  assert.match(f[0].msg, /the block ends where LICENSE:4/)
})

test('a page with no fence, or a fence never closed, is reported', () => {
  assert.match(licenceTwinFindings('# Licence\n', LIC)[0].msg, /no fenced block/)
  assert.match(licenceTwinFindings('```\nA Licence\n', LIC)[0].msg, /never closed/)
})

test('a Contents block without its --- line ends at the next level-2 heading', () => {
  const doc = DOC.replace('\n---\n', '\n') + '\nSee [P1](#P1).\n'
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('an anchor written inside its heading line reaches that heading by its text', () => {
  const doc = DOC.replace('<a id="P1"></a>\n\n### Rule P1', '### <a id="P1"></a>Rule P1')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a heading holding an inline link is reached by the slug of its rendered text', () => {
  const doc =
    DOC.replace('- [First part](#first-part)', '- [See LICENSE](#see-license)') +
    '\n## See [LICENSE](LICENSE)\n'
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a heading ending in # with no space before it keeps the #', () => {
  const doc = DOC.replace('- [First part](#first-part)', '- [C#](#c)') + '\n## C#\n'
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a Contents link the pattern cannot read is reported, not skipped', () => {
  const f = contentsFindings(
    DOC.replace('- [First part](#first-part)', '- [First part](#first-part "t")'),
  )
  assert.strictEqual(f.length, 1)
  assert.strictEqual(f[0].line, 5)
  assert.match(f[0].msg, /cannot read/)
})

test('a backtick line inside a tilde fence does not close it', () => {
  const doc =
    DOC.replace('- [First part](#first-part)', '- [Hidden](#hidden)') +
    '\n~~~\n```\n## Hidden\n~~~\n'
  const f = contentsFindings(doc)
  assert.strictEqual(f.length, 1)
  assert.match(f[0].msg, /reaches no anchor/)
})

test('a shorter backtick line inside a longer backtick fence does not close it', () => {
  const doc =
    DOC.replace('- [First part](#first-part)', '- [Hidden](#hidden)') +
    '\n````\n```\n## Hidden\n````\n'
  const f = contentsFindings(doc)
  assert.strictEqual(f.length, 1)
  assert.match(f[0].msg, /reaches no anchor/)
})

test('a link after the --- line is not a Contents entry', () => {
  const doc = DOC.replace('\n---\n', '\n---\n\nSee [nowhere](#nowhere).\n')
  assert.deepStrictEqual(contentsFindings(doc), [])
})

test('a LICENSE saved with a byte-order mark still equals the page', () => {
  assert.deepStrictEqual(licenceTwinFindings(PAGE, String.fromCharCode(0xfeff) + LIC), [])
})

test('a shorter fence line inside the licence block does not close it', () => {
  const page = '# Licence\n\n````\nA Licence\n\n```\n````\n'
  const f = licenceTwinFindings(page, 'A Licence\n\n```\n')
  assert.deepStrictEqual(f, [])
})

test("the repository today: the standard's contents list and the licence page agree", () => {
  assert.deepStrictEqual(contentsFindings(read('SPRITE-DESIGN-DATUM.md')), [])
  assert.deepStrictEqual(licenceTwinFindings(read('licence.md'), read('LICENSE')), [])
})
