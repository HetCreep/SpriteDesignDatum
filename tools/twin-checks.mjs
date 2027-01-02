// Two checks tools/check.mjs runs, kept here as pure functions so a test can feed them text.
// Node 18+, zero dependencies. Each function returns findings as { line, msg }; an empty list is a pass.
// `fenced`, which check 5 uses too, returns a flag for each line.

// Lines of a text, CRLF or LF, without a leading byte-order mark or the trailing empty line a final
// newline leaves.
function linesOf(text) {
  const body = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  const lines = body.split(/\r?\n/)
  if (lines.length && lines[lines.length - 1] === '') lines.pop()
  return lines
}

// The fence run a line opens, or null. A backtick fence's info string may hold no backtick
// (CommonMark 4.5): such a line is the start of an inline code span, not a fence.
function opener(line) {
  const o = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
  if (!o || (o[1][0] === '`' && o[2].includes('`'))) return null
  return o[1]
}

// Fenced code blocks, as CommonMark reads them: a fence opens on three or more backticks or tildes
// (indented at most three spaces) and closes only on a line of the same character, at least as long,
// with nothing after it but spaces. Returns, per line, whether it is part of a fence.
export function fenced(lines) {
  const out = []
  let open = null
  for (const l of lines) {
    if (open) {
      const c = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(l)
      if (c && c[1][0] === open[0] && c[1].length >= open.length) open = null
      out.push(true)
      continue
    }
    const o = opener(l)
    if (o) open = o
    out.push(Boolean(o))
  }
  return out
}

// ---------------------------------------------------------------------------
// The contents list of the standard.
//
// Every link in the "## Contents" block, up to the next "---" line or level-1 or level-2 heading,
// must reach an anchor in the same file: an explicit <a id="..."></a> or a heading's GitHub slug. Its
// text must also still read as the heading it reaches, so a reworded heading cannot leave the list
// naming it the old way.
// ---------------------------------------------------------------------------

// GitHub's heading slug (the github-slugger rules): lowercase, drop every character that is not a
// letter, number, mark, hyphen, underscore or space, each space to a hyphen (no trim, so a leading
// space a dropped image leaves becomes a leading hyphen), and a -1, -2 suffix for each repeat.
function slugger() {
  const seen = new Map()
  return (text) => {
    const s = text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{M}\-_ ]+/gu, '')
      .replace(/ /g, '-')
    const n = seen.get(s) || 0
    seen.set(s, n + 1)
    return n === 0 ? s : `${s}-${n}`
  }
}

// A heading's text as GitHub renders it: a code span kept as written, an autolink read as its
// address, no other HTML tag, a link read as its text, an image dropped, and a closing run of #
// removed only where a space stands before it.
const HOLD = String.fromCharCode(0) // marks a code span held aside; a heading line never holds one
const HELD = new RegExp(`${HOLD}(\\d+)${HOLD}`, 'g')
function headingText(line) {
  const m = /^#{1,6}\s+(.+?)(?:\s+#+)?\s*$/.exec(line)
  if (!m) return null
  const spans = []
  return m[1]
    .replace(/`[^`]*`/g, (s) => `${HOLD}${spans.push(s) - 1}${HOLD}`)
    .replace(/<((?:https?|mailto):[^>]+)>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, (s, t) => (s[0] === '!' ? '' : t))
    .replace(HELD, (s, n) => spans[n])
}

// Link text and heading text are compared without emphasis or code marks, and with the three dashes
// read as one, because the list and the heading may set the same words differently.
const plain = (s) => s.replace(/[*_`]/g, '').replace(/[—–-]/g, '-').trim()

const LINK = /\[([^\]]+)\]\(#([^)\s]+)\)/g

export function contentsFindings(text) {
  const lines = linesOf(text)
  const found = []
  const inFence = fenced(lines)

  const slug = slugger()
  const headings = new Map() // line index -> heading text
  const bySlug = new Map()
  for (let i = 0; i < lines.length; i++) {
    if (inFence[i]) continue
    const raw = headingText(lines[i]) // untrimmed: the slug keeps a space an image leaves
    if (raw === null) continue
    const heading = raw.trim()
    if (!heading) continue
    headings.set(i, heading)
    bySlug.set(slug(raw.replace(/`/g, '')), heading)
  }

  // An explicit anchor names the heading on its own line, or the one that follows it across blank
  // lines only.
  const byId = new Map()
  for (let i = 0; i < lines.length; i++) {
    if (inFence[i]) continue
    for (const m of lines[i].matchAll(/<a id="([^"]+)"><\/a>/g)) {
      let heading = null
      for (let j = i; j < lines.length; j++) {
        if (headings.has(j)) {
          heading = headings.get(j)
          break
        }
        if (j > i && lines[j].trim() !== '') break
      }
      byId.set(m[1], heading)
    }
  }

  const start = lines.findIndex((l, i) => !inFence[i] && /^##\s+Contents\s*$/.test(l))
  if (start < 0) return [{ line: 0, msg: 'no "## Contents" heading' }]
  let end = lines.findIndex(
    (l, i) => i > start && !inFence[i] && (/^-{3,}\s*$/.test(l) || /^#{1,2}\s/.test(l)),
  )
  if (end < 0) end = lines.length

  let links = 0
  for (let i = start + 1; i < end; i++) {
    if (inFence[i]) continue
    const parsed = [...lines[i].matchAll(LINK)]
    if (lines[i].split('](#').length - 1 > parsed.length)
      found.push({
        line: i + 1,
        msg: 'a contents link this check cannot read (a title, a space or a ] in it)',
      })
    for (const m of parsed) {
      links++
      const [, label, target] = m
      const heading = byId.has(target) ? byId.get(target) : bySlug.get(target)
      if (heading === undefined) {
        found.push({ line: i + 1, msg: `[${label}](#${target}) reaches no anchor in the file` })
      } else if (heading === null) {
        found.push({ line: i + 1, msg: `<a id="${target}"> stands above no heading` })
      } else if (plain(label) !== plain(heading)) {
        found.push({
          line: i + 1,
          msg: `link text "${label}" does not read as the heading "${heading}"`,
        })
      }
    }
  }
  if (!links && !found.length)
    found.push({ line: start + 1, msg: 'the Contents block holds no link' })
  return found
}

// ---------------------------------------------------------------------------
// The licence page and LICENSE.
//
// licence.md says it reproduces LICENSE in full, inside its first fenced block. The two are one
// document on two faces, so the block's lines must equal LICENSE's lines.
// ---------------------------------------------------------------------------

export function licenceTwinFindings(licenceMd, license) {
  const md = linesOf(licenceMd)
  const open = fenced(md).indexOf(true)
  if (open < 0) return [{ line: 0, msg: 'licence.md holds no fenced block' }]
  const close = md.findIndex((l, i) => i > open && closes(md[open], l))
  if (close < 0) return [{ line: open + 1, msg: 'the fenced block is never closed' }]
  const body = md.slice(open + 1, close)
  const lic = linesOf(license)
  for (let i = 0; i < Math.max(body.length, lic.length); i++) {
    if (body[i] === lic[i]) continue
    const said = body[i] === undefined ? 'the block ends' : JSON.stringify(body[i])
    const want = lic[i] === undefined ? 'LICENSE ends' : JSON.stringify(lic[i])
    return [{ line: open + 2 + i, msg: `${said} where LICENSE:${i + 1} has ${want}` }]
  }
  return []
}

// Whether a line closes the fence a given opening line starts.
function closes(openLine, line) {
  const o = opener(openLine)
  const c = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line)
  return Boolean(o && c && c[1][0] === o[0] && c[1].length >= o.length)
}
