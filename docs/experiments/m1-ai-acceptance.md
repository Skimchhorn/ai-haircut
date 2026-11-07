# M1 AI acceptance review: limited offline feasibility

Date: 2026-11-07.

**Decision: the revised, limited M1 feasibility scope can be marked complete. Go narrow: continue offline hair-perception research and provisional appearance annotation; keep real-time haircut guidance disabled.**

## User-approved scope change

On 2026-11-07, the user explicitly accepted AI validation in place of human barber review for M1 and overrode the previous roadmap requirement. The revised acceptance scope is a reproducible offline segmentation benchmark, provisional AI fade-appearance annotations with a fresh AI cross-review, and documented limits plus a go-narrow decision.

This is an authorized change of milestone scope, not evidence that the original barber-reviewed gates passed. Earlier statements that M1 remains incomplete under those gates describe the former scope. Human expertise and independent haircut ground truth remain unestablished; they are not requirements for completing this revised feasibility milestone.

## Evidence accepted

| Revised requirement | Evidence and assessment |
| --- | --- |
| Reproducible offline segmentation benchmark | **Pass for feasibility.** The [fixed protocol](m1-figaro-protocol.md), [results report](m1-figaro-results.md), and [numerical record](m1-figaro-results.json) document two pinned models over all 210 official test images: 420 model-image evaluations, with archive/model hashes, reproduction commands, subgroup results, and failures. Recorded full-split mean hair IoU is 0.8330 for HairSegmenter and 0.8642 for multiclass. This establishes a recorded hair-mask baseline, without a haircut-accuracy threshold or generalization claim. |
| Provisional AI appearance annotations | **Pass.** The [first AI review](m1-assistant-review.md) describes three original rear photographs, candidate observations, uncertainty, and the reviewer's prior exposure to model outputs. It explicitly avoids corrective cutting instructions and expert claims. |
| Fresh AI cross-review | **Pass.** The [second AI review](m1-second-ai-review.md) inspected all three originals before reading the first labels or benchmark outputs. It flagged transitions in Frame00960 and Frame00974 and found no obvious harsh line in Frame00975. This acceptance reviewer performed that fresh visual review, then read the other records for the present acceptance assessment. It is a separate review pass, not independent ground truth. |
| Documented limits and go-narrow decision | **Pass.** The benchmark and both reviews separate hair-region overlap from haircut assessment, record ambiguity, and retain private originals. The vision decision is to continue offline research; M2 mirror development may proceed separately. No real-time guidance capability is accepted or unlocked. |

The coarse AI labels agree on these three examples. That agreement establishes only consistency between these review passes; it is not an accuracy estimate, an independent validation sample, or evidence of barber-level correctness. Shared model biases and photographic ambiguity can produce matching errors.

## What completion does not prove

- Correct fade classification, transition-zone localization, defect detection, or intended style conformity. The appearance annotations are coarse observations, not measured regions or confirmed defects.
- Safe or effective cutting advice, guard selection, trimmer motion, calibrated live-camera behavior, temporal stability, or useful abstention/error rates.
- Generalization to unseen people, ages, lighting, occlusion, or real-world haircut sessions. Subject independence and model-training overlap remain unknown; three annotated images and four rear diagnostic examples are development evidence.
- Human/barber agreement, independent ground truth, or commercial data rights. AI acceptance changes the milestone gate, not the provenance or rights of the source material.

## Review checks and next boundary

This acceptance review read the benchmark protocol, results report, recorded numerical metadata, and both AI review documents. Its earlier visual pass actually opened Frame00960-org.jpg, Frame00974-org.jpg, and Frame00975-org.jpg. It did not independently rerun the benchmark or application tests; reproducibility acceptance here is based on the recorded run and documented procedure, not a newly reproduced execution.

Continue with an explicit offline annotation rubric and additional development examples if further research is desired. Any later claim about automated fade assessment or real-time guidance requires its own defined evaluation and acceptance decision; M1 completion supplies neither automatically.

The main agent subsequently reran TypeScript checking, all 18 project tests,
and all 8 Python experiment tests successfully. The first documentation update did not repeat inference; the subsequent fresh
run and executable acceptance checks are recorded below.

## Fresh executable acceptance check

A subsequent fresh run, `m1-acceptance-rerun-001`, completed both models on all
210 official test images (420 evaluations). The executable acceptance check
passed. It verifies pinned archive/source/model identities, complete unique
image coverage, binary mask values and source dimensions, recomputed per-image
IoU, subgroup membership and aggregates, and disabled guidance. Every score
matched the published baseline within absolute tolerance `1e-6`. This tolerance
checks repeatability, not an acceptable haircut-quality error rate.

A negative control changed only the fresh report's guidance flag to true; the
checker failed as expected. The original report was restored byte for byte.
All 8 Python unit tests, all 18 project tests, and TypeScript checking passed.

From the repository root, using the Python environment described in the
[setup guide](m1-vision-feasibility.md):

```sh
.venv/bin/python packages/computer-vision/experiments/figaro_benchmark.py --run m1-verification-NEW
.venv/bin/python packages/computer-vision/experiments/accept_m1.py --run m1-verification-NEW
.venv/bin/python -m unittest discover -s packages/computer-vision/experiments -p 'test_*.py'
npm run check
```

Choose a new run name each time; existing results are not overwritten. The
acceptance check needs the private dataset archive and both pinned model files
used by the benchmark. It is an explicit local integration check, not part of
ordinary unit-test discovery or CI. Originals and generated masks stay private.

**Acceptance boundary:** executable tests establish the offline pipeline and
numerical record work reproducibly. The AI appearance review remains a
qualitative acceptance item; no automated test here proves its haircut judgments
correct. Live cameras, fade-zone prediction and cutting instructions are outside
M1 and were not tested.
