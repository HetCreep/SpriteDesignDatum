// Two checks tools/check.mjs runs, kept here as pure functions so a test can feed them text.
// Node 18+, zero dependencies. Each function returns findings as { line, msg }; an empty list is a pass.

const FENCE = /^\s*(```|~~~)/

// Lines of a text, CRLF or LF, without the trailing empty line a final newline leaves.
function linesOf(text) {
  const lines = text.split(/\r?\n/)
  if (lines.length && lines[lines.length - 1] === '') lines.pop()
  return lines
}

// ---------------------------------------------------------------------------
// The contents list of the standard.
//
// Every link in the "## Contents" block, up to the next "---" line, must reach an anchor in the same
// file: an explicit <a id="..."></a> or a heading's GitHub slug. Its text must also still read as the
// heading it reaches, so a reworded heading cannot leave the list naming it the old way.
// ---------------------------------------------------------------------------

// GitHub's heading slug (the github-slugger rules): lowercase, drop every character that is not a
// letter, number, mark, hyphen, underscore or space, trim, spaces to hyphens, and a -1, -2 suffix
// for each repeat of a slug already seen.
function slugger() {
  const seen = new Map()
  return (text) => {
    const s = text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{M}\-_ ]+/gu, '')
      .trim()
      .replace(/\s+/g, '-')
    const n = seen.get(s) || 0
    seen.set(s, n + 1)
    return n === 0 ? s : `${s}-${n}`
  }
}

// Link text and heading text are compared without emphasis or code marks, and with the three dashes
// read as one, because the list and the heading may set the same words differently.
const plain = (s) => s.replace(/[*_`]/g, '').replace(/[—–-]/g, '-').trim()

export function contentsFindings(text) {
  const lines = linesOf(text)
  const found = []
  const inFence = []
  let fence = false
  for (const l of lines) {
    if (FENCE.test(l)) fence = !fence
    inFence.push(fence)
  }

  const slug = slugger()
  const headings = new Map() // line index -> heading text
  const bySlug = new Map()
  for (let i = 0; i < lines.length; i++) {
    if (inFence[i]) continue
    const m = /^#{1,6}\s+(.+?)\s*#*\s*$/.exec(lines[i])
    if (!m) continue
    const heading = m[1].trim()
    headings.set(i, heading)
    bySlug.set(slug(heading.replace(/`/g, '')), heading)
  }

  // An explicit anchor names the heading that follows it, across blank lines only.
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
  let end = lines.findIndex((l, i) => i > start && /^-{3,}\s*$/.test(l))
  if (end < 0) end = lines.length

  let links = 0
  for (let i = start + 1; i < end; i++) {
    for (const m of lines[i].matchAll(/\[([^\]]+)\]\(#([^)\s]+)\)/g)) {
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
  if (!links) found.push({ line: start + 1, msg: 'the Contents block holds no link' })
  return found
}

// ---------------------------------------------------------------------------
// The licence page and LICENSE.
//
// licence.md says it reproduces LICENSE in full, inside its first fenced block. The two are one
// document on two faces, so the block's lines must equal LICENSE's lines, byte for byte.
// ---------------------------------------------------------------------------

export function licenceTwinFindings(licenceMd, license) {
  const md = linesOf(licenceMd)
  const open = md.findIndex((l) => FENCE.test(l))
  if (open < 0) return [{ line: 0, msg: 'licence.md holds no fenced block' }]
  const mark = /^\s*(```|~~~)/.exec(md[open])[1]
  const close = md.findIndex((l, i) => i > open && l.trim() === mark)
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
