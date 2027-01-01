<!--
  LICENCE NOTICE

  Copyright (c) 2026 HetCreep. Katomnoi Studio holds a licence to this document,
  stated in LICENSE under STANDING GRANT; it is not a co-owner of the copyright.

  This document is licensed under Creative Commons Attribution-NonCommercial-NoDerivatives 4.0
  International (CC BY-NC-ND 4.0): https://creativecommons.org/licenses/by-nc-nd/4.0/

  You may read it, cite it, and conform your work to it, with attribution, at no cost.
  Commercial use, adaptation, or redistribution as part of a paid product or service requires a
  separate written licence from the copyright holder.

  Conforming to this document does NOT make your project a derivative work of it. Build what you
  like from it and ship that freely—the restriction is on redistributing or adapting the DOCUMENT.

  STANDING GRANT—Katomnoi Studio (github.com/KatomnoiStudio)
  Katomnoi Studio is granted a perpetual, irrevocable, royalty-free licence to use, reproduce,
  modify, and create derivative works from this file, and to apply it in the Studio's own products
  and services, including commercially.
  This grant deliberately does NOT include the right to sublicense the file, or to distribute the
  file or substantial portions of it to third parties. MIT would include both, and either one would
  release the document to anyone who received it—which is what the CC BY-NC-ND terms above exist
  to prevent. The Studio may ship what it BUILDS from this document freely; the document itself
  stays the copyright holder's to license.

  ⚠️ DRAFT—NOT LEGAL ADVICE. Written by an AI assistant at the owner's direction and NOT reviewed
  by a lawyer. Four things a lawyer must settle before this is relied on—the same four
  LICENSE states in full, condensed here so the notice survives detachment from the repository:
    1. Earlier revisions of this file were published in a public MIT-licensed repository. An MIT
       grant already made cannot be withdrawn for copies already distributed. This notice binds
       future revisions; it does not reach back.
    2. The named holder must be a real legal person or registered entity. A project or studio name
       that is not a registered entity is weak for enforcement.
    3. Measurements, facts, and numbers are not copyrightable in most jurisdictions. What copyright
       protects here is the EXPRESSION—the prose, the structure, the layer framework, the way the
       argument is built. Anyone may independently re-measure the same corpora and publish their own
       numbers. That is expected, and it is how a standard earns trust.
    4. Short passages quoted here from vendor documentation and specifications remain the property
       of their respective owners, used under fair dealing / fair use for citation and commentary.
       Each is attributed at its point of use.
-->

# SPRITE DESIGN DATUM

> **Version 3.0.1** · first published 2026-08-11 · © 2026 HetCreep
>
> **Cite this at**
> `https://github.com/HetCreep/SpriteDesignDatum/blob/v3.0.1/SPRITE-DESIGN-DATUM.md`—the file at a
> signed tag. Rule ids resolve as anchors there: append `#L1`, `#E3`, `#A2`. Cite the id, never the
> heading text, and always name the version.
>
> There is also a reading copy at https://hetcreep.gitbook.io/hetcreep-docs. It is convenient and it
> is **not** citable: its renderer strips the explicit anchors, so every `#L1` lands at the top of
> the page. Measured rather than assumed—0 of 13 rule anchors survive there, 13 of 13 survive on the
> tagged file.
>
> Released under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Free to
> read, cite, and conform to. Commercial use or adaptation of the document requires a separate
> written licence. See `LICENSE`, and the comment above for what a lawyer still has to settle.

**Binding on both sides of a project that adopts it: the code that renders sprites, and the people
who draw them.**

<a id="what-a-datum-is-and-why-the-word-is-exact"></a>

## What a "datum" is, and why the word is exact

In dimensioning and tolerancing (ASME Y14.5, ISO 1101), a **datum** is the theoretically exact
reference from which the location of every other feature is established. It is not a measurement; it
is the thing measurements are taken _from_. Get the datum wrong and every dimension downstream of it
is wrong while each one individually looks fine.

That is exactly what a sprite has, and exactly what almost nobody writes down. A 2D character's
datum is the **foot line**: the place where the art meets the ground. Every other geometric fact
about that sprite—how tall it renders, where its shadow goes, what order it draws in, whether it
appears to stand on the floor or hover above it—is located from that line. This document establishes
the datum and everything that follows from it.

**This file carries NO project data.** It defines the rules, the layers, and every tolerance that
has a published external source. What a project actually ships—its canvas sizes, its frame counts,
its consumers, its measured numbers, and where it currently fails these rules—belongs in that
project's own conformance record (see **Conformance** at the end). The separation is deliberate: a
specification outlives the thing it specifies, and mixing the two is how a spec quietly becomes a
description of whatever happened to be built.

**Terminology is kept in English throughout.** These are technical terms with exact referents; a
translation would create two vocabularies for one contract.

---

<a id="contents"></a>

## Contents

Rules are addressed by id—`L1`, `E3`, `A2`—and each carries an explicit anchor, so a link from
another project’s conformance record keeps working even if a heading is later reworded. Cite the id,
not the heading text.

- [What a "datum" is, and why the word is exact](#what-a-datum-is-and-why-the-word-is-exact)
- [How to read this](#how-to-read-this)
- [Layer A—locked by specification, not by us](#layer-a-locked-by-specification-not-by-us)
  - [A1 · Aspect ratio belongs to geometry, not to the file](#A1)
  - [A2 · Power-of-two and NPOT—a recommendation, not a requirement](#A2)
  - [A3 · ASTC block compression—no divisibility requirement](#A3)
- [Layer A-port—variables that appear when a device target is chosen](#layer-a-port-variables-that-appear-when-a-device-target-is-chosen)
  - [P1 · RAM ceiling](#P1)
  - [P2 · Resolution floor](#P2)
  - [P3 · Render target](#P3)
- [The locked rules—L1 to L4](#the-locked-rules-l1-to-l4)
  - [L1 · Aspect ownership](#L1)
  - [L2 · Crop for one consumer, record it, and walk every other consumer](#L2)
  - [L3 · The contract carries across platforms unchanged](#L3)
  - [L4 · Stores govern texture FORMAT and non-texture asset GEOMETRY](#L4)
- [Layer B-ext—external conventions, adoptable with citation](#layer-b-ext-external-conventions-adoptable-with-citation)
  - [E1 · Bottom-centre anchor, on the feet](#E1)
  - [E2 · The anchor must survive trimming](#E2)
  - [E3 · World size is DERIVED from texture pixels, never hand-authored](#E3)
- [Layer B—locked by the adopting project's own measurement](#layer-b-locked-by-the-adopting-project-s-own-measurement)
- [Layer C—locked by nobody](#layer-c-locked-by-nobody)
- [The anchor tolerance register—measured from external corpora](#the-anchor-tolerance-register-measured-from-external-corpora)
  - [Method—stated so the steps can be run again](#method-stated-so-the-steps-can-be-run-again)
  - [Does the tolerance scale with character size?—measured, and no](#does-the-tolerance-scale-with-character-size-measured-and-no)
  - [The base](#the-base)
  - [Provenance and limits of these numbers](#provenance-and-limits-of-these-numbers)
- [The tolerance register—published external values](#the-tolerance-register-published-external-values)
  - [Hard—the violating result cannot exist](#hard-a-gatekeeper-or-an-api-rejects-violations)
  - [Recommendation—documented cost, no rejection](#recommendation-documented-cost-no-rejection)
  - [Tool default—one vendor's considered choice, cited as such](#tool-default-one-vendor-s-considered-choice-cited-as-such)
  - [Derived arithmetic—worked out, not published as a number](#derived-arithmetic-a-consequence-of-a-real-specification)
- [The unbounded register—quantities with no published external value](#the-unbounded-register-quantities-with-no-published-external-value)
  - [Known coverage gap in this register](#known-coverage-gap-in-this-register)
- [Conformance](#conformance)

---

<a id="how-to-read-this"></a>

## How to read this

Every value is filed under **who locks it**, and that is the whole point.

| layer      | who locks it                            | may an agent change it?                     |
| ---------- | --------------------------------------- | ------------------------------------------- |
| **A**      | the graphics API / hardware             | no—violating it breaks at the API level     |
| **A-port** | the target device (RAM, DPR, renderer)  | no—measure again per target                 |
| **L1–L4**  | the adopting project's owner            | no—owner ruling required, escalate and stop |
| **B-ext**  | external convention with real precedent | only with a named counter-exemplar          |
| **B**      | the adopting project's own measurement  | only by re-measuring the corpus             |
| **C**      | nobody                                  | free—but say so, and never quote it as spec |

### Three standing rules, binding on every future edit to this file

1. **Every value states who locked it.** A value nobody locks is written as unlocked, never promoted
   to spec to make a table look complete.
2. **A number measured live and a number computed carry different labels, always.** This document
   was wrong for a day because that line was blurred.
3. **Every citation states whether it is a specification, a vendor document, a tool default, or a
   recommendation.** They do not weigh the same. This document has already mis-attributed a tutorial
   sentence to "the spec" once.

> **Provenance.** The first edition was written from one person's measurement alone. It was then
> handed to an adversarial verification pass over every claim it made, and the live product was
> opened in a browser and measured. A second sweep went looking for published external tolerances
> across engine importers, atlas packers, store requirements, perceptual standards, community sprite
> standards, and graphics API specifications. The item lists of those two rounds were not kept, so
> their totals cannot be recounted and are not printed here. The document holds **6 correction
> notes**, **19 values in the tolerance register** and **14 quantities in the unbounded register**.
> A correction note is a paragraph that names an earlier edition (the Provenance paragraph left
> out); 6 paragraphs are not 6 corrections, because one paragraph can name two errors and one
> correction can run over two. A tolerance register value is a row with its source or derivation;
> its table's heading gives the strength. An unbounded register quantity is a row for which the
> sweep found no published external value. `node tools/provenance-counts.mjs` prints the three
> counts and fails if either file prints a different figure. Where an earlier edition was wrong, the
> point is annotated as wrong rather than quietly deleted.

---

<a id="layer-a-locked-by-specification-not-by-us"></a>

## Layer A—locked by specification, not by us

<a id="A1"></a>

### A1 · Aspect ratio belongs to geometry, not to the file

**Correct wording:** UV coordinates **carry no aspect-ratio information**, therefore aspect must be
carried by geometry.

> An earlier edition wrote "UV space is always 0–1". That is wrong. 0–1 is the default convention
> and the only one WebGL/WebGPU exposes, but it is not a rule at the GPU level: Vulkan offers
> `VkSamplerCreateInfo::unnormalizedCoordinates = VK_TRUE` and Metal offers
> `constexpr sampler s(coord::pixel, …)`. The new wording survives on every API; the old one does
> not.

> A second earlier claim—"pixel size stops meaning anything once uploaded to the GPU"—is also wrong.
> Only the **aspect ratio** stops being carried. Pixel size still governs mip/LOD selection,
> `texelFetch`/`textureSize` addressing, sampling density against screen pixels, and VRAM footprint.
> A-port's RAM ceiling and DPR floor are both arguments that pixel size matters very much.

**Rule.** Any consumer that pins an aspect ratio must either be fed art of a matching aspect, **or**
compensate explicitly with a comment naming the source canvas. **Every pinned aspect number must
state its provenance.**

**A related vendor recommendation, not the same rule.** It comes from inside a vendor's own
pixel-exact pipeline:

> "After importing your textures into the project as Sprites, set all Sprites to the same Pixels Per
> Unit value."—Unity 2D Pixel Perfect package 5.0, _Pixel Perfect Camera_ (VENDOR_DOC)

One Pixels Per Unit value shared by a whole scene fixes how pixels turn into world units. It is a
separate convention: a consumer that stretches a sprite still breaks this rule. Its strength is the
one the register gives it, a recommendation.

<a id="A2"></a>

### A2 · Power-of-two and NPOT—a recommendation, not a requirement

Unity recommends power-of-two dimensions; on a WebGL2 or WebGPU target nothing here requires them
(see the end of this section). This document holds no Godot or Unreal page for the recommendation.

> "Ideally, Texture dimension sizes should be powers of two on each side (that is, 2, 4, 8, 16, 32,
> 64, 128, 256, 512, 1024, 2048 pixels (px), and so on)."—Unity Manual, _Import a texture_
> (RECOMMENDATION)

The cost is stated rather than hidden: NPOT textures "generally take slightly more memory and might
be slower for the GPU to sample."

**The failure mode worth knowing**, because it changes the geometry underneath the art without
telling anyone:

> "If the platform or GPU does not support NPOT Texture sizes, Unity scales and pads the Texture up
> to the next power of two size."—Unity Manual, _Import a texture_ (VENDOR_DOC)

**On WebGL1 specifically**, NPOT textures are usable only with `NEAREST`/`LINEAR` filtering, no
mipmaps, and `CLAMP_TO_EDGE` wrapping. Violating that yields **opaque black**—RGBA (0,0,0,255)—not
transparent black.

> An earlier edition attributed the NPOT sentence to "the spec" while quoting MDN tutorial prose,
> and stated the failure colour as transparent black. Both were wrong. The distinction is practical:
> someone debugging looks for a missing sprite, when the symptom is a black rectangle.

**A2 is a conditional external owner of canvas size.** It binds nothing on a WebGL2/WebGPU target.
It returns in full the day a render target regresses to WebGL1.

<a id="A3"></a>

### A3 · ASTC block compression—no divisibility requirement

> **This is where an earlier edition was most seriously wrong.** It asserted that ASTC requires the
> texture dimensions to be a multiple of the block size, built a divisibility table on that
> assertion, and concluded that a future mobile port could not compress part of the shipped art.
>
> ASTC has no such requirement. Edge blocks are padded and the padding is discarded on decode; the
> data size is `ceil(w / bw) × ceil(h / bh) × 16` bytes for any `w`, `h`.
>
> The multiple-of-four rule that does exist belongs to **BCn on Direct3D 11 and earlier**—a
> different format family on an API the adopting project may not target.

**Honest weakness, recorded rather than hidden:** the external sweep could not reach a Khronos
_specification_ stating the padding behaviour. The correction above is corroborated at **vendor
level only** (block-compression documentation from tooling vendors). It should be cited as such—not
as "the spec says"—which is the same discipline A2 just failed once.

**What differs between canvases at a given ASTC footprint is bitrate and edge-block quality, not
encodability.**

**Not applicable while the project ships an uncompressed web image format.** It binds on a port to
mobile or a move to GPU-compressed containers, and **on that day the specification must be re-read
rather than trusted from this page.**

---

<a id="layer-a-port-variables-that-appear-when-a-device-target-is-chosen"></a>

## Layer A-port—variables that appear when a device target is chosen

<a id="P1"></a>

### P1 · RAM ceiling

Compute the decode ceiling as `frames × width × height × 4` bytes (RGBA8). State it as a
**theoretical ceiling**, never as measured usage—browsers evict decoded bitmaps, and nothing on the
page can observe the eviction policy.

**No external source bounds the acceptability of that ceiling.** No vendor publishes a
per-application texture-RAM budget for a browser tab; the real limit is set by the device, the tab
count, and an eviction policy the page cannot see.

<a id="P2"></a>

### P2 · Resolution floor

Compute the required device pixels as `painted width × devicePixelRatio`, and compare against the
source width **for the state actually on screen**—a project with different canvases per animation
state has a different floor per state, and the worst case is the one that matters.

**The painted width is the CSS width the image is really drawn at.** Under a contain fit the fitted
axis decides it. Any runtime scale factor is included, once: a perspective or depth scale gives a
range of widths, and the floor must be computed at the end that demands the most pixels.

**External finding worth carrying:** non-integer upscale factors are documented as a distinct defect
for this class of art, and at least one engine ships a floor() to prevent them.

> Godot 4 documentation, _Multiple resolutions_ (RECOMMENDATION)—integer scaling is offered
> precisely because fractional scaling distorts pixel-exact art.

<a id="P3"></a>

### P3 · Render target

A WebView port to a target [L3](#L3) lists (Capacitor / Cordova) keeps the same renderer and the
same contract; the standard makes no claim for any other WebView host. A native-engine port changes
the whole pipeline, and **per-frame metadata becomes more valuable, not less**, because every engine
already expects a pivot/offset per sprite.

---

<a id="the-locked-rules-l1-to-l4"></a>

## The locked rules—L1 to L4

> **What is locked is the mechanism, never a project's numbers.**

<a id="L1"></a>

### L1 · Aspect ownership

Any consumer that pins an aspect ratio must (a) be fed matching art, or (b) compensate explicitly
with a comment naming the source canvas. **Every pinned aspect number must state its provenance.**

Both halves are binding. An implementation that satisfies (a) or (b) but leaves the number
unexplained has met half of L1.

<a id="L2"></a>

### L2 · Crop for one consumer, record it, and walk every other consumer

Cropping or resizing shipped art obliges two things in the **same** commit:

1. record the original geometry—the source canvas and what was trimmed—somewhere other than version
   control history;
2. enumerate every consumer of that art and state the effect on each.

**External convergence, stated at the strength the evidence actually supports:** several independent
tools converge on the _concept_ of keeping the untrimmed frame of reference in metadata—Aseprite
(`sourceSize` / `spriteSourceSize`), libGDX (`offsetX` / `originalWidth`), Unity (`Sprite.pivot` in
import metadata).

> The sceptic pass flagged an earlier overclaim here: the convergence is real **about the concept**
> and loose **about the field names**, which differ per tool. Cite the mechanism, not a shared
> schema.

**Why the record matters, in the tools' own terms:** a trim that keeps one frame of reference
preserves the anchor across frames; a trim that discards it desynchronises every frame by its own
trimmed amount. That is the difference between a uniform crop and a per-frame tight crop, and it is
invisible until the animation plays.

<a id="L3"></a>

### L3 · The contract carries across platforms unchanged

| target                         | L1                  | L2                                           |
| ------------------------------ | ------------------- | -------------------------------------------- |
| browser, WebGL2 / WebGPU       | binding             | binding                                      |
| WebView (Capacitor / Cordova)  | binding—same engine | binding                                      |
| native engine (Metal / Vulkan) | binding             | binding, and per-frame metadata matters more |

It carries because **UV coordinates carry no aspect information on any API**—not because "UV is
always 0–1" (see A1).

<a id="L4"></a>

### L4 · Stores govern texture FORMAT and non-texture asset GEOMETRY

**Textures.** No store publishes a dimension or aspect requirement for in-app textures. What a store
governs is the delivered **format**, and there is one hard failure worth stating plainly: an Android
App Bundle that targets texture compression formats without shipping a default-format directory is
**uninstallable** for any device that matches none of the targeted formats.

**Non-texture assets—and this is where an earlier edition was dangerously loose.** Both stores
mandate exact pixel geometry for submitted listing assets. An unqualified "stores don't touch
geometry" is read by an art side as covering everything they hand over.

See the tolerance register below for the published numbers.

> **L4's facts are external and they move.** Device-fleet percentages, supported format lists, and
> accepted screenshot sizes must be re-checked at the moment a port is decided, not trusted from
> this page. **L1–L3 need no such re-check**—normalized texture coordinates date from OpenGL 1.0
> (1992).

---

<a id="layer-b-ext-external-conventions-adoptable-with-citation"></a>

## Layer B-ext—external conventions, adoptable with citation

<a id="E1"></a>

### E1 · Bottom-centre anchor, on the feet

For a project that sorts sprites by their ground position, the anchor belongs at the horizontal
centre of the bottom edge, on the feet.

> `SpriteAlignment.BottomCenter`—"Pivot is at the center of the bottom edge of the graphic
> rectangle."—Unity ScriptReference (VENDOR_DOC)

**The load-bearing argument is y-sorting, not the citation.** Sorting by the centre of the bounding
box makes tall and short characters swap depth against each other even when their feet are correctly
ordered; sorting by the foot position does not. Any project whose renderer already sorts by ground
position is already relying on this convention whether or not it wrote it down.

<figure><picture><source srcset="assets/s1-anchor-bottom-centre-dark.svg" media="(prefers-color-scheme: dark)" /><img src="assets/s1-anchor-bottom-centre.svg" alt="The same standing figure in the same dashed sprite rectangle, twice, on a ground line. Left: a crosshair at the centre of the rectangle, on the body, labelled centre of the box, a default in some tools. Right: one round mark at the middle of the bottom edge, between the feet, labelled bottom centre, on the feet, for sorting by ground position." /></picture></figure>

_Figure—One sprite, two anchors: the centre of the box falls on the body, the bottom centre falls
where the feet meet the ground._

> **Two corrections to how earlier editions argued this.**
>
> **Bottom-centre is a real convention but it is NOT the industry default.** Tool defaults across
> the external sweep are centre, corner, or bottom-centre depending on vendor—cocos2d-x, for one,
> defaults to centre (0.5, 0.5) when a pivot is omitted. Adopt bottom-centre on the y-sort argument,
> and do not claim the industry has settled on it.
>
> An earlier edition cited Tiled in support. That citation **argues the other way**: Tiled defaults
> tile objects to bottom-_left_ in every orientation except isometric. It may only be cited by a
> project that explicitly treats its own view as isometric for this purpose.

<a id="E2"></a>

### E2 · The anchor must survive trimming

Whatever anchor a project adopts, it must be expressed in a frame of reference that trimming cannot
move—i.e. relative to the untrimmed source rect, not to the trimmed bounding box. This is the
mechanical half of L2 and the reason `sourceSize`-style metadata exists at all.

---

<a id="E3"></a>

### E3 · World size is DERIVED from texture pixels, never hand-authored

A sprite drawn into a 3D scene—a billboard, a camera-facing quad, a textured plane—must take its
world dimensions from a stated conversion between texture pixels and world units, declared **per
sprite family**. It must not carry a hand-typed width and height.

> `Sprite.pixelsPerUnit`—"The number of pixels in the Sprite that correspond to one unit in world
> space."—Unity ScriptReference (VENDOR_DOC)

> `SpriteBase3D.pixel_size`—"The size of one pixel's width on the sprite to scale it in 3D." Default
> `0.01`.—Godot 4 documentation (VENDOR_DOC)

Two engines from unrelated lineages expose the same mechanism under different names, and neither
offers a way to type a world width directly on a sprite. That convergence is the evidence; the names
are incidental.

**Why this is interop and not taste.** A hand-authored width/height pair encodes two independent
facts in one place: the aspect ratio and the absolute size. Change the art's canvas and the pair is
wrong on aspect; change it to fix the aspect and the character silently resizes. A derived pair has
neither failure: aspect is correct for **any** canvas, including canvases nobody has drawn yet, and
size stays where the constant puts it. This is the same invariant `L1` states, enforced by
construction rather than by remembering.

**The pivot travels in the same record.** Scale alone puts a sprite at the right size in the wrong
place. The per-family entry must also carry the foot offset—how far the art's contact point sits
from its canvas edge—because that is what lands the feet on the ground (`E1`). One family, one
scale, one offset, read together.

**What this convention does NOT give you**, and must not be pretended to:

```
the constant's value          depends on the scene's own camera and scale       -> Layer B
where the feet sit per family depends on how each piece of art was drawn        -> Layer B
```

Both are recovered by measuring the project's own corpus, once, per family—not by citation.

<a id="layer-b-locked-by-the-adopting-project-s-own-measurement"></a>

## Layer B—locked by the adopting project's own measurement

**No external standard fixes a sprite canvas in pixels.** The sweep checked engine importers, atlas
packers, store requirements, community sprite standards, and graphics API specifications. The
external bounds on canvas dimensions are **upper ceilings** (see the register), the NPOT
recommendation, and conditions of one format, API or feature—such as the multiple of four for BCn on
Direct3D 11 and earlier (`A3`) and the 32 × 32 px minimum for a tight sprite mesh (see the
register). Everything those leave open is a project decision.

A project fills these slots in its conformance document, each with its provenance:

- the anchor's position inside the canvas—**measurable; bounded by nobody**
- canvas dimensions, per animation set—**measurable; bounded only by the ceilings and conditions
  above**

**Not Layer B slots, by the entry test below:** frame count per direction, the number of directions,
animation-set length and playback cadence. Another value there is a different design, not an error.
They are Layer C and are filed in the unbounded register.

**Not a Layer B slot:** the mapping from a direction to an index—which number in a filename means
_facing south_. No instrument can produce that from the art; it is a label, and it is filed in the
unbounded register. It is nonetheless **mandatory to fix and expensive to change**: shipped
filenames already encode it, so "bounded by nobody" describes the absence of external constraint,
not the absence of cost. Treat a change as a breaking migration of every file already delivered.

**Layer B and the unbounded register sort on different axes, and a value may sit on both.**

Layer B asks: _can the adopting project measure this against its own material, so that a wrong value
would show?_ The unbounded register asks: _does any external body bound this?_

Those are independent. A value can be measurable by the project and unbounded by everyone else at
the same time—the anchor's position inside the canvas is exactly that: an instrument finds it in the
art, and nobody outside bounds it. Such a value sits on **both** axes, and its conformance row says
so: measured by us, bounded by nobody. The unbounded register has no row for the position itself;
its two anchor rows are about tolerance.

**A value enters Layer B only if a wrong value would be a demonstrable error against something that
exists independently of the declaration.** A canvas declared at 63 px when the file ships 64 px is
wrong, and anyone can open the file and show it. Feet declared on row 10 that render on row 40 are
wrong, and the instrument finds the gap. But eight frames rather than twelve is not a wrong count—it
is a different animation. Where every candidate value is an equally legitimate design, no
measurement can settle it, and the value does not enter Layer B however unavoidable it is to pick
one.

A measurement taken **after** a decision is not the same as a decision **derived from** a
measurement. Reading a canvas size back out of a file you authored confirms what you typed; it does
not discover anything. That is why the test above is about demonstrable error rather than about
whether a number can be read back.

---

<a id="layer-c-locked-by-nobody"></a>

## Layer C—locked by nobody

Values in this layer are legitimate, are chosen by the project, and **must never be quoted as
specification**. A project's conformance document lists its own; the classes that always land here
are enumerated in the unbounded register below.

**A value is promoted out of Layer C by evidence, never by argument.** To Layer B: a demonstration
that a wrong value would be a verifiable error against the project's own material—a measurement
alone is not enough, since anything written down can be read back. To Layer B-ext: a named external
exemplar. To Layer A or a store requirement: the specification or the gatekeeper itself.

**Promotion is not exclusion.** A value that leaves Layer C because the project can now demonstrate
error against it still belongs in the unbounded register if no external body bounds it. These
registers are not a hierarchy—they answer different questions.

---

<a id="the-anchor-tolerance-register-measured-from-external-corpora"></a>

## The anchor tolerance register—measured from external corpora

**These numbers were found published nowhere.** The sweep found no tool that publishes a cross-frame
anchor tolerance, and gave the structural reason: no tool it checked stores a per-frame anchor it
could validate (see the unbounded register). A tolerance can still be recovered—not by reading a
specification, but by **measuring the shipped work of people who have been tuning this for years**,
with an instrument whose steps are stated below, so that it can be run again. One thing those steps
leave open is how the foot band is rounded.

That makes this a class of evidence of its own: **EXTERNAL-MEASURED—no published value found,
derived by measuring an external corpus.**

<a id="method-stated-so-the-numbers-can-be-checked-not-trusted"></a>

<a id="method-stated-so-the-steps-can-be-run-again"></a>

### Method—stated so the steps can be run again

Measured 2026-08-11: the results per set and the way the p90 was taken were not kept, so what can be
repeated, for the five ceilings and the six correlations below, is the steps and not the numbers.

```
instrument      alpha threshold 8; foot band = the bottom 3.75% of character height
                (character height = alpha top to alpha bottom within the frame)
foot line       lowest opaque row
foot centre     horizontal centre of the alpha inside the foot band, NOT of the whole
                silhouette — a staff or a tail moves the bounding box without moving the feet
two axes        inDir : drift within one direction's own cycle
                xDir  : drift between the MEAN foot line of each direction
```

The foot band is often not a whole number of rows: 3.75% of 24 px is 0.9 of a row. This document
gives no rule for the part of a row. An adopting project states its own.

The two axes answer different questions and must never be merged. `inDir` may legitimately be
large—a stride lifts a foot, a lunge leaves the ground. `xDir` has no such excuse: nothing about any
animation explains why the left-facing cycle should stand at a different height from the
right-facing one.

<a id="does-the-tolerance-scale-with-character-size-measured-and-no"></a>

### Does the tolerance scale with character size?—measured, and no

Tested by building the ceiling from external corpora only (n=314 sets, character heights 24–82 px)
and scoring a separate body of art against it (n=28 sets, character heights 163–566 px). Building
the ceiling from a pool that contains the sets under judgement would be circular.

```
correlation(character height, drift in px), all six kind x axis cells:
    -0.594   0.131   0.293   0.214   -0.107   0.268
```

**Not one cell shows the strong positive correlation a proportional model requires.** The strongest
is negative—taller characters drifting _less_. And the decisive check comes from combining the
ranges: well-made pose-hold sets land on **0–1 px at character heights from 24 px to 370 px**, a 15×
span.

**The reason is physical.** This drift is an authoring alignment error, not a depiction of movement.
An artist aligning to the pixel grid is off by a pixel or two regardless of how large the subject
is—the error is bounded by the precision of the hand and the tool, not by the size of what is drawn.

<a id="the-base"></a>

### The base

```
alignment error       base = 1 px, ABSOLUTE, does not scale with character height
                      per-kind multiplier applies

depicted movement     NOT absolute — a larger character's stride really does cross more pixels
                      a fraction of character height, not rounded: 27% of 24 px is 6.48 px
```

| animation kind                                          | `xDir`—alignment     | `inDir`—alignment | `inDir`—depicted movement     |
| ------------------------------------------------------- | -------------------- | ----------------- | ----------------------------- |
| **pose-hold** (idle, combat idle, emote, cast-in-place) | **±1 px** (1 × base) | **±1 px**         | n/a—the body is planted       |
| **locomotion** (walk, run, jump, climb)                 | **±2 px** (2 × base) | —                 | **≤ 27% of character height** |
| **action** (slash, thrust, shoot, and similar)          | **±3 px** (3 × base) | —                 | **≤ 23% of character height** |

<figure><picture><source srcset="assets/s2-anchor-tolerance-table-dark.svg" media="(prefers-color-scheme: dark)" /><img src="assets/s2-anchor-tolerance-table.svg" alt="Table of anchor tolerance by animation kind: pose-hold ±1px with no depicted movement (body planted), locomotion ±2px alignment with depicted movement capped at 27% of character height, action ±3px alignment with depicted movement capped at 23% of character height—the movement ceiling narrows for action rather than escalating with the alignment tolerance." /></picture></figure>

_Figure—**derived from the table above**, restated visually. The table is the citable source: it is
what a reader cites by line at a tag, and what a screen reader reads as cells. No script compares
the figure with the table, or the table with its measurements. **A change to the table means this
figure is regenerated**; if the two ever disagree, the table wins._

Every figure is the **p90 of the external corpora**; the pixel figures are rounded up to a whole
pixel—a share of height is not. p90 rather than max because a corpus of that size contains its own
defects, and rather than median because a spec that half of good work already fails is not a spec.

> **These are ceilings evidenced from outside, not targets.** The corpora measured have characters
> 24–82 px tall. One frame's foot line is a whole row, so drift between single frames is never finer
> than one pixel; the mean of several frames can differ by less. Art drawn at several hundred pixels
> has an order of magnitude more room, and the well-made sets in that range measure **0**. Quote the
> ceiling when judging; quote your own best work when setting a target.

> **Applying it to a set of single-frame directions**—an eight-facing "turn" set, one frame per
> direction—is the `xDir` pose-hold case, not `inDir`. The body is planted in every frame; only the
> facing changes. **±1 px.**

<a id="provenance-and-limits-of-these-numbers"></a>

### Provenance and limits of these numbers

```
corpora         Universal LPC Spritesheet (Liberated Pixel Cup)
                github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator
                fixed 64 px cell, filename = animation name, hundreds of contributors.
                Assets are licensed PER FILE, not per repository — CC0, CC-BY 4.0,
                CC-BY-SA 4.0, OGA-BY, or GPL 3.0 depending on the piece — and the
                repository ships CREDITS.csv naming the author and licence of every image.

                Battle for Wesnoth  ·  github.com/wesnoth/wesnoth  ·  GPL-2.0
                one file per frame, two decades of community art, unit heights varying
                inside a fixed frame. Per-file copyright is recorded in copyrights.csv.

what was used   MEASUREMENTS ONLY. No pixel of either corpus was copied into any product,
                and none is redistributed. What was taken is a set of numbers — alpha
                bounding boxes and their spreads — and a measured statistic is a fact.
                No licence obligation attaches to a fact.
                The credit here is owed for a different and stronger reason: a number whose
                source is not named cannot be re-derived by anyone, and this document's own
                third standing rule forbids that.

sample          314 external animation sets after kind classification
kind labels     unambiguous in LPC (the filename IS the animation name); inferred from
                filenames in Wesnoth, which is coarser — a drawn-bow "attack" whose feet
                never move was classified as action. Feet that never move can only lower
                the p90 or leave it, so the action ceiling on depicted movement is, if
                anything, lower than the truth; how much was not measured
not covered     no web-platform corpus, no commercial corpus, no 3D-rendered-to-sprite corpus
```

**Two corpora is evidence, not consensus.** A third and fourth would strengthen the base and could
move it by a pixel. The steps above are written out so that they can be run on another corpus; the
first two would have to be measured again with it, because their results per set were not kept.

---

<a id="the-tolerance-register-published-external-values"></a>

## The tolerance register—published external values

Every row carries its source or its derivation; its strength is the heading of its table. **Read
that heading before using a number**: a tool default is a considered choice by one vendor, not a
rule, and this register keeps them apart deliberately.

<a id="hard-a-gatekeeper-or-an-api-rejects-violations"></a>

### Hard—the violating result cannot exist

| quantity                           | value                                                                                                                                                                                             | source                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Store listing screenshot, per side | **320 – 3840 px inclusive**                                                                                                                                                                       | Google Play Console Help, _Add preview assets_                              |
| Store listing screenshot, aspect   | **max dimension ≤ 2.3 × min dimension** for standard phone and tablet screenshots—any aspect from 1:2.3 to 2.3:1                                                                                  | Google Play Console Help                                                    |
| Store listing icon                 | **exactly 512 × 512 px**, 32-bit PNG with alpha, **≤ 1024 KB**                                                                                                                                    | Google Play Console Help                                                    |
| Store feature graphic              | **exactly 1024 × 500 px**, JPEG or 24-bit PNG, no alpha                                                                                                                                           | Google Play Console Help                                                    |
| Apple screenshot sizes             | a **set** of accepted sizes per display class, not one fixed size                                                                                                                                 | Apple, App Store Connect Help                                               |
| Texture dimension ceiling          | **16384 × 16384 px**—importer will not accept larger                                                                                                                                              | Unity Manual, _Import a texture_                                            |
| Texture dimension ceiling          | **8192 × 8192 px**, and only **with** an `.INI` change—set `MaxLODSize` to 8192 in `BaseDeviceProfiles.ini` and restart the editor. Without it an imported 8192 texture renders at 4096, silently | Unreal Engine, _Texture Format Support and Settings_ (VENDOR_DOC)           |
| Minimum size for tight sprite mesh | **32 × 32 px**—below this the engine silently forces Full Rect                                                                                                                                    | Unity Manual, _Sprite (2D and UI) texture Import Settings window reference_ |

A row belongs here when the violating output **cannot be produced**, by either of two mechanisms: a
gatekeeper refuses the upload, or the engine silently overrides you. The second is the more
dangerous of the two and is why the test is inviolability rather than rejection—an override leaves
you with a result you did not ask for and no error to tell you so. The three engine rows above say
which mechanism applies. The five store rows do not; they stand here as a gatekeeper's published
requirements.

**The 2.3:1 ratio rule is the strongest evidence this register contains**—it is a published
tolerance expressed as a range rather than a point, by a gatekeeper that enforces it.

<a id="recommendation-documented-cost-no-rejection"></a>

### Recommendation—documented cost, no rejection

| quantity                | guidance                                                                                                                                | source                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Power-of-two dimensions | preferred; NPOT costs memory and sample speed                                                                                           | Unity (no Godot or Unreal page is held) |
| Integer upscale factors | fractional scaling distorts pixel-exact art; engines ship a floor() to avoid it                                                         | Godot 4, _Multiple resolutions_         |
| Pixel-exact rendering   | one identical Pixels Per Unit across every sprite in a scene—nothing rejects, clamps, or detects a mismatch; it renders and looks wrong | Unity 2D Pixel Perfect 5.0              |
| Atlas padding           | **"at least 2"**—a gutter between packed sprites, not empty canvas inside a frame (see the warning below the next table)                | TexturePacker                           |

<a id="tool-default-one-vendor-s-considered-choice-cited-as-such"></a>

### Tool default—one vendor's considered choice, cited as such

| quantity                             | value                   | source                       |
| ------------------------------------ | ----------------------- | ---------------------------- |
| Atlas padding between packed sprites | **4 px** default        | Unity Sprite Atlas           |
| Atlas padding                        | **2 px**                | libGDX TexturePacker         |
| Atlas padding around each tile       | **1 px**, on by default | Godot 4.x TileSetAtlasSource |

The Godot row is Godot's TileSet system, not its general image importer. `TileSetAtlasSource`'s
`use_texture_padding` property is on by default and "generates an internal texture with an
additional one pixel padding around each tile" (Godot 4.x documentation). Godot's generic
sprite-sheet importer, `ResourceImporterTextureAtlas`, documents no padding property, so this row
makes no claim about it.

> ⚠️ **Do not spend these numbers on the wrong quantity.** Every padding row here and above is a
> gutter inside one packed texture—**between two sprites**, or for Godot **around each tile**—so
> that bilinear filtering cannot sample a neighbour. Empty canvas **inside a single frame**—margin
> under a character's feet, headroom above it—is a different quantity that happens to share the
> English word "padding". The sceptic pass caught this register about to make exactly that
> substitution.

<a id="derived-arithmetic-a-consequence-of-a-real-specification"></a>

### Derived arithmetic—worked out, not published as a number

| quantity              | derivation                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Decode footprint      | `frames × w × h × 4` bytes at RGBA8                                                                                                                                                                                                                                                                                                                                           |
| Block-compressed size | ASTC: `ceil(w / bw) × ceil(h / bh) × 16` bytes—any `w`, `h`; vendor-level evidence, not a specification (`A3`)                                                                                                                                                                                                                                                                |
| Contain-fit scale     | `min(boxW / srcW, boxH / srcH)`; the fitted axis determines the on-screen size                                                                                                                                                                                                                                                                                                |
| Half-texel offset     | a texel’s centre sits half a texel from the integer grid line, so the two conventions differ by exactly 0.5 and that gap is the offset, not a discrepancy (Microsoft Learn, _Coordinate Systems_ (Direct3D 10), for a scaled coordinate: “Linear sampling: Left Texel # = floor(U − 0.5)”) (VENDOR_DOC). The Vulkan specification's texel coordinate section was not verified |

---

<a id="the-unbounded-register-quantities-with-no-published-external-value"></a>

## The unbounded register—quantities with no published external value

**This half of the document is as load-bearing as the tolerance register, and it is the honest
answer to "why not just use the international number?".** For each class below, the sweep looked and
found nothing—and in most cases can say why nothing exists.

| quantity                                                                                                  | why no external source exists                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Per-frame anchor consistency**—how far a foot line or an anchor may drift between the frames of one set | **The strongest negative result of the sweep.** A published tolerance, or a check for it, was looked for: **none was found among the tools that were checked**, and the list was not kept, so no count is given. None of those tools stores a per-frame anchor it could validate. Pivot data, where it exists at all, is optional and user-authored. None of them can give a tolerance on a quantity its format does not store. **The finding stands—and the number was recovered anyway, by measuring external corpora rather than citing one. See the anchor tolerance register above.** |
| Anchor tolerance in general                                                                               | Same evidence: no published tolerance and no validation hook was found among the tools that were checked, and one of them has a preview judged by eye. The list was not kept, so no count is given. **Same resolution: measured, never cited.**                                                                                                                                                                                                                                                                                                                                            |
| Frame count per direction; animation-set length                                                           | An animation-density choice traded against file count and RAM. Tools publish frame _ordering_ support and never a frame _count_—there is no interoperation surface.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Direction-to-index mapping                                                                                | An application-private key into a filename template. No external consumer exists, so no external body can bound it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Filename templates                                                                                        | A private contract between a project's art side and its own loader.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Playback cadence, sampling stride, movement constants, camera scale ramps                                 | Feel-tuning constants. Standards publish timing only where it crosses safety or interop (flash thresholds, frame pacing); a cadence crosses neither. Violating them changes how a game **feels**.                                                                                                                                                                                                                                                                                                                                                                                          |
| Component box geometry and its internal margins                                                           | Layout of one component in one application. No external consumer, therefore no external bound even in principle.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Cache lifetime for shipped assets                                                                         | HTTP standards define the `max-age` **mechanism** and deliberately never a value: the correct TTL is a function of deploy cadence and whether URLs are content-addressed.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Art payload budget                                                                                        | Set by target download time on target networks—a product decision, not a format property.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Image format choice among universally-supported options                                                   | Standards publish what a decoder must **accept**, never which accepted format a producer should **emit**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Acceptability of a RAM ceiling                                                                            | The number derives cleanly; its acceptability does not. No vendor publishes a per-app texture-RAM budget for a browser tab.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Requiring every frame of one set to share a canvas                                                        | **No format requires this, and the industry answer is the opposite**: carry the untrimmed frame of reference in per-frame metadata and let frames differ. A project may still adopt the stricter rule—but as its own Layer C choice, not as a standard.                                                                                                                                                                                                                                                                                                                                    |
| Number of directions in a set                                                                             | A coverage choice traded against art budget—four directions, eight, or a mirrored set. Nothing outside the project bounds it: no tool publishes a direction count, and no consumer of the files can tell you what yours should be. Countable off the delivery once it exists; not derivable before it does.                                                                                                                                                                                                                                                                                |
| Device-fleet format support percentages                                                                   | Telemetry that moves month to month as the installed base turns over. Re-check at port-decision time; never carry the number forward.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

<a id="known-coverage-gap-in-this-register"></a>

### Known coverage gap in this register

**Not one web-platform source appears in it.** Every finding above is a native engine, a desktop
atlas packer, a Direct3D page, a container specification, or a store listing. A project rendering
through WebGL2/WebGPU inside a DOM box under CSS transforms is therefore uncovered: any tolerance
concerning `devicePixelRatio`, CSS box sizing, `object-fit` behaviour, or browser image decoding is
**unsearched**, not absent. A future sweep should start there.

---

<a id="conformance"></a>

## Conformance

A project bound by this document maintains a **conformance record** of its own—one file, living in
that project, which for **every** slot above states the project's chosen value, its provenance, and
its current status (met · open · deliberately excluded, with the reason).

**A rule with no conformance entry is a rule nobody is checking.** That is the whole mechanism: this
document cannot see your project, so the only thing that makes it binding is a record that names
each rule and answers for it. A conformance record listing a rule as "closed" while a consumer still
violates it is worse than no record, because the next reader stops looking—that failure has already
happened once in the field, and it is why the record must be written against measurement rather than
intent.

Suggested filename: `SPRITE-CONFORMANCE.md`, beside wherever this document sits.

**The conformance record is where measured numbers, file paths, commit references, and open
violations belong. None of them belong in this file.**
