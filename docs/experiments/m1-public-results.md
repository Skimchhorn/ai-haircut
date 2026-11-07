# M1 public-image probe: two model comparison

**Decision: continue research; do not enable guidance. M1 remains incomplete.**

On November 7, 2026, both pinned models ran on three publicly licensed photos.
This replaces the previous blank-input-only evidence with real-image execution
and a small qualitative failure review. It does not establish low-fade accuracy.
The user requested online sourcing; no participant recruitment or contact with
photographers/barbers was performed.

## Sources and eligibility

| Input | Attribution and reuse terms | Observed view and limits |
| --- | --- | --- |
| [Mid-fade 06](https://commons.wikimedia.org/wiki/File:Mid-fade_06.jpg) | Classic Barbers; [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Side view with shaved decorative lines; filename is not an independently verified style label |
| [Fade Hair Cut](https://commons.wikimedia.org/wiki/File:Fade_Hair_Cut.jpg) | Truth678; [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Side/rear oblique; exact fade class unverified |
| [Barber cutting hair with comb](https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_man_in_barber_shop.jpg) | Nenad Stojkovic; [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | Rear oblique with comb and hands obscuring hair; a failure probe outside the clean-view target |

Images were selected for available reuse terms and relevant visible content,
not randomly sampled. Age, participant identity, capture conditions and
participation consent have not been verified. They are public research probes,
not participants or a person-disjoint test set. There are **zero verified
low-fade back-view labels and zero reference hair/fade masks** in this probe.
The examined toddler hair-swirl image was excluded from this adult-focused task.

Originals are stored under ignored `data/private/m1/public-probes/`; local
outputs are under ignored `artifacts/private/m1/`. The
[machine-readable record](m1-public-probes.json) contains original URLs,
authors, licenses, file hashes, model hashes and numeric outputs. No photos or
overlays are committed. The local overlays add blue predicted regions; if
redistributed, preserve the source attribution, disclose modifications and
apply the source's applicable derivative license. No author endorsement is implied.

## Actual observations

HairSegmenter uses two output categories. SelfieMulticlass uses six, with hair
at category 1 in both. The latter has an [Apache 2.0 model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20Multiclass%20Segmentation.pdf)
and is intended for segmentation effects, not pixel-perfect haircut measurements.

| Input | HairSegmenter: fraction of full image predicted hair | Multiclass: fraction predicted hair | Between-model mask IoU |
| --- | --- | --- | --- |
| Mid-fade 06 | 0.044 | 0.052 | 0.505 |
| Fade Hair Cut | 0.243 | 0.334 | 0.662 |
| Barber back | 0.219 | 0.052 | 0.217 |

**These fractions and agreement scores are not accuracy.** They compare outputs
and quantify disagreement; there is no ground truth. A larger hair region is
not automatically better. Values are rounded here; the JSON holds full precision.
No general ranking or significance claim follows from three selected photos.

Qualitative inspection by the assistant (not a barber):

- Mid-fade 06: both models omit visible dark hair around the front/top boundary.
  The hair-only model has irregular gaps and isolated face/skin predictions.
- Fade Hair Cut: the multiclass output includes more visible short hair across
  the side/back. Both create a boundary through a gradual change in hair density;
  neither output explains whether that boundary corresponds to the chosen fade.
- Barber back: the hair-only model includes parts of the hand, comb and neck.
  Multiclass removes much of that spill but misses substantial visible rear hair.
  This is an occlusion failure example, not proof that all unobstructed rear
  views fail.

The inference is that these masks alone do not support a trustworthy fade
boundary or trimmer direction. Keep both as research candidates. Do not choose
the smoother output as ground truth or train one model on the other's output
while calling the result independently evaluated.

## Reproduction

Use the [existing environment and runner setup](m1-vision-feasibility.md).
Download each original URL listed in the JSON to its ID plus `.jpg` under
`data/private/m1/public-probes/`, and verify its SHA-256 before use.
For the second model:

```sh
curl --fail --location https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite -o data/private/m1/models/selfie_multiclass_256x256.tflite
.venv/bin/python packages/computer-vision/experiments/hair_baseline.py --image data/private/m1/public-probes/fade-hair-cut.jpg --model multiclass --run comparison-multiclass-fade
```

The runner verifies the model hash. Use `--model hair` for the original model
and a new run name for each comparison. Keep native input resolution and EXIF
orientation handling unchanged. To compute model agreement, use the same
`mask_iou` function on the two binary output masks; never call it label accuracy.

## Remaining M1 evidence

M1b now has actual model runs and inspected failure cases, but none establishes
the selected low-fade/back-view operating condition. M1a/M1c still need an
independently reviewed target and annotation guide; M1d still needs trustworthy
labels and independent subject splits. M1e's current decision is **hold the
guidance approach and continue data/label research**. It is not a model pass.

Online barber descriptions explain a style, but do not label every pixel of
these photos or validate the app's hints. Public licensing permits specified
uses of an image; it does not supply missing annotations. These requirements
were not relaxed to mark M1 complete.
