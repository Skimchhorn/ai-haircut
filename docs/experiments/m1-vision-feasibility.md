# M1: rear-view low-fade feasibility

**Status: in progress; public mask benchmark run, reviewed fade labels missing.**
The offline mask runner is implemented. M1 is not complete and no style/view
has passed. A successful synthetic smoke run only establishes that the model
can execute on this computer.

The user has requested online sources rather than supplying photos. A
[two-model comparison on three publicly licensed photos](m1-public-results.md)
now records real-image outputs and failures. Those probes do not establish the
selected low-fade/back-view target or replace independent annotations.

The [210-image Figaro1k benchmark](m1-figaro-results.md) now supplies published
hair-region reference masks and a measured comparison of both models. It still
does not supply independently reviewed fade-zone or advice labels.

## Experiment question and fixed scope

Start with **low fade, back view, one adult in the image**, with a stable camera
and both ears and nape visible. Can an existing model find visible hair well
enough to support a later, separately evaluated fade-zone comparison?
This choice is a development starting point; no style has been validated.

The first output is a binary hair mask. It measures neither hair length nor
blend quality. The runner does not produce cutting directions or enable the
application's guidance policy.

## Model and data review

- Candidate: Google MediaPipe HairSegmenter float32, artifact version 1,
  512 × 512 model input; output classes 0 background and 1 hair.
- Model license: Apache 2.0, explicitly stated in the
  [Google model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20-%20Hair%20Segmentation.pdf).
- The model card describes a selfie use case and frontal-camera evaluation.
  Rear-head accuracy is unestablished. Keep occlusion, distance, lighting,
  motion blur, hair texture and hair/skin contrast in the failure review.
- Implementation follows the [official Image Segmenter Python API](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter?tab=Python).
- Fixed model [download](https://storage.googleapis.com/mediapipe-models/image_segmenter/hair_segmenter/float32/1/hair_segmenter.tflite).
  SHA-256: `2628cf3ce5f695f604cbea2841e00befcaa3624bf80caf3664bef2656d59bf84`.
  The runner rejects a different artifact so a person/background model cannot
  silently be reported as a hair model.
- No recruited participant images or reviewed fade annotations are present. No data license
  or participant consent is implied by the model's license.
- [Figaro1k's authors](https://www.michelesvanera.org/figaro-1k/) describe web-collected
  images for nonprofit scientific experiments. Its texture categories do not
  supply the required barber-confirmed low-fade labels or participant consent.
  After the user requested online-only sourcing, the authors' archive was used
  for the local nonprofit research benchmark linked above. It is not a source
  of consented study participants or commercial training permissions.

## Annotation and acquisition draft — requires barber approval

The recruitment plan below is retained as the original study design, not a
request for the user to supply photos. Current work uses licensed online
research probes. A future online dataset must document its reuse basis,
annotation provenance and grouping/split limitations before supplying accuracy
evidence; licensing alone does not establish consent or label quality.

Use the [low-fade profile](../styles/low-fade.md) to agree on the target's
coverage, shortest finish and transition shape. Have a barber resolve its
distinction from the low taper before assigning style labels.

1. Record participant consent for local analysis, separately from permission
   to publish images. Use anonymous subject IDs. Never commit raw photos.
2. Capture stable back views under ordinary, brighter and dimmer lighting;
   record device, lighting, occlusion and view. Do not assume changing darkness
   means changing haircut quality. Capture tools-down inspection images.
3. Record subject ID, split, image filename, source/consent record, actual style
   confirmed by reviewer, finish, view, condition, reviewer and label version.
4. Draw visible hair masks at the image's EXIF-oriented dimensions: 0 background,
   255 hair. Review difficult stubble/hairline boundaries. Mark an entire example
   `cannot judge` if a reliable mask is unavailable; report excluded counts.
5. Annotate the fade transition separately. A hair silhouette is not a fade-zone
   label. Record acceptable/needs-review/cannot-judge and reviewer disagreement.
6. Use the [shared pilot split](../evaluation.md): 12 people, 6 development /
   3 validation / 3 final test. This is a proposed recruitment target, not data
   that exists. All frames from a person must stay in the same split.

Before opening the final test data, have the reviewer approve the annotation
guide and numerical acceptance thresholds. Proposed mask screening thresholds
are median per-person hair IoU ≥0.85 with no person's mean below 0.70. These are
engineering hypotheses, not clinical or barber standards. They cannot unlock
guidance. Set a separate fade-zone and advice protocol before evaluating those
capabilities. Keep the final test untouched during tuning.

## Reproduce the runner

Use Python 3.12 and an isolated environment. From the repository root:

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install -r packages/computer-vision/experiments/requirements.txt
mkdir -p data/private/m1/models
curl --fail --location https://storage.googleapis.com/mediapipe-models/image_segmenter/hair_segmenter/float32/1/hair_segmenter.tflite -o data/private/m1/models/hair_segmenter.tflite
.venv/bin/python packages/computer-vision/experiments/hair_baseline.py --smoke --run smoke-001
.venv/bin/python -m unittest discover -s packages/computer-vision/experiments -p 'test_*.py'
```

For an authorized image, use a fresh run name:

```sh
.venv/bin/python packages/computer-vision/experiments/hair_baseline.py --image data/private/m1/back.jpg --reference data/private/m1/back-mask.png --run subject01-back
```

Omit `--reference` for an unlabeled inspection; IoU is then null. Empty union
also produces null rather than a perfect score. Reference dimensions must match
the oriented image; labels are never silently resized. Existing run folders
are not overwritten. If an inference fails, keep its partial folder as failure
evidence and choose a new run name for the retry.

Each run writes a mask, blue diagnostic overlay and JSON record under ignored
`artifacts/private/m1/`. The overlay is for developer inspection, not haircut
guidance. The record includes model/input/reference hashes, dependency version,
dimensions, predicted hair fraction and optional IoU. Its single first-inference
timing excludes loading and output and is not a live-performance benchmark.
Local setup may use the project's private tool runtime; the commands above are
the portable setup. Raw input and output remain ignored by Git.

## Gate status and next decision

Local checks on November 7, 2026: the pinned model executed on a uniform gray
synthetic image and returned no hair pixels. No reference mask was supplied,
so accuracy is null. Three metric tests passed (partial overlap, empty union,
dimension mismatch); the project TypeScript check and 18 existing tests passed.
The first smoke attempt exposed a singleton output channel in MediaPipe 1.2.2;
the runner now accepts that representation and still checks pixel dimensions
and class IDs. Python experiment checks are run separately from the existing
TypeScript CI. This evidence verifies the runner only.

| Step | Evidence now | Still required |
| --- | --- | --- |
| M1a | Candidate, scope and draft protocol recorded | Barber-reviewed guide and frozen acceptance thresholds |
| M1b | Two models, three public probes and 210 published test images; rear failures inspected | Verified low-fade rear-view data in the declared operating conditions |
| M1c | Existing style profile linked | Expert-confirmed fade regions and labels |
| M1d | Published-mask IoU measured on 210 images including a fixed four-image rear subset | Person-disjoint target evaluation; fade-zone baseline and uncertainty results |
| M1e | **Hold: insufficient evidence** | Review actual results and decide go, narrow or stop |

The hold reflects missing target evidence and the failures in the public probes.
Do not replace those inputs with generated people, guessed barber labels or a
passing blank-image smoke check. M1 remains open until its acceptance evidence
exists. No live mirror, image generator or guidance model has been implemented.
