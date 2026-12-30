# Delivery checklist

For the person drawing the sprites, and the person accepting them. A line that carries a pointer
(`->`) points into [`SPRITE-DESIGN-DATUM.md`](SPRITE-DESIGN-DATUM.md); read the rule when the answer
is not obvious.

**Apart from a missing file, none of these fails loudly by itself.** Unless your project has its own
check for it, each of the others produces no error, no red build, and no crash. They ship and are
discovered later by someone who says the game "looks a bit off" and cannot say why. That is the
entire reason a checklist exists for something a compiler could otherwise catch.

---

## Before drawing

```
[ ] The canvas size for this set is written down and agreed BEFORE the first frame.
    No standard publishes one, and no format REQUIRES every frame of a set to share
    one either — the industry answer is the opposite. Sharing a canvas across the set
    is a stricter rule a project may adopt as its own choice.
    Adopt it deliberately, not because a standard said so.       -> unbounded register

[ ] Each state has enough source pixels for the width it is really painted at:
    painted CSS width × devicePixelRatio, with any runtime scale counted once, at its
    largest.                                                                               -> P2

[ ] You know every renderer that will consume these files, and the box each one draws into.
    Several boxes are allowed. The failure is a box nobody answered for: each one that
    pins an aspect ratio gets matching art, or compensates with a comment naming the
    source canvas, and every pinned aspect number says where it comes from.                -> L1

[ ] The foot line — where the character's feet meet the ground — is decided and marked.
    This is the datum. Everything else is located from it.                                 -> E1
```

## While drawing

```
[ ] Feet land on the same line in every frame of a pose-hold set (idle, turn, stationary
    cast). Within the tolerance for that animation kind — see the anchor tolerance
    register. A character standing still has no reason to change height.                   -> register

[ ] Locomotion and action sets may move the feet, because the animation depicts movement.
    Alignment error (xDir) and depicted movement (inDir) are DIFFERENT quantities with
    different bands. Do not merge them.                                                    -> register

[ ] The horizontal centre is stable across directions, so that a character does not shift
    sideways when it turns. This is advice: the standard states no rule or tolerance for it.
```

## Before delivering

```
[ ] Frame counts match what was agreed, exactly. A missing file is a 404 and a broken
    image; an extra file is art that ships and never renders.

[ ] Directional sets are ordered by the agreed convention, and you have checked it rather
    than assumed it. Getting this wrong produces NO error — the character simply faces
    the wrong way, forever. Layer C is where this belongs and the standard says so: no
    measurement of the art can tell you which number means "south". Agree it in writing,
    then treat changing it as a rename of every file you have already sent.               -> Layer C

[ ] Nothing was re-cropped or re-canvased silently. A crop or a resize of shipped art is
    allowed and owes two things in the same commit: the original geometry (the source
    canvas and what was trimmed), recorded somewhere other than version control history,
    and every consumer listed with the effect on it.                                       -> L2

[ ] Trimming, if your pipeline trims, preserves the untrimmed frame of reference. An
    anchor that does not survive trimming is not an anchor.                                -> E2

[ ] Any deviation from the agreed spec is STATED at delivery — different canvas, different
    count, different animation kind. Stating it is enough for a Layer C value only. For
    any other layer, the table says who may change it and how. A silent difference is
    never acceptable.                                                                      -> How to read this
```

## For the accepting side

```
[ ] Every rule in the standard has a row in your conformance record, including the ones
    you are choosing not to meet. A rule with no entry is a rule nobody is checking.

[ ] For a sprite drawn into a 3D scene, sizes come from the art, not from the box. If a
    layout decides how big a character renders, two sheets of different sizes
    produce two different characters and nobody asked for that.                            -> E3

[ ] The foot offset travels with the size, in the same record. Scale alone puts a sprite
    at the right size in the wrong place.                                                  -> E1, E3

[ ] You measured. Not inferred, not eyeballed in one scene — ran an instrument over the
    shipped files and wrote down what it said.
```
