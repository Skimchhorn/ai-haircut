# Fixed public benchmark protocol: Figaro1k

Recorded before running either model on this archive, November 7, 2026.

Use the authors' [Figaro1k release](https://www.michelesvanera.org/figaro-1k/)
from their linked [OSF archive](https://osf.io/jy3cd/). This is a local nonprofit
scientific experiment within the purpose described by the authors. Images are
web-collected and are not owned by the University of Brescia; their notice
requires negotiating other uses with image owners. No unrestricted commercial
license, participant consent or redistribution right is claimed. Keep originals,
masks and derived overlays private; publish numerical findings and citations.

Evaluate the **entire official Testing split, 210 images**, without training or
threshold tuning. Report image-level mean/median hair IoU and results for the
30 short-hair test images (IDs 901–1050 in the full archive). White in the PBM
reference is hair; this was checked against the original before model inference.
Preserve original dimensions. Treat an empty union as undefined, not perfect.

Preselected rear-view diagnostic subset, based only on inspection of original
short-hair test photos: **Frame00935, Frame00960, Frame00974, Frame00975**.
These show the back of the head without a face in the main view. This selection
is the assistant's view assessment, not an expert haircut label. Other side,
oblique, frontal, reflected-face and top-down views remain in the full test
report, but not this four-image rear subset. Do not change this selection after
seeing model errors. No age or exact fade style is verified.

Compare pinned MediaPipe HairSegmenter and SelfieMulticlass 256×256, extracting
hair at class 1. Both model hashes are checked by the experiment code. Report
all results and the worst five examples for each; do not select a model using
this set and then reuse it as an untouched final evaluation. Once examined,
this is development evidence.

This estimates agreement with published **hair-region** annotations. It does
not measure fade-zone position, fade quality, advice correctness, or live
performance. Dataset subject identities and pretrained-model overlap are
unknown, so the official split is not proof of person-disjoint or unseen data.
No confidence interval treating images as independent people will be reported.
No result from this benchmark enables guidance or satisfies the unreviewed
per-person haircut gate. A separate expert-labeled target set remains necessary.
