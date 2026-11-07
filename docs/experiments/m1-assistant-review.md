# Provisional visual review for M1

November 7, 2026. The user requested assistant judgment in place of waiting
for a barber. These are assistant-authored development annotations from the
original Figaro1k photographs. No professional barber review is claimed.
The reviewer previously saw model outputs, so this is not a blinded or
independent evaluation. Keep these labels out of a final accuracy benchmark.

## What is judged

Describe visible continuity from short to longer hair, conspicuous dark/light
bands, and whether pose/lighting prevents comparing the two sides. An apparent
dark area is not automatically excess hair. Do not infer guard length, exact
fade class, or a corrective trimmer motion from these single images.

| Image | Visible observations | Provisional development label | Uncertainty |
| --- | --- | --- | --- |
| Frame00960 | The lower rear region gradually changes from near-skin appearance to darker short hair. The transition into the dense upper section is more pronounced on the image-left; the crown swirl and head rotation affect the comparison. | Check upper transition visually | Cannot establish a defect or left/right imbalance from this angle. Flat top/upper shape also affects the target; low-fade class unverified. |
| Frame00974 | The nape and lower rear show a gradual short-to-long transition. A darker band is visible where the closely cropped section meets the longer combed-back hair. | Check upper transition visually | Product, comb direction and lighting can strengthen the apparent band. A deliberate style transition and poor blending cannot be reliably separated here. Exact low taper/low fade class unverified. |
| Frame00975 | The lower rear shows a gradual change into darker hair with no obvious abrupt shaved line at the supplied resolution. The upper center is denser, and the head is slightly rotated. | No obvious harsh line visible | This does not mean the haircut is correct or finished. Small defects, asymmetry and the intended fade height cannot be established. |

These labels mean "a candidate observation for development," not "cut here"
or "this area needs more cutting." They should not be converted into a
binary good/bad haircut score without an explicit definition and evaluation.

## How this changes the next experiment

A [second AI review](m1-second-ai-review.md) inspected the same three originals
without reading these labels or the benchmark outputs first. Its coarse labels
match this review: inspect the upper transition for Frame00960 and Frame00974;
no obvious harsh line visible for Frame00975. This is agreement on three
development examples, not an accuracy estimate. Shared model biases and image
ambiguity remain, so neither review validates the other as ground truth.

We can use these examples to prototype an annotation rubric and compare what
different visual methods notice. Keep label provenance as `assistant-provisional`,
retain ambiguous cases, and record reviewer exposure to model predictions.
Any apparent success against these labels measures agreement with this
assistant, not barber accuracy or user benefit. Human-independent haircut
validation remains unestablished; this review does not mark M1's original
barber-reviewed acceptance gates as passed.

Originals remain in ignored local storage under the dataset's research-use
conditions. See the [source protocol](m1-figaro-protocol.md),
[measured segmentation results](m1-figaro-results.md), and
[remaining data gates](m1-data-review.md).
