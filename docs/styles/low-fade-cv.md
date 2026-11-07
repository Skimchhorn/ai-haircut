# Low fade: CV and evaluation baseline

**Status:** fade evaluation remains proposed. An [offline hair-mask runner](../experiments/m1-vision-feasibility.md)
now exists; no trained fade-quality model, participant data, or pass result exists.

## Question

Can the system localize and assess the barber-approved low fade region on the
back and sides, while distinguishing it from the localized low-taper target?

## Input and labels

First fix the low fade's bottom finish (skin, stubble, or guard length) and
coverage with a barber. Collect consented, clearly labeled back and side views.
For each image/clip, label visible head/hair, low-fade transition zone, lower
edge, view, finish, image quality, and `acceptable`, `needs review`, or
`cannot judge`. Use a separate label for ambiguous low-taper/low-fade cases.

## Baseline to test

1. Run a license-checked pretrained hair segmenter.
2. Represent candidate transition zones relative to visible head landmarks, not
   raw image pixels.
3. Compare a simple zone/profile baseline with expert annotations; do not use
   raw brightness as a blend score.
4. Abstain on poor lighting, occluded ears/nape, uncertain view, or unknown
   finish.

The generic mask locates hair; it does not classify a low fade or judge quality.
Fine-tune only after errors show a specific gap and additional labeled examples
are available.

## Evaluation gate

Use person-disjoint development and held-out sets. Report zone overlap, boundary
error, class agreement, expert agreement, false `acceptable`/`needs review`
decisions, and abstention coverage by back/side view and relevant conditions.
Compare low fade against low taper explicitly. Keep the style unavailable if
the two labels cannot be separated consistently. See the shared
[evaluation protocol](../evaluation.md).
