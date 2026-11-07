 # M1: measured public hair-segmentation baseline

**M1 is complete under the [revised AI-review scope](m1-ai-acceptance.md). Decision: continue hair-perception research; do not
enable fade assessment or cutting hints.** Results below are measured model
outputs, not a promise of haircut quality.

## What ran

Following the [fixed protocol](m1-figaro-protocol.md), both checksum-pinned
MediaPipe models processed all 210 images in the authors' official Figaro1k
Testing split: **420 model-image evaluations**. No training or tuning was done.
The 30-image short-hair group and four rear-view examples were fixed before
inference. Full per-image numerical results are in [the results JSON](m1-figaro-results.json).

| Group | Images | HairSegmenter mean IoU | Multiclass mean IoU | HairSegmenter median | Multiclass median |
| --- | --- | --- | --- | --- | --- |
| Official test split | 210 | 0.8330 | 0.8642 | 0.9108 | 0.9347 |
| Short-hair category | 30 | 0.8964 | 0.8952 | 0.9208 | 0.9392 |
| Preselected rear views | 4 | 0.8423 | 0.8587 | 0.8613 | 0.8506 |

IoU measures overlap between predicted hair pixels and the published hair mask,
from 0 to 1. These are image-level averages, not percentages of correct haircut
advice or per-person validation. Model training overlap with the archive is
unknown. There is no established independent-subject split or verified age.
Treat the now-inspected test set as development evidence in future work.

## Rear-view failure inspection

| Frame | Hair IoU | Multiclass IoU | Inspection of original, reference and both masks |
| --- | --- | --- | --- |
| 00935 | 0.982 | 0.978 | Both track the outer hair silhouette closely; no evidence about a fade target |
| 00960 | 0.665 | 0.783 | Hair model truncates the lower region; multiclass has an irregular extended lower region |
| 00974 | 0.837 | 0.918 | Hair model leaves gaps near the nape; multiclass follows more of the reference region |
| 00975 | 0.886 | 0.756 | Multiclass creates a pronounced lower indentation; hair model follows more of the reference |

Inspection was performed by the assistant, not an independent barber. These
images do not have expert-confirmed low-fade labels. Published binary masks
define hair presence, not transition zones or areas that should be cut.
The lowest five image scores for each model are retained in the JSON, including
near-zero overlap failures; the full-split average must not conceal them.

The multiclass model has a higher mean over the full set, but the short-hair
means are similar and individual rear results reverse the ranking. Four rear
images cannot establish a general winner. No advice or per-style pass is
inferred from these results. Existing occlusion failures are also documented
in the [public-photo comparison](m1-public-results.md).

## Reproduce

Install the [experiment dependencies and models](m1-vision-feasibility.md),
including the second model from the public-photo comparison instructions.
Obtain `Figaro1k.zip` from the authors' [OSF release](https://osf.io/jy3cd/)
and put it in `data/private/m1/figaro/`. Archive SHA-256:
`be855b022948c21ea001892a91a7ec069a952875617c7d3102a2eb9484bb2227`.

```sh
.venv/bin/python packages/computer-vision/experiments/figaro_benchmark.py --run figaro-new-run
.venv/bin/python -m unittest discover -s packages/computer-vision/experiments -p 'test_*.py'
```

The script verifies the archive and model checksums, reads image/mask pairs
directly from the ZIP without extracting arbitrary paths, and stores masks and
results under ignored `artifacts/private/m1/`. Existing run folders cannot be
overwritten. The public JSON contains numerical results and hashes only; photos,
labels and predicted masks remain local. Models are reused across images in a
run; no images are sent to an external model or API.

The source [dataset notice](https://www.michelesvanera.org/figaro-1k/) describes
nonprofit scientific use of web-collected photos and requires negotiating other
uses with the owners. This local research benchmark does not grant commercial
training or redistribution rights. Cite Muhammad, Svanera, Leonardi and Benini,
*Hair detection, segmentation, and hairstyle classification in the wild*,
Image and Vision Computing 71 (2018), 25–37.

## M1 decision record

- **Established:** local model execution, licensed model artifacts, traceable
  online data sources, real mask comparison, inspected rear-view failures and
  a reproducible numerical baseline.
- **Not established:** independently reviewed low-fade/back-view labels,
  fade-zone localization, blend judgment, error/abstention rates for hints,
  or reliability across unseen people and controlled lighting.
- **Decision:** narrow the current capability to offline hair-mask research.
  Keep guidance disabled. A dense/short-hair boundary needs a separate definition
  and labeled evaluation; a segmentation mask does not supply that definition.
- **Scope change:** the owner explicitly accepted provisional AI annotation and
  separate AI review for M1. The [acceptance record](m1-ai-acceptance.md) closes
  that exploratory scope. Original expert and person-disjoint haircut gates
  were not passed; they are not claimed as evidence of completion.

No action or photo upload is requested from the user. Online-source research is
the current acquisition route; absence of expert labels remains a reported gap.
