# Evaluation protocol and results status

**Results status: no live application, trained model, participant dataset, or
measured live-performance result yet.** Synthetic checks verify code behavior,
not model accuracy, human usefulness, or physical cutting safety.

An [offline public-data hair-mask benchmark](experiments/m1-figaro-results.md)
now reports measured segmentation overlap. It has unknown subject independence
and no fade-quality labels, so it does not satisfy the participant study or
style-specific guidance gates below.

This document owns the shared metric definitions. Research documents provide
extended experiment proposals; reconcile them here before data collection.

## Evidence ladder

1. **Synthetic regression:** deterministic geometry, clocks, stream identity,
   missing observation, unsupported view, score availability, and fallback.
2. **Engineering trial:** real device/browser runs measuring transport, inference,
   alignment, dropped work, reconnection, and thermal behavior.
3. **Exploratory data pilot:** start with 12 consenting adults; suggested
   participant split 6 development / 3 validation / 3 test.
4. **Expanded study if feasible:** 24 participants, split 12 / 6 / 6, as proposed
   in the career doc. Expansion is optional and must preserve untouched test data.
   Do not tune on pilot test subjects and then call them unseen in the expansion.
5. **Usability study:** separate tasks and outcomes; start with three informal
   setup observations, at least five exploratory users, and aim for eight in the
   counterbalanced comparison. The 12 market interviews are a separate activity.

These samples are planning targets, not recruited people or statistical power
calculations. A small convenience pilot supports narrow, exploratory conclusions.

## Metric definitions

For haircut guidance, report results separately for each supported style and
camera view. A generated preview is not a reference label: expert-reviewed fade
zones or annotations must define what the model is assessed against. Distinguish
“hair detected,” “fade region located,” “blend judged correctly,” and “cutting
direction correct”; success at one does not establish the next.
The draft [style profiles](styles/) identify the names and hypotheses to review;
they are not final labels until an experienced barber confirms the distinctions,
especially between low taper and low fade.

| Metric | Definition |
| --- | --- |
| Eligible frame | Frame within a preregistered view/task operating envelope; annotated independently of the policy's output |
| Overall acceptance coverage | Frames with any displayed overlay / all evaluated frames; use for matched-coverage policy comparisons |
| Accepted coverage | Displayed overlays on eligible frames / all eligible frames, regardless of whether those displayed overlays are correct |
| Selective error | Incorrect displayed overlays / all displayed overlays under the declared correctness rule; show counts and unsupported frames separately |
| Successful assistance | Correct displayed overlays on eligible frames / all eligible frames; report separately from accepted coverage |
| Unsupported acceptance | Unsupported frames with any overlay / all unsupported frames |
| Localization | IoU against the correct annotated target type: face box or head box, never a mixture |
| Inference latency | Receiver-local time from inference start to completion, with preprocessing/copy inclusion stated |
| Sample age at render | Receiver render time minus receiver sample time; excludes camera/transport/decode |
| End-to-end video delay | Physical event at the camera to corresponding visible event at the display; optical or justified synchronized measurement |
| Alignment error | Displacement of reference relative to the current visible target, with motion/lag cases separately analyzed |
| Fade-zone localization | Agreement between the indicated fade region and expert-reviewed region labels, per style and view |
| Guidance correctness | Correctness of a displayed check or direction against independent expert review; report false advice and abstention separately |
| Reacquisition | Time/frames from return to an eligible observable state to a correct accepted result |
| Time to usable view | Time from opening the entry flow to a correctly oriented usable image, according to a task rubric |

Coverage must not include correctness in its numerator. Otherwise
selective-error comparisons at matched coverage become misleading.
Define zero-denominator results as **not applicable**, never perfect performance.
Report subject counts and cluster/bootstrap by subject when justified; adjacent
frames are not independent participants.

## Initial hypotheses, not achievements

| Candidate gate | Proposed target | Scope |
| --- | --- | --- |
| Pairing usability | 7/8 users unaided in ≤2 minutes | Small pilot, declared devices/network |
| Reference sample age | Suppress over 250 ms | Coarse receiver-side reference only; not validated cutting latency |
| Video / inference cadence | Explore ~30 FPS video and 5/10/15 Hz inference | Measure actual achieved rates, thermal drift, dropped work |
| Overlay benefit | ≥20% median task-time improvement over plain video, with no increase in orientation errors | Positioning/inspection, tools put down |
| Style-specific guidance | Predeclared per-style and per-view correctness and abstention gates on participant-disjoint data | No aggregate score may hide a failing style/view; generated images do not count as labels |
| Optimization adoption | ≥20% p95 stage improvement with ≤1 percentage-point preregistered quality loss | Same hardware/data; include transfer/preprocessing |

Do not make success depend on hitting a flattering threshold. If a gate fails,
explain why and choose a simpler product or model. Predeclare experiment
thresholds before examining test results.

## Run protocol

For each candidate, store commit, model/version/hash/license, config, seed if
applicable, subject split version, device, OS, browser, resolution, cadence,
network path, and warm-up duration. Start with two available device/browser pairs
and three repeated five-minute runs per configuration. Preserve every run.

Record p50/p95 plus cold start, total samples, invalid/stale drops, frame gaps,
memory/thermal symptoms, and recovery events. Smooth video does not establish
low latency or correct overlays. Correlate render and prediction frame IDs.

Inject loss, old epochs, timestamp reversals, frame stalls, backgrounding,
orientation changes, blur, occlusion, and no-person inputs. Inspect actual camera
track shutdown and pairing expiration. No real cutting is necessary for these
evaluations.

Use participant-disjoint splits for all crops, frames, sessions, and augmentations.
Freeze the test set; tune only on development/validation. Evaluate model/task
limits by camera view, hair/background contrast, lighting, and occlusion.
Document sample imbalance instead of claiming universal fairness.

## Data and publication

Store raw data under ignored `data/private/` or an appropriate external store.
Keep consent records separate from pseudonymous manifests. Explain withdrawal
and retention before collection; publishing photos requires separate permission.
Check each model, training dataset, weight, and code license independently.

Store aggregate reports under `docs/results/` when experiments exist.
Each report must have: question, protocol, exact setup, sample size, results,
uncertainty, failure examples, reproduction command, and decision.
Do not publish identifying metadata accidentally in filenames or screenshots.

## Current reproducible artifact

```sh
npm ci
npm run check
npm run demo
```

The demo exercises synthetic observations and rejection states. It does not open
a camera, download a model, transmit an image, or measure live latency.
