# Changelog

Versions follow [Semantic Versioning](https://semver.org/) applied to a standard:

- **MAJOR**—a locked rule changes meaning, or a published tolerance moves. Conforming work may stop
  conforming.
- **MINOR**—a rule or register entry is added; existing conforming work still conforms.
- **PATCH**—wording, citations, corrections that do not move a value.

## [Unreleased]

Sharpen the worked example and stop the scripts passing what they did not check

No rule, no value and no status of the example changes.

### Changed

- The worked example says near its top that it answers v2.0.3, and that a later edition is followed
  where it files a value elsewhere. The headroom line under `P1` says that 48% is by the formula and
  that packed sheets take more. The alignment sentence speaks of the eleven sets that were measured.
  The transparent share of the `hero`'s idle frames is called computed, and is the part outside the
  bounding box. The shared-canvas row says that reading the JSON closes `E2` and not that row. The
  cadence row and the campfire's line name what the record leaves out.
- `tools/watch-sources.mjs`: a row with no id, or cut off from its header, is named and fails the
  run, where before it left the sweep and its count together. A pipe written `\|` stays in its cell.
  A change of scheme counts as a move. The register is only added to, and a formatter that did not
  finish is said.
- `tools/check.mjs`: a rule is defined by its heading in the standard, outside a fence, where before
  a heading of the worked example, or one quoted in a fence there, would have stood in for a lost
  rule. An empty `CITATION.cff` fails. The provenance counter passes only when it prints its three
  counts. A piped report is written out before the process ends.
- `.coderabbit.yaml`: two sentences say what the repository does, that a correction ships in the
  next version of the corrected file and that a contents link reads as its heading.

## [3.0.1] - 2027-01-01

Withdraw a check that did not exist and narrow what can be run again

This version is PATCH (the list above, and `GOVERNANCE.md`, What a version bump does to a live
conformance claim): no value moves and no rule changes meaning, so a claim against 3.0.0 survives
untouched.

What a reader of 3.0.0 could have relied on and cannot: that `tools/check.mjs` checks the anchor
tolerance table, and that the numbers of the foot measurement can be worked again. It does not, and
they cannot. The steps of the measurement can be run again.

### Changed

- The method heading of the anchor tolerance register says that the steps can be run again, not that
  the numbers can be checked. Under it a sentence says that the measurement was made on 2026-08-11
  and that the results per set and the way the p90 was taken were not kept. The old link still
  lands.
- `README.md` and the abstract of `CITATION.cff` say the same of the method: it can be run again.
- The sentence on adding a corpus says that the first two would have to be measured again with it.

### Fixed

- The note under the figure of the anchor tolerance table said that `tools/check.mjs` cross-checks
  the table. It never did. The note now says that no script compares them (`ERRATA.md`, E-019).
- The foot measurement's heading promised numbers that can be checked (E-020). No number moves.
- The worked example (E-021): its loader never reads the per-frame metadata; the sentence that
  called the transparent area the largest line item of the `P1` ceiling is gone; the count of float
  frames no longer reads as the whole animation. No status changes.
- The worked example says "the block above" where it said "the four lines above".
- `SOURCES.md`: S-011 is revalidated each year, not every two, and the note on the blocked host no
  longer counts the addresses it tried.
- `ERRATA.md`: line numbers of E-001, E-002 and E-004, and the one E-002 gives for the third
  standing rule, are read at the tags, and the note on the reading date speaks of the first two
  entries.

## [3.0.0] - 2026-12-30

Move five choices to Layer C, change the P2 floor, align the checklist

This version is MAJOR because rules change meaning: work that conformed to 2.0.7 may stop
conforming. A claim against 2.0.7 is no longer a claim about the current version (`GOVERNANCE.md`,
What a version bump does to a live conformance claim), so check the points below again before you
change the version in your record. No figure in the anchor tolerance table moves; one figure of the
tolerance register does (point 12). If your project conformed to 2.0.7, go through these points:

1. **Frame count, number of directions, set length, playback cadence.** They move from Layer B to
   Layer C: choose them, say that they are your choice, and never quote them as specification. Eight
   frames instead of twelve is a different animation, not a wrong count. A record that files them
   under Layer B must file them under Layer C before it claims 3.0.0. This takes back what the 2.0.0
   entry and `E-003` said of a frame count, and what `E-003` said of the playback cadence.
2. **One canvas size shared by a whole set.** Choosing this is now Layer C too, so a record moves it
   in the same way. The canvas dimensions themselves stay in Layer B and are still measured. The
   checklist no longer says that your project has made the choice.
3. **The resolution floor (`P2`).** Compute it from the width the image is really painted at, with
   any runtime scale counted once, and not from the width of the box. A 512 × 512 image fitted in a
   1024 × 500 box is painted 500 px wide: at a `devicePixelRatio` of 1 it needs 500 px, where 2.0.7
   asked for 1024. Art that is scaled up past its box may have passed and may now fail. The
   checklist has a new line for this, for the person who draws and the person who accepts: check
   each state at its largest painted width.
4. **One Pixels Per Unit value for a scene (`A1`).** It is a recommendation, as the register already
   said; `A1` of 2.0.7 called it the same rule as its own, at breaking strength. A scene with two
   values does not break `A1`. A scene with one value still does, where a consumer stretches a
   sprite.
5. **The foot measurement (anchor tolerance register).** State how your project rounds the foot
   band: 3.75% of 24 px is 0.9 of a row, and the document gives no rule for the part of a row. Only
   the pixel figures are rounded up; a ceiling given as a share of height is not. 27% of 24 px is
   6.48 px, so feet that move 7 px fail. If you rounded that ceiling up to 7 and passed a set, check
   the set again. The mean of several frames can differ by less than one pixel; 2.0.7 said that
   nothing finer than one pixel can be seen.
6. **One set of files for several boxes (checklist).** 2.0.7 called this the failure. It is allowed,
   and each box that pins an aspect ratio gets matching art or compensates with a comment that names
   the source canvas. Every pinned aspect number says where it comes from (`L1`).
7. **A crop or a resize of shipped art (checklist).** 2.0.7 forbade it when it served one consumer.
   It is allowed if the same commit records the original geometry somewhere other than version
   control history and lists every consumer with the effect on it (`L2`).
8. **A deviation stated at delivery (checklist).** 2.0.7 accepted any deviation the code side knew
   of in advance. Stating it is enough for a Layer C value only. For any other layer, the table in
   "How to read this" says who may change the value and how. Points 6 to 8 bring the checklist into
   line with rules that the standard already had.
9. **Three more changes in the checklist.** A horizontal centre that stays stable across directions
   is advice, because the standard has no rule or tolerance for it. "Sizes come from the art" is
   asked of a sprite drawn into a 3D scene only. The opening says that a line with a pointer points
   into the standard, that a missing file may fail loudly, and that your project may have checks of
   its own.
10. **TexturePacker's "at least 2" (tolerance register).** It is now a Recommendation, not a Tool
    default, because its page publishes no default. The number is the same. If your record files it
    as a tool default, file it again.
11. **Two steps that 2.0.7 left out (tolerance register).** For an 8192 px texture in Unreal, set
    `MaxLODSize` to 8192 and restart the editor. The half-texel formula takes a scaled coordinate:
    if you used it with a normalized one, correct that. The row no longer cites the Vulkan
    specification, which was not verified.
12. **Google Play's screenshot aspect (tolerance register).** The longer side may be at most 2.3
    times the shorter one, for standard phone and tablet screenshots; 2.0.7 said 2 times. The value
    follows the page the row cites, read on 2026-12-10. A set that kept to 2 times still conforms.
    If you cropped or refused a screenshot between the two, look at it again (`ERRATA.md`, E-018).

What a reader of 2.0.7 could have relied on:

| Where                                            | 2.0.7 said                                                                                                                | 3.0.0 says                                                                                                                                                  | Does the conclusion stand?                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `A3`; block-compressed size                      | Block compression has no divisibility requirement, and the size formula holds for any `w`, `h`.                           | Both are said of ASTC, on vendor-level evidence.                                                                                                            | For ASTC, yes. BCn on Direct3D 11 and earlier needs a multiple of four, as `A3` said further down.     |
| `A2`; Recommendation table                       | Every engine recommends power-of-two sizes, and none requires them on a modern target.                                    | Unity recommends them; no Godot or Unreal page is held. Nothing here requires them on a WebGL2 or WebGPU target.                                            | In part. It stands for Unity and for those two targets. No source was held for the rest.               |
| Layer B                                          | The only external bounds on a canvas are upper ceilings and the power-of-two recommendation.                              | One format, API or feature can set a condition too: a multiple of four for BCn on Direct3D 11 and earlier, and at least 32 × 32 px for a tight sprite mesh. | No. A canvas under every ceiling can still miss such a condition.                                      |
| Anchor tolerance and unbounded registers; README | No tool publishes a tolerance for the anchor. Four tools were checked, or five.                                           | None was found among the tools that were checked. The list was not kept, so no count is given.                                                              | In part. It holds for the tools that were checked. The tolerances were measured and do not rest on it. |
| Tolerance register                               | Every row has a source, every formula follows from a real specification, and every Hard row says which mechanism applies. | Some rows are worked out here, two of them on vendor evidence. The three engine rows say which mechanism applies; the five store rows do not.               | No. The numbers in the rows are the same, but for the screenshot aspect (point 12).                    |
| Limits of the anchor tolerances                  | The action band is, if anything, slightly wider than the truth.                                                           | The action ceiling on depicted movement is, if anything, lower than the truth, by an amount not measured.                                                   | The ceiling of 23% stands. The direction of its error does not.                                        |
| Example, `P1`                                    | The shipped corpus is 292 frames and 4,022,272 B.                                                                         | That is the sum of the frames of the six body sheets. The `wisp`'s shadow sheet is 16,384 B more.                                                           | For the body sheets, yes. For everything that ships, no.                                               |
| Example, `E2`                                    | The `wisp` separates from its shadow by up to 4 px.                                                                       | It can separate. 4 px is the range of its heights, and how far the anchor moves was not measured.                                                           | In part. The defect is there; its size is not known.                                                   |
| Example, `A2`                                    | Four of six canvases are not powers of two.                                                                               | Five of six families are not, on four of the five canvas sizes.                                                                                             | Yes. The example still claims no power-of-two compliance.                                              |
| Example, `P2`                                    | An integer-scale display mode closes the open item.                                                                       | It closes the whole-number half; the floor half stays open.                                                                                                 | No.                                                                                                    |

### Added

- Two checks in `tools/check.mjs`, as checks 7 and 8, kept in `tools/twin-checks.mjs` and tested by
  `tools/twin-checks.test.mjs`. Check 7 confirms that every link in the `## Contents` block of
  `SPRITE-DESIGN-DATUM.md` reaches an anchor in the file, and that its text still reads as the
  heading it reaches. Check 8 confirms that the first fenced block of `licence.md` equals `LICENSE`
  line for line. `tools/check.mjs` now reports 8 checks.
- The anchor-tolerance figure has a dark version, shown to a reader whose system asks for a dark
  colour scheme. The light figure stays the default; every number, label and mark is the same.
- Section E1 has a figure, in a light and a dark version, that shows one sprite with its anchor at
  the centre of the box and at the bottom centre. It illustrates the text and changes no rule.

### Changed

- The release scripts, the check and release workflows, the secret gate and the secret scanner with
  their tests, and the CodeRabbit configuration are copied again from the article template. A
  release now refuses to post when its tag was moved between the check of the tag and the checkout
  of the tagged tree, and the release notes check refuses a top CHANGELOG heading that is not a
  version. The push-time secret gate reads a new branch whole when a push names a bare URL. It reads
  every pushed commit with replace refs off and with its own diff options, so a replace ref or the
  pusher's git configuration cannot hide an added line or a commit message. The CodeRabbit
  configuration names `npx prettier@3` as the one exception to the scripts' zero-dependency rule.
- The secret scanner, its gate and their tests, and the workflows' `actions/setup-node` pin
  (v7.2.0), are copied again from the article template. The scanner now also finds a password in a
  `.netrc` file, on the keyword's line or the next, and a private key kept in a binary container. It
  reads a key in a wide spelling up to a bound of 8 MiB, and the gate refuses a push when such a run
  was cut there, whatever is acknowledged. The gate's report names every match instead of the first
  five.
- The secret scanner, its gate, their tests and the git hooks are copied again from the article
  template. The tests now stand in eight files, and the CodeRabbit configuration names all of them.
- `tools/check.mjs` and `tools/watch-sources.mjs` fetch one exact version of prettier, 3.10.3,
  instead of a major range and no version at all, so a new release cannot change the format check or
  run new code without a commit here. The sweep now also formats `REVALIDATION.md` on Windows, where
  the call failed silently. The format check refuses, by name, a tracked file whose name holds
  anything but letters, digits, `_`, `.`, `/` and `-`, so no file name can be read as a shell
  command.
- Not recorded when it shipped: version 2.0.7 already carried an earlier copy from the article
  template, in which the release-notes script deletes its temporary file only when the run created
  it and the CodeRabbit configuration reviews `scripts/` and `tools/`.
- `LICENSE` and `licence.md` now name the figures that are images among the documents, under CC
  BY-NC-ND 4.0. Before, the list named them in neither part. No other term changes.
- The tight-mesh row cites the Unity page by its own title, and two notes in `SOURCES.md` point at
  the lines of the standard where the quoted words stand. No rule and no value changes.

### Fixed

`SPRITE-DESIGN-DATUM.md`

- Layer B: the example of a value that sits on both axes is now the anchor's position inside the
  canvas, not a frame count.
- Layer B: the question the layer asks now adds "so that a wrong value would show", which its entry
  test already required. The text says that the unbounded register has no row for the anchor's
  position.
- Anchor tolerance register: "a fourth class of evidence" is now a class of its own.
- Tolerance register: "read the strength column" named a column that does not exist; the strength is
  the heading of the table. The heading "Derived arithmetic—a consequence of a real specification"
  now reads "worked out, not published as a number". The register keeps its 19 rows.

`CHECKLIST.md`

- The line on locomotion and action sets now names the two axes: alignment error is `xDir`, depicted
  movement is `inDir`.

`EXAMPLE-CONFORMANCE.md`

- The foot-centre reading is no longer called an `xDir` figure. The villager's walk (0.6 s) and the
  merchant's idle (1.2 s) are printed.
- The frame-count row of the unbounded register now names the `villager`'s walk of 6 frames beside
  the walk of 8.
- The untrimmed `wisp` sheet would be 263,040 B, over the 212,992 B of its frames, not "toward" it.
- A base of 2 px would change no verdict and a base of 0 would open five more. The text said that
  only `hero` slash could change.
- The record now says that it answers version 2.0.3 and that later changes to the standard are not
  carried into it, but for the screenshot aspect (`ERRATA.md`, E-018).

`SOURCES.md` and `README.md`

- The count of inline class tags is nine: seven `VENDOR_DOC` and two `RECOMMENDATION`. It said
  seven. S-035 and S-040 follow the standard, and the `line` column is taken again.
- The note on S-044 and S-045 said that both hold the half-texel explanation. S-044 does; the Vulkan
  page's section was not verified.
- The README's definition of a tolerance register value follows the standard's.
- The README's first line and its second point, and the abstract in `CITATION.cff`, said that nobody
  has published some values. They now say that no published one was found.

`ERRATA.md`

- E-008 to E-018 record the faults of 2.0.7 that this version corrects. `E-003` has one dated line.

## [2.0.7] - 2026-12-01

Replace seven unrecountable history counts with three countable figures

**Changed**

- The Provenance paragraph of the standard and of the README prints three countable figures in place
  of seven that no reader could recount: the lists behind them were never kept. The three are 6
  correction notes, 19 values in the tolerance register and 14 quantities in the unbounded register.
  Each has the command that counts it, `node tools/provenance-counts.mjs`, which fails if either
  file prints a different figure. `tools/check.mjs`'s third check compares the printed figures with
  the counts.
- `ERRATA.md` E-007 records the seven counts as a defect of 2.0.6.

PATCH—the standard's wording only. No published tolerance moves, and the Provenance paragraph's
narrative of the two rounds is kept. The earlier entries, which print the seven numbers, are history
and are not changed.

## [2.0.6] - 2026-12-01

Code under one Apache-2.0 licence, a security policy, a single top heading

**Changed**

- The code (`scripts/`, `tools/`, `.githooks/`, `.github/workflows/` and the configuration files) is
  under one licence, Apache-2.0 (`scripts/LICENSE`), replacing the MIT licence that `tools/LICENSE`
  granted for `tools/`, the workflows and the configuration files. Versions published before this
  change keep the licences they carried (MIT for the files that `tools/LICENSE` named). The
  document's licence is unchanged.
- Two internal tracker references were removed from `ERRATA.md` and `SOURCES.md`; the dates and
  rulings they sat beside are kept.
- The standard's ten part headings and their sections moved down one level, so the file has a single
  top-level heading (the title). No wording, rule id or anchor changed.
- The release scripts, the release and source-watch workflows and the git hooks are re-copied from
  the article template; they produce the same Release title and body as before from the same entry,
  and their comments lose the tracker's ticket ids and name the wide-text re-read. `.gitignore`'s
  comments take the template's wording, and the CodeRabbit configuration's header comments lose
  their ticket ids.

**Added**

- `SECURITY.md`.

## [2.0.5] - 2026-10-03

Correct the Pixel-exact row's source to Unity 2D Pixel Perfect

**The Pixel-exact rendering row named the wrong source.** Its source cell read "Google Play Console
Help", a store-listing page, for a fact that is Unity 2D Pixel Perfect's. Version 1.1.0 moved the
row into the place of a removed row and the row kept that row's source cell. Recorded as `E-006` in
`ERRATA.md`.

**Changed**

- The row's source reads "Unity 2D Pixel Perfect 5.0", as it did in 1.0.0.
- `SOURCES.md`: S-034 points at the row again (it was unresolved), and S-037, the citation of the
  removed "Store listing aspect targets" row, is marked as removed in 1.1.0 and no longer
  revalidated.
- `EXAMPLE-CONFORMANCE.md`: the example's hero canvas before its change was 48 × 56, which cannot
  hold the 3 px foot margin and the 54 px character it also states. The record now gives it as 48 ×
  57, and the three figures that follow are recomputed: the decode ceiling 787,968 B → 884,736 B
  (+96,768 B, +12.3%), and the portrait cover-crop 15.8% → 25.0% (+9.2 pp).
- Citations, `CITATION.cff` and the front matter now point at the `v2.0.5` tag.

PATCH—a citation is corrected and no value in the standard moves. The example's figures are the
example's own invented data, not values of the standard. A conformance claim against `2.0.4`
survives untouched.

## [2.0.4] - 2026-10-03

Narrow P3's WebView claim to the hosts the L3 table lists

**P3's WebView sentence claimed more than L3 shows.** P3 said "A WebView port keeps the same
renderer and the same contract", for any WebView. The L3 table, which is the evidence for that
sentence, lists one WebView row only: `WebView (Capacitor / Cordova)`, "binding—same engine". A
WebView host outside those two can bring its own renderer, and nothing in the standard shows the
contract holds there. Recorded as `E-005` in `ERRATA.md`.

**Changed**

- P3 now reads "A WebView port to a target L3 lists (Capacitor / Cordova) keeps the same renderer
  and the same contract; the standard makes no claim for any other WebView host." The L3 table is
  unchanged.
- Citations, `CITATION.cff` and the front matter now point at the `v2.0.4` tag.
- The `line` column of `SOURCES.md` moved by one for every row after P3.

PATCH—the correction narrows a sentence's stated scope and moves no value. A conformance claim
against `2.0.3` survives untouched, unless it relied on P3 for a WebView host L3 does not list.

## [2.0.3] - 2026-09-25

Narrow the Godot padding row to TileSetAtlasSource, value unchanged

**The Godot atlas-padding row named an engine where the documentation names a class.** The row read
"Atlas padding · 1 px · Godot", the way its three siblings read for Unity Sprite Atlas, libGDX
TexturePacker and TexturePacker, and a reader took it as Godot's default for atlas packing in
general. Godot documents that default on one class only: `TileSetAtlasSource.use_texture_padding`,
on by default, "an additional one pixel padding around each tile" (Godot 4.7, `stable`
documentation). Godot's generic sprite-sheet importer documents no padding property. Recorded as
`E-004` in `ERRATA.md`.

**Changed**

- The row now reads "Atlas padding around each tile · **1 px**, on by default · Godot 4.x
  TileSetAtlasSource", and a paragraph under the table states that it is the TileSet system's
  default and makes no claim about the general importer. **The value is unchanged.**
- The warning note under that table said every number there "measures the gap between two sprites
  sharing one texture". The Godot row is padding around each tile, so the note now says each number
  is a gutter inside one packed texture, between two sprites or, for Godot, around each tile.
- `SOURCES.md` S-041 carries the real locator. It had been recorded `UNREACHABLE`, because the
  earlier search looked at the generic importer, not at the class that carries the default. The
  negative result stays in that file as history.
- The `line` column of `SOURCES.md` moved with the paragraph above (S-043, S-044, S-045). The Unity
  and libGDX rows were re-read against their pages for the same defect and hold, so nothing else
  changed.
- Citations, `CITATION.cff` and the front matter now point at the `v2.0.3` tag.

PATCH—the correction narrows a row's stated scope and moves no value. A conformance claim against
`2.0.2` survives untouched.

## [2.0.2] - 2026-08-11

Cite the signed tag, not the site: anchors resolve only there

**The address this document told everyone to cite could not resolve a single rule.** 2.0.1 published
at a documentation site and said "rule ids are stable anchors: `#L1`, `#E3`, `#A2`". They are not,
there. That renderer strips explicit anchors and generates its own slugs, so every `#L1` in a
citation landed at the top of the page—silently, which is the worst way for a link to fail.

Measured on the served HTML of both surfaces, not inferred:

```
documentation site, rendered      0 of 13 rule anchors present
the file at a signed tag         13 of 13 present
```

An earlier check appeared to show the anchors surviving. It was wrong, because the tool used
converts a page to markdown before anyone looks at it—so it was reading the source both times rather
than the render. That is recorded because the mistake is the instructive part: a measurement is only
as good as the thing it actually touched.

**Changed**

- Citations now point at `SPRITE-DESIGN-DATUM.md` **at a signed tag**, which is where the anchors
  resolve. `CITATION.cff`, the front matter and `README.md` all say the same thing.
- The documentation site is described as what it is: a reading copy, convenient and **not** citable.
  Not hidden, not apologised for—a reader is told which surface answers which need.
- The repository is **public**. That is what makes a tagged file a citable address at all, and it
  closes the oldest gap here: a document that has instructed readers to "LINK to it and cite it"
  since 1.0.0 finally has somewhere to point that works.
- `.gitbook.yaml` and `SUMMARY.md` bound what the site publishes. It had been publishing every
  tracked file—including the caretaker's own seat definition and an internal audit report—as public
  pages nobody wrote for readers.
- The `check.yml` header is repaired. It had been wrong twice in opposite directions, first claiming
  no remote existed and then left half-written during that repair, and now records both.

PATCH—the fix is to citations and to how two files are described, not to any locked value.

## [2.0.1] - 2026-08-11

Publish at a documentation site and correct four stale files

The standard is now published at **https://hetcreep.gitbook.io/hetcreep-docs**, which is the first
time the instruction it has carried since 1.0.0—_"LINK to it and cite it"_—has had anything to point
at. The front matter and `CITATION.cff` now carry that address, and the front matter states what a
citation should look like: the id, the version, never the heading text.

Sponsors is wired where it can actually be seen. `FUNDING.yml` exists and says plainly in its own
comment that it is nearly inert—a private repository has no page for anyone to see a sponsor button
on, and the readers this standard is written for arrive at the documentation site instead. The ask
lives in `README.md`, which the site publishes, and it says there is no paywall behind it: the
document is free to read, cite and conform to, sponsored or not. The paid thing is a licence to
redistribute or adapt the document, which is a different transaction. Nothing was added to the
normative text but the address—a standard that asks for money inside its own rules is worth less
than one that does not.

PATCH, and the version moves at all only because `GOVERNANCE.md` says a released version is
immutable. 2.0.0 was tagged and pushed before these edits; changing its text and leaving the number
alone would have made the tag and the document disagree, which is precisely the failure the
immutability rule exists to prevent.

**Corrected—four places where a document described a world that had changed**

- `ERRATA.md`'s summary table still marked `E-001` and `E-002` as **reported** while their own
  entries said **corrected in 1.1.0**, and `E-003`'s state cell was empty. The table is what a
  reader scans first, so it was the copy most worth keeping right and the one that drifted.
- `.github/workflows/check.yml` opened by declaring the repository had no remote and the workflow
  had never run. Both stopped being true the moment it was pushed.
- `CITATION.cff` warned that nothing enforced the three copies of the version string. `check.mjs`
  check 4 has enforced it since the day it was written.
- `REVALIDATION.md` had an empty Sweeps section and said nothing about being empty. It now says so
  outright: no claim has been re-checked since publication, and an empty register states that better
  than a green tick would.

All four were found by the caretaker running offline, and all four are the same species—a sentence
that was true when written and quietly stopped being true. That is the thing this repository exists
to catch, so finding four of them inside its own files on day one is the expected number, not an
embarrassing one.

## [2.0.0] - 2026-08-11

Redefine the Layer B entry condition and revise its slot list

**`E-003`.** Layer B and the unbounded register were sorted on two different axes and the document
never said so, which made three quantities appear in both lists and read as a contradiction. For two
of them it was not one.

An opinion board of four independent seats—one deliberately blind to the framing, the options, and
the proposal on the table—was asked where the three belonged. All four rejected the question. The
discriminator in use, _did you measure it_, is not what separates these cases.

**Changed—the Layer B entry condition**

Was: a value enters Layer B only with a corpus measurement behind it. Now: a value enters Layer B
only if a **wrong** value would be a demonstrable error against something that exists independently
of the declaration.

A canvas declared at 63 px when the file ships 64 px is wrong, and anyone can open the file and show
it. Eight frames rather than twelve is not a wrong count—it is a different animation. The old test
admitted the second, because you can always count files; the new one does not, because counting them
proves nothing about which count was right.

The document also now states the axis outright: **Layer B asks whether the adopting project can
measure a value; the unbounded register asks whether anyone outside bounds it. A value may sit on
both**, and a frame count does.

**Changed—the slot list**

The direction-to-index mapping is no longer a Layer B slot. Nothing in the art can be measured to
produce "0 means south"; it is a label. It carries a warning the board surfaced that nobody had
raised: it is **free of external constraint and not free of cost**, because every filename already
delivered encodes it. Changing it is a breaking migration.

Each remaining slot now states its answer on both axes instead of sitting in a bare list.

**Changed—the promotion clause**

Promotion out of Layer C now takes the same evidence the entry condition asks for, so the two cannot
drift apart. And it says plainly that **promotion is not exclusion**—a value that earns Layer B
still belongs in the unbounded register if nobody outside bounds it. Without that sentence, the old
wording quietly recreated the same mis-sorting from the other direction.

**Added**

- A register row for the **number of directions in a set**. It had appeared exactly once in the
  whole document, in the slot list, and any repair that only moved slots would have lost it
  entirely.

**Why MAJOR**

The stated test is that a locked rule changes meaning **or** a published tolerance moves. The first
clause fires: the Layer B entry condition admits and excludes different values than it did. The
second fires too—a project that filed the direction-to-index mapping at Layer B, which the slot list
told it to do, stops conforming.

An earlier draft of this entry called it MINOR by arguing only the second clause and skipping the
first. The rule uses _or_, not _and_. Calling it MINOR because the document is one day old and
nobody outside has adopted it yet would have been choosing the number by convenience rather than by
the test—which is the habit this document exists to make harder.

## [1.1.0] - 2026-08-11

Correct two errata: Unreal texture ceiling and half-texel source

Two errata verified against their primary sources and corrected, plus the taxonomy defect that let
one of them hide. `ERRATA.md` keeps both entries permanently—1.0.0's text still says the wrong
thing, and anyone holding that version needs to be able to find out why.

**Corrected**

- **E-001**—the Unreal texture-ceiling row said 8192 was available "without an engine configuration
  change". Epic's own documentation says the opposite: it needs `MaxLODSize` set in
  `BaseDeviceProfiles.ini`, and without that an imported 8192 texture renders at 4096 **silently**.
  The row now states the condition and names the silence.
- **E-002**—the half-texel row attributed its explanation to Microsoft Learn's _Bilinear Texture
  Filtering_, a Direct3D 9 conceptual page that does not contain it. The statement was correct; the
  citation was not. Now sourced to _Coordinate Systems_ (Direct3D 10), which states
  `Left Texel # = floor(U − 0.5)` verbatim, and to the Vulkan specification. This was the second
  occurrence of a failure this document already records committing once, which is why both rows now
  carry their citation class.

**Changed—the taxonomy that let E-001 hide**

- The register section headed _"Hard — a gatekeeper or an API rejects violations"_ is now _"Hard —
  the violating result cannot exist"_, and states which of two mechanisms each row relies on: a
  gatekeeper refusing the upload, or the engine silently overriding you. The old wording tested for
  **rejection**, so a row whose engine quietly clamps you to half the size read as correctly filed.
  It was not, and that wording is what let it sit there unnoticed.
- The pixel-exact rendering row moved from _Hard_ to _Recommendation_. Nothing rejects, clamps, or
  detects a mismatched Pixels Per Unit—it renders, and it looks wrong. That is the Recommendation
  tier's definition, not Hard's.

**Why MINOR and not MAJOR**

The stated test for MAJOR is that a published tolerance moves and conforming work may stop
conforming. Neither happened. 8192 is still 8192; what changed is the condition attached to it and
the honesty of its strength class. Moving a row out of _Hard_ makes it **less** binding, so a
project that met the stricter reading still conforms. A correction that only loosens, or that adds
information about a third party's behaviour, does not break anyone downstream.

## [1.0.0] - 2026-08-11

Publish the first standalone edition without project references

First standalone publication. The document existed before this as an internal design lock inside one
game project; this release is that document with every project-specific reference removed, so it
stands on its own.

**Added**

- `README.md`, `AGENTS.md`, `CHECKLIST.md`—one entry point each for a human reader, an AI agent, and
  the person actually delivering art.
- The `datum` framing: the term is taken from dimensioning and tolerancing (ASME Y14.5, ISO 1101),
  where a datum is the exact reference every other feature is located from. A 2D character's is its
  foot line.

**Changed**

- `E2` and `E3` restored to reading order. `E3` had been appended ahead of `E2` in the source
  document.
- Layer B is now described as the _adopting project's_ measurement rather than one specific
  project's.
- The conformance section now describes how any project builds its own record, instead of pointing
  at one particular file.

**Licence**

- Standalone CC BY-NC-ND 4.0 rather than a carve-out from a surrounding MIT repository. The standing
  grant to Katomnoi Studio carries over unchanged, still without the right to sublicense or
  redistribute.
- Two limits added to the scope section that the earlier draft did not state: facts and measurements
  are not copyrightable, so independent re-measurement is expected and welcome; and short quoted
  passages from vendor documentation remain their owners' property, cited under fair dealing.

**Carried over unchanged from the source document**

Every number, every citation, every layer assignment, and every annotation of a point where an
earlier edition was wrong. The provenance is in `README.md`: 96 claims through adversarial
verification (44 held, 50 corrected, 2 unverifiable), then a second sweep finding 172 published
values, 72 quantities with no published source, and 12 overclaims caught.
