# SOURCES

**The locator register for `SPRITE-DESIGN-DATUM.md`.** One row per external citation in the
standard: where the claim lives, where the source lives, which version, and when someone last
looked.

It exists because the standard's own instruction—_"VERIFY ANY VERSION-SENSITIVE CLAIM AGAINST ITS
CITED SOURCE BEFORE RELYING ON IT"_ (`LICENSE`)—was unexecutable. Every citation in the standard is
a bare title. A reader could not click through, and both factual defects the first audit found
survived precisely because of that.

## What this file deliberately does not contain

**No values.** Not a pixel dimension, not a tolerance, not a ceiling, not a percentage, not a
default. The standard is the one home for every number, and a second copy of a number is the exact
defect that document spends several pages warning about. The columns here are locators and dates.

**No verdicts.** A row records where a source is, not whether the standard read it correctly. A
proven defect belongs in `ERRATA.md`; a held/moved/unreachable verdict belongs in the caretaker's
re-validation record. Two rows below carry locators for claims an audit has questioned—the evidence
is filed there, not here.

## How to re-run this

Fetch every `url` in order. Confirm the cited content is still on the page, then set `accessed` to
the date you looked. A source that has moved gets its `url` corrected in place. A source that has
died gets marked `UNREACHABLE` **with what was tried**—never deleted, and never replaced by a
guessed URL. A row saying "could not reach, tried X and Y" is worth more than a plausible link that
404s for the next reader. `id` is stable and is never renumbered.

**Line numbers drift.** The `line` column was taken against the working tree at commit `3ad1e55`
with uncommitted edits present on 2026-08-11—an anchor-insertion pass had already shifted every line
number in the second half of the file by roughly a hundred. Re-check the column whenever the
standard's line count changes.

**Full re-derivation, 2026-09-03.** Every row's `line` below was re-derived against the CURRENT
`SPRITE-DESIGN-DATUM.md` working copy (788 lines; the file has grown and reorganized substantially
since 08-11—several prose citations moved into consolidated tables), by `grep -n` for the row's own
distinguishing citation text, not by offsetting the old numbers. Method: for each row, the shortest
substring of its `cited as` text that is unique in the file was located, and the line it resolves to
today is recorded. Two rows could not be re-derived this way and were marked `UNRESOLVED` in place
(S-034 was resolved in 2.0.5; S-042 still is)—see their notes.

**Full re-derivation, 2026-12-16.** Every row's `line` was re-derived again by the same method
against `SPRITE-DESIGN-DATUM.md` as it stands on 2026-12-16 (801 lines). A citation that wraps
across lines is recorded at the line where its text begins. S-042 stays `UNRESOLVED`: its cited
title matches no line of the standard. S-037 has no line, as before.

**Shifted by five lines, 2026-12-22.** A figure in section E1 added five lines to
`SPRITE-DESIGN-DATUM.md` after line 409, so the file now has 806 lines. The 24 rows whose citation
stands below the figure moved by five, and each citation was found again at its new line. The rows
above the figure did not move.

**Shifted again, 2026-12-30, with the corrections that `CHANGELOG.md` lists under `[3.0.0]`.** They
add one line in section A1, one in section A2, and more below line 480. The 38 rows whose citation
stands after line 218 were taken again, and S-040 moved to the Recommendation table. The rows above
did not move.

**Shifted by five lines, 2027-01-01.** The heading of the foot measurement's method and the sentence
under it added five lines to `SPRITE-DESIGN-DATUM.md` after line 565, so the file now has 826 lines.
The 20 rows whose citation stands below the heading moved by five, and each citation was found again
by the whole text of its line. The rows above the heading did not move.

## Class

The standard's third standing rule: every citation states whether it is a **specification**, a
**vendor document**, a **tool default**, or a **recommendation**. They do not weigh the same. The
standard itself tags nine of its citations inline, seven `VENDOR_DOC` and two `RECOMMENDATION`;
`SPECIFICATION` and `TOOL_DEFAULT` appear zero times as a citation tag, though `TOOL_DEFAULT` names
a register heading. Every class assignment below not carried by an inline tag in the standard was
made here, by the caretaker, and is open to the owner's correction.

**One value outside the four.** The corpus rows (S-024, S-025) are classed `EXTERNAL-MEASURED`—the
standard's own class for a measured corpus. A corpus is material a measurement was taken from, not a
document making a claim, and forcing it into one of the four would be the mis-attribution this
register exists to prevent. This is a fifth enum value and a checker built to the four-value schema
will reject it. That rejection is the intended signal, not an oversight.

## Re-validation intervals, by class of source

Chosen by how fast each class actually moves, not per row:

| class of source                                                        | interval | why                                                                                |
| ---------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- |
| Store and console policy (Google Play, App Store, Android)             | `90d`    | Fastest-moving class here. Accepted sizes and serving rules change without notice. |
| Engine documentation (Unity, Godot, Unreal)                            | `180d`   | Moves per release. Unity docs are per-version; Godot's `/en/stable/` is a pointer. |
| Rolling specifications (Vulkan `latest`, Metal MSL)                    | `1y`     | Versioned, but the URL tracks the newest revision rather than a frozen one.        |
| Tool defaults and atlas packers                                        | `1y`     | Move quietly at point releases; a changed default is never announced loudly.       |
| Corpora (rolling repositories)                                         | `1y`     | Content grows; licence structure and credit files are what matter and rarely move. |
| Purchasable standards on an edition cycle (ASME, ISO)                  | `5y`     | Edition cycles are long and publicly announced.                                    |
| Frozen specifications (OpenGL 1.0, WebGL1/GLES2, D3D9/D3D10, RFC 9111) | `never`  | Published and closed. They do not move; only their hosting does.                   |

`UNREACHABLE` is a state, not a schedule—such a row keeps its class's interval.

A row no longer cited by the standard (S-037) keeps its id and is set to `never`: it is not swept,
because nothing depends on it.

---

## Standards named in prose

| id    | cited as   | line | class         | url                                                                                      | version                | accessed   | revalidate |
| ----- | ---------- | ---- | ------------- | ---------------------------------------------------------------------------------------- | ---------------------- | ---------- | ---------- |
| S-001 | ASME Y14.5 | 69   | SPECIFICATION | https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing | 2018 (reaffirmed 2024) | 2026-08-11 | 5y         |
| S-002 | ISO 1101   | 69   | SPECIFICATION | UNREACHABLE—403 on `iso.org/standard/66777.html` and on `iso.org/obp/ui`                 | unverified             | 2026-08-11 | 5y         |

S-001's catalogue page is public; the standard's text is sold, not published. S-002 could not be
reached at all: ISO's catalogue and its Online Browsing Platform both returned 403. The edition is
therefore recorded as unverified rather than guessed.

## Graphics API specifications

| id    | cited as                                                 | line | class         | url                                                                                                                      | version                 | accessed   | revalidate |
| ----- | -------------------------------------------------------- | ---- | ------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------- | ---------- | ---------- |
| S-003 | "the only one WebGL/WebGPU exposes" (UV 0–1)             | 191  | SPECIFICATION | UNREACHABLE—403 on `registry.khronos.org/webgl/specs/latest/1.0/`                                                        | WebGL 1.0               | 2026-08-11 | never      |
| S-004 | `VkSamplerCreateInfo::unnormalizedCoordinates = VK_TRUE` | 192  | SPECIFICATION | https://docs.vulkan.org/spec/latest/chapters/samplers.html                                                               | spec `latest` (rolling) | 2026-08-11 | 1y         |
| S-005 | `constexpr sampler s(coord::pixel, …)`                   | 193  | SPECIFICATION | https://developer.apple.com/metal/Metal-Shading-Language-Specification.pdf                                               | unversioned at the URL  | 2026-08-11 | 1y         |
| S-009 | "On WebGL1 specifically"—NPOT sampling restrictions      | 235  | SPECIFICATION | UNREACHABLE—403 on `registry.khronos.org/webgl/specs/latest/1.0/`                                                        | WebGL 1.0 / GLES 2.0    | 2026-08-11 | never      |
| S-011 | "could not reach a Khronos _specification_" (ASTC)       | 260  | SPECIFICATION | UNREACHABLE—403 across `registry.khronos.org`                                                                            | —                       | 2026-08-11 | 1y         |
| S-018 | OpenGL 1.0 (1992)                                        | 389  | SPECIFICATION | UNREACHABLE—403 on `registry.khronos.org/OpenGL/specs/gl/glspec10.pdf` and on `registry.khronos.org/OpenGL/index_gl.php` | 1.0 (1992)              | 2026-08-11 | never      |
| S-043 | HTTP standards define the `max-age` **mechanism**        | 788  | SPECIFICATION | https://www.rfc-editor.org/rfc/rfc9111.html                                                                              | RFC 9111 (June 2022)    | 2026-08-11 | never      |

**`registry.khronos.org` blocks automated fetches.** Every address tried on that host returned 403;
three are named above, and what was tried includes the one the standard's own honest-weakness note
(lines 260 to 263, re-derived 2026-12-30; line 252 at 2026-09-03 and line 236 at 08-11; "the
external sweep could not reach a Khronos _specification_") says the sweep could not reach. The
standard was right about the reach; the block is at the host, not the document. S-004 is reachable
only because Khronos also publishes the Vulkan specification on `docs.vulkan.org`, which does not
block. No equivalent unblocked mirror was found for WebGL 1.0, GLES 2.0, or OpenGL 1.0.

S-005 resolves and serves a PDF, but the file exceeds the fetch size limit, so its content and
version string are unread. The locator is confirmed live; the citation is not confirmed present.

## Engine and runtime vendor documentation

| id    | cited as                                                                    | line | class          | url                                                                                                                     | version                  | accessed   | revalidate |
| ----- | --------------------------------------------------------------------------- | ---- | -------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------ | ---------- | ---------- |
| S-006 | Unity 2D Pixel Perfect package 5.0, _Pixel Perfect Camera_                  | 209  | VENDOR_DOC     | https://docs.unity3d.com/Packages/com.unity.2d.pixel-perfect@5.0/manual/index.html                                      | package 5.0.3            | 2026-08-11 | 180d       |
| S-007 | Unity Manual, _Import a texture_                                            | 223  | RECOMMENDATION | https://docs.unity3d.com/Manual/ImportingTextures.html                                                                  | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-008 | Unity Manual, _Import a texture_                                            | 233  | VENDOR_DOC     | https://docs.unity3d.com/Manual/ImportingTextures.html                                                                  | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-010 | "MDN tutorial prose"                                                        | 239  | VENDOR_DOC     | https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL                             | unversioned              | 2026-08-11 | 180d       |
| S-012 | BCn on **Direct3D 11 and earlier**                                          | 257  | VENDOR_DOC     | https://learn.microsoft.com/en-us/windows/win32/direct3d10/d3d10-graphics-programming-guide-resources-block-compression | page updated 2025-04-15  | 2026-08-11 | never      |
| S-013 | Godot 4 documentation, _Multiple resolutions_                               | 305  | RECOMMENDATION | https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html                                    | `/en/stable/` serves 4.7 | 2026-08-11 | 180d       |
| S-014 | Aseprite (`sourceSize` / `spriteSourceSize`)                                | 346  | VENDOR_DOC     | https://gist.github.com/dacap/db18e5747a4b6e208d3c                                                                      | unversioned              | 2026-08-11 | 1y         |
| S-015 | libGDX (`offsetX` / `originalWidth`)                                        | 347  | VENDOR_DOC     | https://github.com/libgdx/libgdx/blob/master/gdx/src/com/badlogic/gdx/graphics/g2d/TextureAtlas.java                    | `master`                 | 2026-08-11 | 1y         |
| S-016 | Unity (`Sprite.pivot` in import metadata)                                   | 347  | VENDOR_DOC     | https://docs.unity3d.com/ScriptReference/Sprite-pivot.html                                                              | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-019 | `SpriteAlignment.BottomCenter`—Unity ScriptReference                        | 405  | VENDOR_DOC     | https://docs.unity3d.com/ScriptReference/SpriteAlignment.BottomCenter.html                                              | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-022 | `Sprite.pixelsPerUnit`—Unity ScriptReference                                | 447  | VENDOR_DOC     | https://docs.unity3d.com/ScriptReference/Sprite-pixelsPerUnit.html                                                      | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-023 | `SpriteBase3D.pixel_size`—Godot 4 documentation                             | 450  | VENDOR_DOC     | https://docs.godotengine.org/en/stable/classes/class_spritebase3d.html                                                  | `/en/stable/` serves 4.7 | 2026-08-11 | 180d       |
| S-031 | Unity Manual, _Import a texture_ (texture dimension ceiling)                | 710  | VENDOR_DOC     | https://docs.unity3d.com/Manual/ImportingTextures.html                                                                  | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-032 | Unreal Engine, _Texture Format Support and Settings_                        | 711  | VENDOR_DOC     | https://dev.epicgames.com/documentation/en-us/unreal-engine/texture-format-support-and-settings-in-unreal-engine        | UE 5.8 documentation     | 2026-08-11 | 180d       |
| S-033 | Unity Manual, _Sprite (2D and UI) texture Import Settings window reference_ | 712  | VENDOR_DOC     | https://docs.unity3d.com/Manual/texture-type-sprite.html                                                                | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-034 | Unity 2D Pixel Perfect 5.0                                                  | 732  | VENDOR_DOC     | https://docs.unity3d.com/Packages/com.unity.2d.pixel-perfect@5.0/manual/index.html                                      | package 5.0.3            | 2026-08-11 | 180d       |
| S-035 | Unity (no Godot or Unreal page is held)                                     | 730  | RECOMMENDATION | https://docs.unity3d.com/Manual/ImportingTextures.html                                                                  | Unity 6.5 (6000.5)       | 2026-08-11 | 180d       |
| S-036 | Godot 4, _Multiple resolutions_                                             | 731  | RECOMMENDATION | https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html                                    | `/en/stable/` serves 4.7 | 2026-08-11 | 180d       |

**Godot's `/en/stable/` is a moving pointer, not a version.** On the access date it serves **Godot
4.7**. A reader following these URLs a year from now will be reading a different engine release
under the same URL; that is why the version column records what `stable` resolved to rather than
repeating the word.

**Unity's versionless URLs redirect to the current release**, which on the access date is **Unity
6.5 (6000.5)**. Pinning a version into the path (`/6000.5/Documentation/Manual/...`) freezes the
content but eventually 404s as old versions age out, so the versionless form is recorded and the
resolved version noted beside it.

**S-034 was resolved in 2.0.5.** Version 1.1.0 moved the Pixel-exact rendering row from the hard
limits to the Recommendation table, into the place of a row it removed, "Store listing aspect
targets", and the moved row kept that row's source cell, "Google Play Console Help". The standard
then cited this package a second time under the wrong name, and a search for "Unity 2D Pixel Perfect
5.0" found only S-006. 2.0.5 restores the source (`ERRATA.md`, E-006), and S-034 points at the row
again.

One title is corrected and one attribution is taken back, neither of them a defect in substance. The
standard now cites S-033 by its page's title, _"Sprite (2D and UI) texture Import Settings window
reference"_; it used to say _"Sprite texture type reference"_. S-035's attribution used to name
Godot and Unreal as corroborating the Unity recommendation, with no page of either; the standard now
says that it holds none.

## Store and platform policy

| id    | cited as                                                              | line                 | class          | url                                                                                                    | version     | accessed   | revalidate |
| ----- | --------------------------------------------------------------------- | -------------------- | -------------- | ------------------------------------------------------------------------------------------------------ | ----------- | ---------- | ---------- |
| S-017 | "An Android App Bundle that targets texture compression formats…"     | 377                  | VENDOR_DOC     | https://developer.android.com/guide/playcore/asset-delivery/texture-compression                        | unversioned | 2026-12-10 | 90d        |
| S-026 | Google Play Console Help, _Add preview assets_ (screenshot, per side) | 705                  | VENDOR_DOC     | https://support.google.com/googleplay/android-developer/answer/9866151                                 | unversioned | 2026-12-10 | 90d        |
| S-027 | Google Play Console Help (screenshot, aspect)                         | 706                  | VENDOR_DOC     | https://support.google.com/googleplay/android-developer/answer/9866151                                 | unversioned | 2026-12-10 | 90d        |
| S-028 | Google Play Console Help (listing icon)                               | 707                  | VENDOR_DOC     | https://support.google.com/googleplay/android-developer/answer/9866151                                 | unversioned | 2026-12-10 | 90d        |
| S-029 | Google Play Console Help (feature graphic)                            | 708                  | VENDOR_DOC     | https://support.google.com/googleplay/android-developer/answer/9866151                                 | unversioned | 2026-12-10 | 90d        |
| S-030 | Apple, App Store Connect Help (screenshot sizes)                      | 709                  | VENDOR_DOC     | https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications | unversioned | 2026-12-10 | 90d        |
| S-037 | Google Play Console Help (listing aspect targets)                     | **REMOVED in 1.1.0** | RECOMMENDATION | https://support.google.com/googleplay/android-developer/answer/9866151                                 | unversioned | 2026-08-11 | never      |

**S-037 is no longer cited.** Its row, "Store listing aspect targets", left the standard in 1.1.0
(see S-034 above). The id is kept and never renumbered, and its revalidate is `never` because
nothing cites it now.

All four Google Play rows resolve to one page. Neither store versions or dates its help pages, so
`accessed` is the only handle a reader has on when the policy was read—which is why this class
carries the shortest interval in the register.

## Tool defaults and atlas packers

| id    | cited as                     | line | class          | url                                                                                           | version                | accessed   | revalidate |
| ----- | ---------------------------- | ---- | -------------- | --------------------------------------------------------------------------------------------- | ---------------------- | ---------- | ---------- |
| S-020 | cocos2d-x                    | 421  | TOOL_DEFAULT   | https://docs.cocos2d-x.org/api-ref/cplusplus/v4x/d3/d5c/classcocos2d_1_1_sprite.html          | v4.x                   | 2026-08-11 | 1y         |
| S-021 | Tiled                        | 425  | TOOL_DEFAULT   | https://doc.mapeditor.org/en/stable/manual/objects/                                           | `/en/stable/` → 1.12   | 2026-08-11 | 1y         |
| S-038 | Unity Sprite Atlas           | 741  | TOOL_DEFAULT   | https://docs.unity3d.com/6000.3/Documentation/Manual/sprite/atlas/sprite-atlas-reference.html | Unity 6.3 LTS (6000.3) | 2026-08-11 | 180d       |
| S-039 | libGDX TexturePacker         | 742  | TOOL_DEFAULT   | https://libgdx.com/wiki/tools/texture-packer                                                  | unversioned (wiki)     | 2026-08-11 | 1y         |
| S-040 | TexturePacker                | 733  | RECOMMENDATION | https://www.codeandweb.com/texturepacker/documentation/texture-settings                       | unversioned            | 2026-08-11 | 1y         |
| S-041 | Godot 4.x TileSetAtlasSource | 743  | TOOL_DEFAULT   | https://docs.godotengine.org/en/stable/classes/class_tilesetatlassource.html                  | Godot 4.7 (`stable`)   | 2026-09-25 | 180d       |

S-038 is the one row that had to be version-pinned: the versionless
`docs.unity3d.com/Manual/sprite-atlas-reference.html` returns 404, and the page lives under a
version-and-section path. Expect this locator to need repair sooner than its siblings.

S-038 open residual: this row cites Unity's Sprite Atlas reference page, last read 2026-08-11 (the
row, and the sweeps in `REVALIDATION.md`). Whether a Sprite Atlas V2 asset shares the 4 px default
is not on that page and is not verified anywhere in this repository.

**S-041 RESOLVED (2026-09-25).** The locator is Godot's `TileSetAtlasSource` class reference,
property `use_texture_padding`: `bool use_texture_padding = true` (Godot 4.7, the `stable`
documentation branch), described as "If `true`, generates an internal texture with an additional one
pixel padding around each tile." The 4.0 class reference carries the same property, default and
wording, which is why the row says 4.x. That is a documented, default-on 1 px, so the standard's
number holds; the row is scoped to Godot's TileSet atlas, and the standard's row now says so. It is
not an engine-wide claim: Godot's generic sprite-sheet importer, `ResourceImporterTextureAtlas`,
documents no padding property. The two history paragraphs below stay as the record of the earlier
pass, which searched that importer and found nothing.

History—⚠️ **INCONSISTENCY, flagged not resolved (2026-09-03 re-derivation; resolved above).** The
standard now prints a Godot row at line 712 ("Atlas padding · 1 px · Godot") in the same table this
row's `cited as` text matches—a specific value that did not exist there at 08-11, when this row was
written as UNREACHABLE. This unit's scope is line re-derivation only; finding S-041 a URL is new
research, not performed here. The owner/caretaker should re-check whether S-041 is still genuinely
unreachable now that the standard itself asserts a value for it.

History—**S-041 could not be located** (as of 08-11; resolved 2026-09-25, above). Godot's
`ResourceImporterTextureAtlas` documents four import properties and none of them is a padding; the
_Importing images_ tutorial documents no atlas padding; a site-restricted search of
`docs.godotengine.org` surfaced no page stating one. What the search did surface was community
guidance, which is not a tool default and must not be promoted to one. The row is recorded as
unreachable rather than filled with a plausible URL. It is a third citation without a findable
source, alongside the two the audit already named.

S-040's page states the "at least" guidance the standard quotes but publishes no default value for
it, so the standard files the row under Recommendation and its class here is `RECOMMENDATION`.

## Corpora

| id    | cited as                                        | line | class             | url                                                                                | version               | accessed   | revalidate |
| ----- | ----------------------------------------------- | ---- | ----------------- | ---------------------------------------------------------------------------------- | --------------------- | ---------- | ---------- |
| S-024 | Universal LPC Spritesheet (Liberated Pixel Cup) | 657  | EXTERNAL-MEASURED | https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator | unversioned (rolling) | 2026-08-11 | 1y         |
| S-025 | Battle for Wesnoth                              | 664  | EXTERNAL-MEASURED | https://github.com/wesnoth/wesnoth                                                 | unversioned (rolling) | 2026-08-11 | 1y         |

Both repositories exist, both ship the per-file credit files the standard names (`CREDITS.csv`,
`copyrights.csv`), and both describe the per-file licence structure the standard describes. The
standard already prints these two locators inline as bare `github.com/...` paths—they are the only
two citations in the whole document that carry any locator at all.

## Locators for claims the standard makes without naming a source

These rows are **not** citations in the standard, except S-044, which it cites by name. Each of the
others supplies the locator for a claim the standard states, or once stated, with no attribution or
with one an audit has questioned. They are recorded here so the owner has the right URL in hand when
deciding what, if anything, to do about the frozen text.

| id    | cited as                                                                  | line           | class         | url                                                                                                               | version                 | accessed   | revalidate |
| ----- | ------------------------------------------------------------------------- | -------------- | ------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------- | ---------- | ---------- |
| S-042 | Microsoft Learn, _Bilinear Texture Filtering_                             | **UNRESOLVED** | VENDOR_DOC    | https://learn.microsoft.com/en-us/windows/win32/direct3d9/bilinear-texture-filtering                              | page updated 2025-03-11 | 2026-08-11 | never      |
| S-044 | Microsoft Learn, _Coordinate Systems_ (Direct3D 10)                       | 767            | VENDOR_DOC    | https://learn.microsoft.com/en-us/windows/win32/direct3d10/d3d10-graphics-programming-guide-resources-coordinates | page updated 2025-03-11 | 2026-08-11 | never      |
| S-045 | _(named as not verified, not cited)_—Vulkan sampling coordinate systems   | 767            | SPECIFICATION | https://docs.vulkan.org/spec/latest/chapters/textures.html                                                        | spec `latest` (rolling) | 2026-08-11 | 1y         |
| S-046 | _(not attributed)_—"block-compression documentation from tooling vendors" | 262            | VENDOR_DOC    | https://github.com/ARM-software/astc-encoder/blob/main/Docs/FileFormat.md                                         | `main`                  | 2026-08-11 | 1y         |

**S-042's `line` is UNRESOLVED as of 2026-09-03**—no distinct citation of "Bilinear Texture
Filtering" was found anywhere in the current standard; the half-texel-offset discussion this row
used to sit beside (old line 668) has been consolidated into the single derived-arithmetic table row
now carrying S-044/S-045 (line 767, re-derived 2027-01-01; line 762 at 2026-12-30), and that row
cites Coordinate Systems by name, and names Vulkan only to say that it was not verified; it does not
carry this URL. The url itself is not in question—only whether the standard still cites it at all.
Left unresolved rather than pointed at the merged row it may no longer belong to.

S-042 is live and the page is exactly what its title says, but the substance the standard attributes
to it is not on it. S-044 is where that substance actually lives. S-045 is the locator of the Vulkan
page; its texel coordinate section was not verified (`ERRATA.md`, E-002). Both are now consolidated
into one table row (line 767, re-derived 2027-01-01; line 762 at 2026-12-30) rather than the
separate prose line each held at 08-11.

S-046 supplies the vendor-level locator for the ASTC padding correction. The standard states at
lines 261 and 262 (re-derived 2026-12-30; line 253 at 2026-09-03 and line 237 at 08-11) that the
correction is "corroborated at **vendor level only** (block-compression documentation from tooling
vendors)" and names no vendor—this is Arm's own encoder documentation, and it states the padding
behaviour directly. The standard's "Honest weakness" note, which begins at line 260 (re-derived
2026-12-30; line 252 at 2026-09-03 and line 236 at 08-11), stands unchanged: this is vendor
documentation, not the Khronos specification, and it must keep being cited as such.
