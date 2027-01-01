# ERRATA.md—defects found in published versions

The standard's culture is to annotate a point where it was wrong rather than quietly delete it.
Before publication that was done in place, in the text. After publication it cannot be: a released
version is frozen, because a project that wrote a conformance record against `1.0.0` has to be able
to open `1.0.0` and find the same document it conformed to. This file is where that culture goes
once annotating in place is no longer available.

**Entries are never removed. Not even rejected ones.** A rejected erratum keeps its evidence and the
reasoning that rejected it, and that reasoning is the only thing standing between the next reader
and an afternoon spent re-reporting something already settled. A register that quietly drops what it
decided against is a register nobody can audit—which is the failure this whole document exists to
avoid.

**Being listed here is not being fixed.** Nothing in this file changes `SPRITE-DESIGN-DATUM.md`. The
released text still says whatever it says; corrections ship in the next version. See
[`GOVERNANCE.md`](GOVERNANCE.md). To report something, see [`CONTRIBUTING.md`](CONTRIBUTING.md).

**Every entry pins the version it was found in and quotes the text**, because line numbers move. A
line number on its own is a reference that rots at the next edit, and an erratum nobody can locate
is an erratum that gets re-filed. The line numbers of the first two entries were first read against
the working tree on 2026-08-11, and are given at the tag since 3.0.1. They had already shifted by
roughly a hundred lines between those two being written and being filed, which is the argument for
this rule rather than a hypothetical version of it. **The quoted text is the locator. The line
number is a convenience.**

## States

| state                         | meaning                                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **reported**                  | Written down with its evidence. Nobody has ruled on it yet.                                                                                                                                       |
| **verified**                  | The owner has read the evidence and agrees the standard is wrong. What to do about it is not yet decided.                                                                                         |
| **rejected**                  | The owner has ruled that the standard stands—the source is wrong, not authoritative enough, or read wrong. Reasoning stays in the entry.                                                          |
| **corrected in `X.Y.Z`**      | The correction has shipped in that version. The entry stays here forever: the published text of every earlier version still says the wrong thing, and a reader holding one needs to find out why. |
| **held for the next version** | Verified, correction decided, waiting on a release. Until that release the published text still says the wrong thing.                                                                             |

---

## Register

| id              | location in `1.0.0`                                                                | what it is                                                                                                                                                                                                      | state                  |
| --------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| [E-001](#e-001) | `SPRITE-DESIGN-DATUM.md:630`                                                       | Unreal's 8192 ceiling **requires** a `BaseDeviceProfiles.ini` change, and an oversized import is silently clamped rather than rejected                                                                          | **corrected in 1.1.0** |
| [E-002](#e-002) | `SPRITE-DESIGN-DATUM.md:673`                                                       | The half-texel explanation is attributed to a page that does not contain it. The statement itself is correct                                                                                                    | **corrected in 1.1.0** |
| [E-003](#e-003) | `SPRITE-DESIGN-DATUM.md:464-470`, `:687-694`                                       | Layer B and the unbounded register are sorted on **two different axes**, printed as though they were one. Three quantities appear in both lists, and for two of them that is correct rather than contradictory. | **corrected in 2.0.0** |
| [E-004](#e-004) | `SPRITE-DESIGN-DATUM.md:705` (in `2.0.2`)                                          | The Godot atlas-padding row reads as an engine-wide default. Godot documents 1 px padding only for the TileSet atlas (`TileSetAtlasSource`). The number is right, the scope was too wide                        | **corrected in 2.0.3** |
| [E-005](#e-005) | `SPRITE-DESIGN-DATUM.md:304` (in `2.0.3`)                                          | P3 says any WebView port keeps the same renderer and contract. L3, its evidence, lists only Capacitor / Cordova. The claim was wider than the table                                                             | **corrected in 2.0.4** |
| [E-006](#e-006) | `SPRITE-DESIGN-DATUM.md:702` (in `2.0.4`)                                          | The Pixel-exact rendering row names Google Play Console Help as its source. The fact is Unity 2D Pixel Perfect's; the row took the source cell of the row it replaced in 1.1.0                                  | **corrected in 2.0.5** |
| [E-007](#e-007) | `SPRITE-DESIGN-DATUM.md:162-168` (in `2.0.6`)                                      | The Provenance paragraph prints seven counts that no reader can recount: the lists behind them were never kept                                                                                                  | **corrected in 2.0.7** |
| [E-008](#e-008) | `SPRITE-DESIGN-DATUM.md:292-298` (in `2.0.7`)                                      | P2 computes the resolution floor from the box width, not from the width the image is painted at                                                                                                                 | **corrected in 3.0.0** |
| [E-009](#e-009) | `SPRITE-DESIGN-DATUM.md:205-212` (in `2.0.7`)                                      | A1 calls a shared Pixels Per Unit its own rule at breaking strength; the register's row calls it a recommendation                                                                                               | **corrected in 3.0.0** |
| [E-010](#e-010) | `SPRITE-DESIGN-DATUM.md:546`, `:617`, `:622` (in `2.0.7`)                          | The foot measurement says that anyone can re-run it, that every figure is rounded up, and that nothing under one pixel can be seen. None of the three holds as written                                          | **corrected in 3.0.0** |
| [E-011](#e-011) | `CHECKLIST.md:3-66`, `:75-77` (in `2.0.7`)                                         | Eight statements of the checklist disagree with the standard, and it has no line for the resolution floor                                                                                                       | **corrected in 3.0.0** |
| [E-012](#e-012) | `SPRITE-DESIGN-DATUM.md:718` (in `2.0.7`)                                          | TexturePacker's "at least 2" is filed as a tool default. Its page publishes no default                                                                                                                          | **corrected in 3.0.0** |
| [E-013](#e-013) | `SPRITE-DESIGN-DATUM.md:688`, `:742` (in `2.0.7`)                                  | The Unreal row and the half-texel row each leave out a step that a reader needs                                                                                                                                 | **corrected in 3.0.0** |
| [E-014](#e-014) | `SPRITE-DESIGN-DATUM.md:218` and others (in `2.0.7`)                               | Five kinds of claim are wider than the evidence the document holds                                                                                                                                              | **corrected in 3.0.0** |
| [E-015](#e-015) | `SPRITE-DESIGN-DATUM.md:655-658` (in `2.0.7`)                                      | The action band is called wider than the truth. The fault it describes can only make the ceiling lower                                                                                                          | **corrected in 3.0.0** |
| [E-016](#e-016) | `SPRITE-DESIGN-DATUM.md:485-486`, `:767` (in `2.0.7`)                              | Frame count, number of directions, set length, cadence and the choice of a shared canvas are filed in Layer B. By the layer's own entry test they are Layer C                                                   | **corrected in 3.0.0** |
| [E-017](#e-017) | `EXAMPLE-CONFORMANCE.md:172` and others (in `2.0.7`)                               | The worked example miscounts its NPOT families, leaves the shadow sheet out of a total without saying so, and claims two results that it does not prove                                                         | **corrected in 3.0.0** |
| [E-018](#e-018) | `SPRITE-DESIGN-DATUM.md:683` and `:697`, `EXAMPLE-CONFORMANCE.md:640` (in `2.0.7`) | The Google Play screenshot aspect row states a 2 × limit; the page it cites, read 2026-12-10, gives 2.3 × for standard phone and tablet screenshots                                                             | **corrected in 3.0.0** |
| [E-019](#e-019) | `SPRITE-DESIGN-DATUM.md` (in `3.0.0`)                                              | The figure's note says that `tools/check.mjs` cross-checks the tolerance table. It never did                                                                                                                    | **corrected in 3.0.1** |
| [E-020](#e-020) | `SPRITE-DESIGN-DATUM.md` (in `3.0.0`)                                              | The foot measurement's heading says that the numbers can be checked. They cannot be worked again                                                                                                                | **corrected in 3.0.1** |
| [E-021](#e-021) | `EXAMPLE-CONFORMANCE.md:337` and others (in `3.0.0`)                               | The worked example says three things that the rest of its record does not bear                                                                                                                                  | **corrected in 3.0.1** |

---

<a id="e-001"></a>

### E-001 · Unreal's texture ceiling needs an `.INI` change, and nothing rejects you if you skip it

| field        | value                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 1.1.0**—verified against the primary source, then fixed                                      |
| **reported** | 2026-08-11, by the datum-caretaker, against primary sources                                                 |
| **found in** | 1.0.0                                                                                                       |
| **location** | `SPRITE-DESIGN-DATUM.md:630`—the tolerance register, under _Hard—a gatekeeper or an API rejects violations_ |
| **kind**     | **wrong fact**, and **wrong strength class**—two defects on one row                                         |

**What the standard says**

```
| Texture dimension ceiling | **8192 × 8192 px** without an engine configuration change | Unreal Engine, _Texture Format Support and Settings_ |
```

**What the source says**—vendor documentation. Epic Games, _Texture Format Support and Settings in
Unreal Engine_, fetched 2026-08-11 from
`https://dev.epicgames.com/documentation/en-us/unreal-engine/texture-format-support-and-settings-in-unreal-engine`:

> Unreal Engine supports texture resolutions from 1x1 up to 8192x8192 with some slight modifications
> to .INI files.

> With the release of UE 4.8 you can now modify your projects to use Textures up to 8192 in size
> without having to modify the C++ code by adding the following text to your projects
> **BaseDeviceProfiles.ini** file and setting the **MaxLODsize** to **8192**

> This has the side-effect that imported 8192 textures will only render up to mip1 of 4096.

The page gives the setting itself as
`TextureLODGroup_World=(MinLODSize=1,MaxLODSize=8192,LODBias=0,MinMagFilter=aniso,MipFilter=point)`
under `[/Script/Engine.TextureLODSettings]`, and says the editor must be restarted afterwards.

**The difference, on two axes**

1. **The fact is inverted.** The register offers the ceiling as available _without an engine
   configuration change_. Epic's own sentence is that reaching it takes "some slight modifications
   to .INI files"—specifically `MaxLODSize` in `BaseDeviceProfiles.ini`, then a restart. The
   register states the opposite of the source it cites.

2. **The row is in the wrong strength class.** It sits under _Hard—a gatekeeper or an API rejects
   violations_, and **nothing here rejects anything.** An oversized import is accepted and then
   silently clamped: in Epic's words it "will only render up to mip1 of 4096", half the dimension
   the artist delivered, with no error at the point of failure. The Unity row immediately above it
   (`:629`) is a genuine rejection—"importer will not accept larger"—and filing the two together
   tells a reader they will be stopped when in fact they will be quietly downscaled.

   This is the more expensive half of the defect. A rejection is found in minutes by the person who
   caused it. A silent clamp is found weeks later by someone asking why the art looks soft, and the
   register is what they consulted to decide it would be fine.

**Not resolved here.** Epic's page is internally awkward: it also says the 14-mip default
"effectively limits the largest rendered texture to 8192 (1x1 to 8192x8192 is 14 mips)" one sentence
before saying an imported 8192 renders at 4096. Nothing above rests on that sentence. The `.INI`
requirement and the silent clamp are each stated unambiguously and are what this entry reports;
reconciling Epic's mip arithmetic with itself is not this register's job.

---

<a id="e-002"></a>

### E-002 · The half-texel row cites a page that does not contain the explanation

| field        | value                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 1.1.0**—verified against the primary source, then fixed                          |
| **reported** | 2026-08-11, by the datum-caretaker, against primary sources                                     |
| **found in** | 1.0.0                                                                                           |
| **location** | `SPRITE-DESIGN-DATUM.md:673`—the tolerance register, under _Derived arithmetic_                 |
| **kind**     | **wrong citation, correct substance**—a lesser defect than E-001, and deliberately filed as one |

**What the standard says**

```
| Half-texel offset | index-space `n − 0.5` and continuous texel-space `n` are the same point; a 0.5 gap between the two conventions is the half-texel offset, not a discrepancy (Microsoft Learn, _Bilinear Texture Filtering_) |
```

**What the cited page says**—vendor documentation. Microsoft Learn, _Bilinear Texture Filtering
(Direct3D 9)_, fetched 2026-08-11 from
`https://learn.microsoft.com/en-us/windows/win32/direct3d9/bilinear-texture-filtering` (page
metadata: Direct3D 9, conceptual, 513 words, last updated 2025-03-11).

The full text was fetched and read. It is a Direct3D 9 conceptual article that walks one 4×4 texture
through point and bilinear sampling and shows the weighted colour averages at three UV coordinates.
Its nearest approach to the subject is:

> Each texel is defined at the exact center of a grid cell

It contains **no index space, no continuous texel space, no statement that the two are the same
point, no 0.5 gap between conventions, and no `floor(U − 0.5)`.** The explanation attributed to it
is not on it.

**Where the substance actually comes from**—vendor documentation, and the closest thing to a
normative statement Microsoft publishes on this. Microsoft Learn, _Coordinate Systems
(Direct3D 10)_, fetched 2026-08-11 from
`https://learn.microsoft.com/en-us/windows/win32/direct3d10/d3d10-graphics-programming-guide-resources-coordinates`:

> For a normalized coordinate:
>
> - Point sampling: Texel # = floor(U \* Width)
> - Linear sampling: Left Texel # = floor(U \* Width), Right Texel # = Left Texel # + 1
>
> For a scaled coordinate:
>
> - Point sampling: Texel # = floor(U)
> - Linear sampling: Left Texel # = floor(U - 0.5), Right Texel # = Left Texel # + 1

That is the register's claim, stated where the register should have pointed.

**Severity, stated plainly.** The register's statement is **true**, and this entry does not dispute
it. What is wrong is the attribution. That is a smaller defect than E-001, where the fact itself is
false and a reader acting on it ships broken art. It is not nothing, though: a reader who follows
the citation to check the claim lands on a Direct3D 9 tutorial about colour blending, verifies
nothing, and is left trusting the document instead of checking it. Trust is the one thing this
document declines to run on.

**This is the second occurrence of the same failure.** The standard's own third standing rule, at
`SPRITE-DESIGN-DATUM.md:147-149`, records that it "has already mis-attributed a tutorial sentence to
'the spec' once". This is that again—a Direct3D 9 tutorial cited for a coordinate-system rule—in the
register the rule was written to protect. Filed as a repeat rather than an isolated slip, because
one is an error and two is a class, and a class is something the release check should be catching
rather than a reader.

**What was not checked.** The register's substance is also supportable from the Vulkan
specification's texel-coordinate section, and that was **not verified**: Khronos returned HTTP 403
to the chunked spec build on 2026-08-11. The Direct3D 10 page above was fetched and is quoted
verbatim. The Vulkan half is recorded as unverified rather than assumed.

---

<a id="e-003"></a>

### E-003 · Layer B and the unbounded register sort on different axes, and the document never says so

| field        | value                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------ |
| **state**    | **corrected in 2.0.0**—the board reported it, the owner ruled, the standard changed              |
| **reported** | 2026-08-11, by an opinion board of four independent seats, one of them blind to the framing      |
| **found in** | 1.0.0, 1.1.0                                                                                     |
| **location** | `SPRITE-DESIGN-DATUM.md:464-470` (the Layer B slot list) and `:687-694` (the unbounded register) |
| **kind**     | **structural**—not a wrong value, a wrong question                                               |

**What the standard says**

Layer B lists five slots and closes with an entry condition:

> A value enters Layer B only with a corpus measurement behind it, not a rationale.

Three of those five also appear as rows in the unbounded register, which is Layer C. Read as a
contradiction, that looks like three rows filed in two places at once.

**What is actually wrong**

It is not a filing error. **The two lists are answering different questions**, and the document
prints them as though they were the same question.

```
Layer B asks             can the ADOPTING PROJECT measure this against its own material?
the unbounded register   does any EXTERNAL BODY bound this?
```

Those are orthogonal. The register's own stated reasons prove it—every one of them is about external
non-boundedness and none is about internal non-measurability:

> "An animation-density choice traded against file count and RAM. Tools publish frame _ordering_
> support and never a frame _count_ — there is no interoperation surface."

That says no vendor cares. It does not say the project cannot count its own files.

So a value can be **internally measurable and externally unbounded at the same time**, and two of
the three overlaps are exactly that. Their appearance in both lists is correct. What is missing is
the sentence saying it is allowed.

**The three, separated**

| quantity                   | can the project measure it?                                                                 | does anything external bound it? | belongs                                 |
| -------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- | --------------------------------------- |
| direction-to-index mapping | **no**—no instrument can output "index 0 means north" from pixels; it is a bare label       | no                               | **C only.** The one genuine mis-filing. |
| frame count per direction  | **yes**—`ls \| wc -l`, fewer free parameters than reading a canvas size out of a PNG header | no                               | **both, legitimately**                  |
| playback cadence           | **yes**—a stored, re-derivable configuration value                                          | no                               | **both, legitimately**                  |

**Evidence the "measurable" half of the obvious fix does not hold either**

The obvious repair—keep the two slots that are "genuinely measurable" and move the other three
out—fails on its own premise. `EXAMPLE-CONFORMANCE.md:718` files **canvas dimensions at C**, not B,
and says why at `:736-738`:

> Canvas dimensions are a milder case of the same thing: a canvas is agreed before the first frame
> exists, so there is no corpus to measure at the moment the decision is made. Ours are measurable
> now, after the fact, and that is not the same as having been derived from a measurement.

So the repository's own worked record already disagrees that canvas dimensions sit cleanly at B.
Anchor position is the only slot with an uncontested chain, and even that has a stated failure case
in the same file: a hovering character has no ground contact for the instrument to find.

**A second mechanism keeps the ambiguity alive whatever the slot list says**

`SPRITE-DESIGN-DATUM.md:482-483`:

> **Promoting a value from C to B requires a corpus measurement. Promoting it to B-ext requires a
> named external exemplar. Neither can be done with an argument alone.**

Move frame count to C and this clause immediately licenses a reader to move it back, because
counting the shipped files **is** a corpus measurement on its face. Two readers, the same frozen
text, two defensible answers—which is the divergence the Conformance section exists to forbid.
Editing the slot list alone cannot close it.

**Smaller defects found while establishing the above**

- `EXAMPLE-CONFORMANCE.md:713` says the project "could not file three of them where we were told
  to". Its table two paragraphs later files **four** of five at C. Off by one, in the repository's
  only worked model. `tools/check.mjs`'s count-word check cannot see it: the count word is followed
  by a table, and the check only fires on an ordered list.
- **`direction count`**—4 directions versus 8, as distinct from the index mapping—appears exactly
  once in the whole document, in the Layer B slot list. The unbounded register has no row for it.
  Any repair that only moves slots out of B leaves it with no home at all.
- Nothing mechanical depends on any of this. `tools/check.mjs` matches rule ids with `[APLE]\d`, so
  **`B` and `C` cannot match by construction**—no check has ever inspected Layer B or C content.
  Verified by applying the slot-list edit to a scratch copy: `6/6 checks pass`, before and after,
  identically.

**What the board converged on**

Four seats, one of which never saw the options or the proposal, and all four landed on the same
diagnosis: the discriminator in use—_did you measure it_—is not the discriminator that separates
these cases. The blind seat put the real one plainly:

> A wrong value is either a bug against a fact that exists independent of the declaration, or it is
> a different, equally legitimate design. If every candidate value is an equally legitimate design,
> the quantity cannot be measured into Layer B no matter how mandatory it is to pick one.

Eight frames or twelve, digit 2 or digit 5 for "down", 12 fps or 8—none of these has a fact behind
it to be wrong against. They are chosen, not measured well or badly. A canvas of 63 px when the file
ships 64 px **is** a bug; feet declared at row 10 that render at row 40 **is** a bug. That test
separates the cases; "did you measure it" does not.

**One consequence nobody had raised**

The direction-to-index mapping is **load-bearing at rest**. Shipped filenames already encode it, so
Layer C's "free to change" is true about external constraint and false about cost: changing it
invalidates every file already delivered under the old mapping. If it moves to C, that has to move
with it, or the document tells someone a migration is free when it is not.

**For the owner**

This is frozen content and the fix is a judgement about what the standard means, not a correction of
a fact. Reported, not proposed. Three things a ruling would need to settle: whether appearing in
both lists is legitimate and should be said out loud; whether the Layer B entry condition should be
re-cut on "would a wrong value be a bug" rather than "did you measure it"; and where
`direction count` lives, since today it lives in exactly one sentence.

**Added 2026-12-30.** Version 3.0.0 takes back what this entry and its ruling said of the frame
count and of the playback cadence (Layer B): both are Layer C. See `CHANGELOG.md`, entry 3.0.0, item
1, and [E-016](#e-016).

---

<a id="e-004"></a>

### E-004 · The Godot atlas-padding row states a TileSet-atlas default as if it were Godot's

| field        | value                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 2.0.3**—the owner ruled the row's story be rewritten, 2026-09-05; the number stays |
| **reported** | 2026-09-25, while applying the owner's ruling, against primary sources                            |
| **found in** | 2.0.2 (earlier versions were not checked)                                                         |
| **location** | `SPRITE-DESIGN-DATUM.md:705`—the tolerance register, under _Tool default_                         |
| **kind**     | **over-general scope**, correct number                                                            |

**What the standard says**

```
| Atlas padding | **1 px** | Godot |
```

Its three sibling rows name the tool they are read from (Unity Sprite Atlas, libGDX TexturePacker,
TexturePacker). This one names only the engine, so a reader takes it as Godot's default for atlas
packing in general.

**What the source says**—vendor documentation. Godot Engine 4.7 (`stable`), class reference for
`TileSetAtlasSource`, fetched 2026-09-25 from
`https://docs.godotengine.org/en/stable/classes/class_tilesetatlassource.html`:

> `bool use_texture_padding = true`

> If `true`, generates an internal texture with an additional one pixel padding around each tile.
> Texture padding avoids a common artifact where lines appear between tiles.

**What is actually wrong**

The number is right and the default is real: 1 px, on by default. The scope is wrong. The property
belongs to Godot's TileSet system. Godot's generic sprite-sheet importer,
`ResourceImporterTextureAtlas`, documents four import properties and none of them is a padding, so a
sentence about "Godot" does not describe it. An earlier pass at `SOURCES.md` searched that importer,
found nothing, and recorded the row `UNREACHABLE`, while the standard printed the value anyway. Both
halves were the same mistake: the row was never tied to the class that carries the default.

**What changes in 2.0.3**

The row names its class (`Godot 4.x TileSetAtlasSource`, "around each tile", "on by default"), a
paragraph under the table states the scope, and `SOURCES.md` S-041 carries the real locator. The
warning note under that table said every number there "measures the gap between two sprites sharing
one texture", which the Godot row contradicts; it now says each is a gutter inside one packed
texture, between two sprites or, for Godot, around each tile. The value stays 1 px. The Unity and
libGDX rows were re-read against their pages for the same defect and hold: each row already names
the tool whose settings it reads.

---

<a id="e-005"></a>

### E-005 · P3 promises the same renderer for every WebView, and L3 shows it for two

| field        | value                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 2.0.4**—the owner signed the narrowing, 2026-10-03                              |
| **reported** | 2026-10-02, by a CodeRabbit review of the repository, read against the standard's own L3 table |
| **found in** | 2.0.3 (earlier versions were not checked)                                                      |
| **location** | `SPRITE-DESIGN-DATUM.md:304`—P3, Render target                                                 |
| **kind**     | **over-general scope**, no value involved                                                      |

**What the standard says**

```
A WebView port keeps the same renderer and the same contract.
```

**What the evidence says**—the standard's own L3 table, the only place a WebView target is assessed:

```
| WebView (Capacitor / Cordova)  | binding—same engine | binding |
```

**What is actually wrong**

L3 shows the contract holding for one WebView row, Capacitor / Cordova, and P3 generalised it to
every WebView. A host that brings its own renderer is not covered by anything the standard shows.
The statement may be true more widely; the standard does not show it, so it does not say it.

**What changes in 2.0.4**

P3 names the targets L3 lists and states that it makes no claim for any other WebView host. L3 is
unchanged.

---

<a id="e-006"></a>

### E-006 · The Pixel-exact rendering row names Google Play as its source

| field        | value                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 2.0.5**—the owner signed the correction, 2026-10-03                                       |
| **reported** | 2026-10-03, by a review of the conformance example, read against the standard's history and `SOURCES.md` |
| **found in** | 2.0.4; present since 1.1.0                                                                               |
| **location** | `SPRITE-DESIGN-DATUM.md:702`—Recommendation, Pixel-exact rendering                                       |
| **kind**     | **wrong source attribution**, no value involved                                                          |

**What the standard says**

```
| Pixel-exact rendering | one identical Pixels Per Unit across every sprite in a scene—nothing rejects, clamps, or detects a mismatch; it renders and looks wrong | Google Play Console Help |
```

**What the evidence says**—version 1.0.0, where the row sat among the hard limits:

```
| Pixel-exact rendering | **one identical Pixels Per Unit across every sprite in a scene** | Unity 2D Pixel Perfect 5.0 |
```

The same package is the one A1 quotes (`SOURCES.md`, S-006). Google Play Console Help is the page
the standard cites for store-listing assets.

**What is actually wrong**

Version 1.1.0 moved this row to the Recommendation table, into the place of a row it removed, "Store
listing aspect targets", whose source was Google Play Console Help. The moved row kept that source
cell. The value was never affected; the attribution was. `SOURCES.md` went on mapping the line to
the removed row (S-037) and could not find the Unity citation (S-034, recorded as unresolved).

**What changes in 2.0.5**

The row's source reads "Unity 2D Pixel Perfect 5.0" again. In `SOURCES.md`, S-034 points at the row
and S-037 is marked as removed in 1.1.0.

---

<a id="e-007"></a>

### E-007 · The Provenance paragraph prints seven counts that no reader can recount

| field        | value                                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| **state**    | **corrected in 2.0.7**—the owner ruled the counts be replaced, 2026-12-01                                                |
| **reported** | 2026-12-01, found in review of the Provenance paragraph and ruled by the owner the same day                              |
| **found in** | 2.0.6                                                                                                                    |
| **location** | `SPRITE-DESIGN-DATUM.md:162-168` (the Provenance block quote), and the same figures in `README.md`, section "Provenance" |
| **kind**     | **unrecountable figure**—a number a reader cannot reconstruct from anything the standard holds                           |

**What the standard says**

> … **96 claims: 44 held, 50 corrected, 2 unverifiable** … **172 published values found, 72
> quantities with no published source, 12 overclaims caught by a sceptic.**

**What is actually wrong**

The seven counts describe the two verification rounds. The item lists of those rounds were never
kept in this repository, so no reader can recount a single one of them, and the document prints
numbers it cannot show. The standard's own rule is that a number a reader cannot reconstruct is the
defect.

**What changes in 2.0.7**

The paragraph prints three figures a reader can recount from the document itself, each with the
command that counts it: 6 correction notes, 19 values in the tolerance register and 14 quantities in
the unbounded register (`node tools/provenance-counts.mjs`). The narrative of the two rounds stays.
The seven counts remain in the text of `2.0.6` and in the history of `CHANGELOG.md`, which are
frozen: a reader holding `2.0.6` finds them there.

---

<a id="e-008"></a>

### E-008 · P2 computes the floor from the box, not from the image

| field        | value                                                                |
| ------------ | -------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30 |
| **reported** | found in a second reading of the published text, 2026-12-30          |
| **found in** | 2.0.7 (earlier versions were not checked)                            |
| **location** | `SPRITE-DESIGN-DATUM.md:292` and `:296-298`—P2, Resolution floor     |
| **kind**     | **wrong formula**, and it can turn a verdict both ways               |

**What the standard says**

> Compute the required device pixels as `CSS box width × devicePixelRatio`

> **Include any runtime scale factor in the box width.**

**What is actually wrong**

The width of the box is not the width of the image. A 512 × 512 image fitted inside a 1024 × 500 box
is painted 500 px wide, so at a `devicePixelRatio` of 1 it needs 500 px. The formula asks for 1024.
An image that is painted wider than its box needs more than the formula asks for.

**What changes in 3.0.0**

P2 reads `painted width × devicePixelRatio`. The painted width is the CSS width the image is really
drawn at, with any runtime scale included, once.

---

<a id="e-009"></a>

### E-009 · A1 and the register give one convention two strengths

| field        | value                                                                       |
| ------------ | --------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30        |
| **reported** | found in a second reading of the published text, 2026-12-30                 |
| **found in** | 2.0.7 (earlier versions were not checked)                                   |
| **location** | `SPRITE-DESIGN-DATUM.md:205-212` (A1) and `:708` (the Recommendation table) |
| **kind**     | **contradiction**, no value involved                                        |

**What the standard says**

> **External corroboration at BREAKS_IF_VIOLATED strength**, inside a vendor's own pixel-exact
> pipeline:

> A single px→world scale shared by every sprite in a scene is the same invariant this rule states,
> from the other direction.

The register files the same convention under Recommendation:

> nothing rejects, clamps, or detects a mismatch; it renders and looks wrong

**What is actually wrong**

They are two conventions. A shared Pixels Per Unit fixes how pixels turn into world units; A1 is
about aspect ratio. A scene can hold two values and break no aspect ratio, and a scene with one
value still breaks A1 where a consumer stretches a sprite.

**What changes in 3.0.0**

A1 calls the convention a related vendor recommendation, not the same rule. The register's row is
unchanged.

---

<a id="e-010"></a>

### E-010 · The foot measurement leaves its rounding open, and says that it does not

| field        | value                                                                         |
| ------------ | ----------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30          |
| **reported** | found in a second reading of the published text, 2026-12-30                   |
| **found in** | 2.0.7 (earlier versions were not checked)                                     |
| **location** | `SPRITE-DESIGN-DATUM.md:546`, `:617` and `:622`—the anchor tolerance register |
| **kind**     | **incomplete method**, and a rounding sentence that can turn a verdict        |

**What the standard says**

> with an instrument stated precisely enough that anyone can re-run it.

> Every figure is the **p90 of the external corpora**, rounded up to a whole pixel.

> 24–82 px tall and cannot resolve drift finer than one pixel.

**What is actually wrong**

The foot band is 3.75% of character height. For a character 24 px tall that is 0.9 of a row, and the
method does not say what to do with the part of a row. "Every figure" takes in the two ceilings
given as a share of character height. A reader who rounds 27% of 24 px, which is 6.48 px, up to 7 px
passes feet that move 7 px. And `xDir` compares mean foot lines: the mean of several frames can
differ by less than one pixel.

**What changes in 3.0.0**

The method says that it gives no rule for the part of a row and that the adopting project states its
own. Only the pixel figures are rounded up; a share of height is not. The sentence about one pixel
speaks of single frames.

---

<a id="e-011"></a>

### E-011 · The checklist disagrees with the standard it points at

| field        | value                                                                 |
| ------------ | --------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the corrections, 2026-12-30 |
| **reported** | found in a second reading of the published text, 2026-12-30           |
| **found in** | 2.0.7 (earlier versions were not checked)                             |
| **location** | `CHECKLIST.md`, at the lines given in the table                       |
| **kind**     | **contradiction** between two files; the standard's rules are right   |

| line | what the checklist says                                                          | what is wrong                                                           | what 3.0.0 says                                                         |
| ---- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 3    | "Every line points at a rule in"                                                 | Several lines carry no pointer.                                         | A line that carries a pointer points into the standard.                 |
| 6    | "**None of these fail loudly.**"                                                 | A missing file is a 404, as the checklist says itself at line 47.       | A missing file is left out, and so is what a project's own check finds. |
| 18   | "and this one does"                                                              | The checklist cannot know what the reader's project chose.              | The words are gone.                                                     |
| 22   | "One set of files feeding several consumers with different boxes is the failure" | `L1` allows it, with matching art or with a stated compensation.        | Several boxes are allowed, on the conditions of `L1`.                   |
| 41   | "when it turns is an anchor error, not a style choice."                          | The standard states no rule and no tolerance for the horizontal centre. | It is advice.                                                           |
| 56   | "Nothing was re-cropped or re-canvased to make one consumer look right."         | `L2` allows it and asks for a record and a list of consumers.           | A crop or a resize is allowed and owes both, in the same commit.        |
| 64   | "All of it is acceptable if the code side knows in"                              | Only a Layer C value may be changed by saying so.                       | Stating it is enough for a Layer C value only.                          |
| 75   | "Sizes come from the art, not from the box."                                     | `E3` speaks of a sprite drawn into a 3D scene.                          | The line says so.                                                       |

The checklist had no line for the resolution floor (`P2`). 3.0.0 adds one: each state, at its
largest painted width.

---

<a id="e-012"></a>

### E-012 · TexturePacker's "at least 2" is not a default

| field        | value                                                                     |
| ------------ | ------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30      |
| **reported** | found in a second reading of the published text, 2026-12-30               |
| **found in** | 2.0.7 (earlier versions were not checked)                                 |
| **location** | `SPRITE-DESIGN-DATUM.md:718`—the tolerance register, under _Tool default_ |
| **kind**     | **wrong strength class**, correct number                                  |

**What the standard says**

```
| Atlas padding                        | **"at least 2"**        | TexturePacker                |
```

**What is actually wrong**

TexturePacker's page gives "at least" guidance and publishes no default value (`SOURCES.md`, S-040).

**What changes in 3.0.0**

The row stands in the Recommendation table. The number is the same.

---

<a id="e-013"></a>

### E-013 · Two rows leave out a step

| field        | value                                                                                  |
| ------------ | -------------------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the corrections, 2026-12-30                  |
| **reported** | found in a second reading of the published text, 2026-12-30                            |
| **found in** | 2.0.7 (earlier versions were not checked)                                              |
| **location** | `SPRITE-DESIGN-DATUM.md:688` (Unreal's texture ceiling) and `:742` (Half-texel offset) |
| **kind**     | **incomplete instruction**, and one citation that was not verified                     |

**What the standard says**

> **8192 × 8192 px**, and only **with** an `.INI` change—set `MaxLODSize` in
> `BaseDeviceProfiles.ini`.

> “Linear sampling: Left Texel # = floor(U − 0.5)” · Vulkan specification, texel coordinate systems)

**What is actually wrong**

The first does not say what to set `MaxLODSize` to, or that the editor must be restarted; E-001
gives both from the vendor's page. The second does not say that the formula takes a scaled
coordinate. With a normalized one it gives the wrong texel. The Vulkan section it cites was never
verified (E-002).

**What changes in 3.0.0**

The Unreal row says to set `MaxLODSize` to 8192 and restart the editor. The half-texel row says that
the formula is for a scaled coordinate, and that the Vulkan section was not verified.

---

<a id="e-014"></a>

### E-014 · Five kinds of claim are wider than their evidence

| field        | value                                                                            |
| ------------ | -------------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the corrections, 2026-12-30            |
| **reported** | found in a second reading of the published text, 2026-12-30                      |
| **found in** | 2.0.7 (earlier versions were not checked)                                        |
| **location** | `SPRITE-DESIGN-DATUM.md`, at the lines given in the table, and `README.md:24-26` |
| **kind**     | **over-general scope**; no tolerance value named here changes                    |

| line              | what the standard says                                                                                                                                       | what is wrong                                                                                                              | what 3.0.0 says                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 246, 740          | "Block compression—no divisibility requirement"; "bytes—any `w`, `h`"                                                                                        | True of ASTC only. BCn on Direct3D 11 and earlier needs a multiple of four.                                                | Both name ASTC, on vendor-level evidence.                                           |
| 218, 706          | "Power-of-two dimensions are recommended by every engine and required by none on a modern target."; "Unity, corroborated by Godot and Unreal"                | Only a Unity page is held, and no source was held for "required by none".                                                  | Unity recommends them; nothing here requires them on a WebGL2 or WebGPU target.     |
| 476-478           | "the only external bounds on canvas dimensions are **upper ceilings** (see the register) and the NPOT recommendation"                                        | One format, API or feature can set a condition too.                                                                        | It names two: the multiple of four for BCn, and 32 × 32 px for a tight sprite mesh. |
| 542-544, 756, 757 | "The sweep confirmed that no tool publishes a cross-frame anchor tolerance"; "Four tools were checked"; "five tools, zero published tolerances"              | The sweep saw the tools it checked, not every tool. The two counts disagree, and the list was not kept.                    | None was found among the tools that were checked, and no count is given.            |
| 672, 694-695, 735 | "Every row carries its source and its strength."; "Each row below says which mechanism applies."; "Derived arithmetic—a consequence of a real specification" | Some rows are worked out here, two of them on vendor evidence, and only the three engine rows say which mechanism applies. | A row carries its source or its derivation, and the three engine rows are named.    |

`README.md:24-25` of 2.0.7 said "**no engine, no atlas packer, and no store publishes that
number.**" It is corrected in the same way.

---

<a id="e-015"></a>

### E-015 · The action ceiling may be lower than the truth, not wider

| field        | value                                                                   |
| ------------ | ----------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30    |
| **reported** | found in a second reading of the published text, 2026-12-30             |
| **found in** | 2.0.7 (earlier versions were not checked)                               |
| **location** | `SPRITE-DESIGN-DATUM.md:655-658`—Provenance and limits of these numbers |
| **kind**     | **reversed direction**, the published value stays                       |

**What the standard says**

```
                filenames in Wesnoth, which is coarser — a drawn-bow "attack" whose feet
                never move was classified as action, so the action band is, if anything,
                slightly wider than the truth
```

**What is actually wrong**

Sets whose feet never move can only lower a p90 or leave it. If they do anything to the ceiling on
depicted movement, they make it too low.

**What changes in 3.0.0**

The text says that the ceiling is, if anything, lower than the truth, and that by how much was not
measured. It stays at 23% of character height.

---

<a id="e-016"></a>

### E-016 · Choices are filed as measurements

| field        | value                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the correction, 2026-12-30                     |
| **reported** | found in a second reading of the published text, 2026-12-30                              |
| **found in** | 2.0.7 (earlier versions were not checked)                                                |
| **location** | `SPRITE-DESIGN-DATUM.md:485-486` (the Layer B slots) and `:767` (the unbounded register) |
| **kind**     | **wrong layer**, no value involved                                                       |

**What the standard says**

> - frame count per direction, and the number of directions—**measurable; bounded by nobody**
> - animation-set lengths and playback cadence—**measurable; bounded by nobody**

> A project may still adopt the stricter rule—but as its own Layer B choice, not as a standard.

**What is actually wrong**

The same section says that a value enters Layer B only if a wrong value would be a demonstrable
error, and gives the case itself: "eight frames rather than twelve is not a wrong count—it is a
different animation". The slot list does not follow that test. The choice to share one canvas across
a set is a choice of the same kind.

**What changes in 3.0.0**

All five are Layer C. The anchor's position and the canvas dimensions stay in Layer B. This takes
back what [E-003](#e-003) said of the frame count and of the playback cadence.

---

<a id="e-017"></a>

### E-017 · Counts and results in the worked example

| field        | value                                                                 |
| ------------ | --------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner accepted the corrections, 2026-12-30 |
| **reported** | found in a second reading of the published text, 2026-12-30           |
| **found in** | 2.0.7 (earlier versions were not checked)                             |
| **location** | `EXAMPLE-CONFORMANCE.md`, at the lines given in the table             |
| **kind**     | **wrong count and overstated results**; no rule involved              |

| line | what the example says                                                          | what is wrong                                                                | what 3.0.0 says                                                                        |
| ---- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 172  | "Four of six canvases are NPOT on at least one side"                           | It counts canvas sizes against families.                                     | Five of six families are, on four of the five canvas sizes.                            |
| 250  | "4,022,272 B = 3,928 KiB = 3.84 MiB."                                          | It does not say that the `wisp`'s shadow sheet is left out.                  | It is the sum of the frames of the six body sheets; the shadow sheet is 16,384 B more. |
| 507  | "the wisp separates from its own shadow by up to 4 px during the float cycle." | 4 px is the range of the heights. How far the anchor moves was not measured. | The `wisp` can separate from its shadow, by an amount not measured.                    |
| 797  | "integer-scale display mode with letterboxing, ~1 day"                         | It closes only the whole-number half of `P2`.                                | It says so: the floor half stays open.                                                 |

---

<a id="e-018"></a>

### E-018 · The Google Play screenshot aspect row states a 2 × limit; the cited page, read 2026-12-10, gives 2.3 ×

| field        | value                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.0**—the owner ruled the correction on 2026-12-10                                                                                         |
| **reported** | 2026-12-10, found in the 90-day revalidation of `SOURCES.md` and ruled by the owner the same day                                                            |
| **found in** | 2.0.7                                                                                                                                                       |
| **location** | `SPRITE-DESIGN-DATUM.md:683` and `:697`, and `EXAMPLE-CONFORMANCE.md:640`                                                                                   |
| **kind**     | **source differs**—the cited page, read 2026-12-10, does not say what the row says; whether the page changed or the row was misread in 2026-08 is not known |

**What the standard says**

> **max dimension ≤ 2 × min dimension**—any aspect from 1:2 to 2:1 (`SPRITE-DESIGN-DATUM.md:683`)
>
> **The 2:1 ratio rule is the strongest evidence this register contains**—it is a published
> tolerance expressed as a range rather than a point, by a gatekeeper that enforces it.
> (`SPRITE-DESIGN-DATUM.md:697`)
>
> Store screenshot, aspect (≤ 2:1) (`EXAMPLE-CONFORMANCE.md:640`)

**What the source says**

> For standard phone and tablet screenshots, the maximum dimension can't be more than 2.3 times as
> long as the minimum dimension.

Source: Google Play Console Help,
`https://support.google.com/googleplay/android-developer/answer/9866151?hl=en`, fetched
2026-12-10T01:53Z. Class: vendor documentation. The page carries no "twice". When the page changed
is not known, and this entry gives no date for the change.

**What changes in 3.0.0**

- The row: the value becomes max ≤ 2.3 × min for standard phone and tablet screenshots, any aspect
  from 1:2.3 to 2.3:1.
- The sentence under the table: the same claim, about the 2.3:1 rule.
- The worked example: `Store screenshot, aspect (≤ 2.3:1)`.

The text of `2.0.7` and earlier stays as it is. A reader holding one of those finds the 2 × limit
there.

---

<a id="e-019"></a>

### E-019 · The figure's note names a check that does not exist

| field        | value                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.1**—the owner accepted the correction, 2027-01-01                     |
| **reported** | found in a second reading of the published text, 2026-12-31                              |
| **found in** | 3.0.0; the sentence stands in 2.0.3 to 3.0.0                                             |
| **location** | `SPRITE-DESIGN-DATUM.md:628-631`—the note under the figure of the anchor tolerance table |
| **kind**     | **false assurance**, no value involved                                                   |

**What the standard says**

> The table is the citable source: it is what `tools/check.mjs` cross-checks, what a reader cites by
> line at a tag, and what a screen reader reads as cells.

**What is actually wrong**

`tools/check.mjs` never compared that table with anything. A changed figure in it passes every
check.

**What changes in 3.0.1**

The note drops the script and says that no script compares the figure with the table, or the table
with its measurements.

---

<a id="e-020"></a>

### E-020 · The foot measurement cannot be worked again

| field        | value                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------ |
| **state**    | **corrected in 3.0.1**—the owner accepted the correction, 2027-01-01                             |
| **reported** | found in a second reading of the published text, 2026-12-31                                      |
| **found in** | 3.0.0; the promise and the numbers stand since 1.0.0                                             |
| **location** | `SPRITE-DESIGN-DATUM.md:566`—the heading of the foot measurement's method, and its contents line |
| **kind**     | **overstated claim**; no number moves                                                            |

**What the standard says**

```
### Method—stated so the numbers can be checked, not trusted
```

**What is actually wrong**

The results per set and the way the p90 was taken were not kept. A reader can run the steps again
and cannot work out the five ceilings or the six correlations that the document prints.

**What changes in 3.0.1**

The heading says that the steps can be run again, and a sentence under it says when the measurement
was made and what was not kept. The old anchor stays.

---

<a id="e-021"></a>

### E-021 · Three sentences of the worked example

| field        | value                                                                |
| ------------ | -------------------------------------------------------------------- |
| **state**    | **corrected in 3.0.1**—the owner accepted the correction, 2027-01-01 |
| **reported** | found in a second reading of the published text, 2026-12-31          |
| **found in** | 3.0.0; all three stand since 1.0.0                                   |
| **location** | `EXAMPLE-CONFORMANCE.md`, at the lines given in the table            |
| **kind**     | **contradiction and unsupported claim**; no status changes           |

| line     | what the example says                                    | what is wrong                                                                          | what 3.0.1 says                                                                       |
| -------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 337      | "Our loader reads it for five of six families"           | Two other places of the record say that the loader never reads the per-frame metadata. | It never reads it: five families are exported untrimmed, and the sixth is `E2`, open. |
| 737      | "that is the largest single line item in our P1 ceiling" | No figure in the record carries it.                                                    | The sentence is gone.                                                                 |
| 511, 521 | "the 8 float frames", "all 8 float frames"               | The table of the example gives the float cycle 8 frames in each of four directions.    | The 8 frames of the float cycle were measured; every float frame carries the field.   |
