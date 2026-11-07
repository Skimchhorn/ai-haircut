# Solo roadmap

**One human owner.** Build in small, reviewable stages. Each milestone has a
clear result and a stop/adjust decision. Dates are estimates, not commitments.

The product target is four guided fade styles: low taper, low fade, mid fade,
and high fade. They are candidates to validate, not current model capabilities.
The engineering order starts with a computer vision feasibility check so we do
not build previews for styles the camera cannot support.

## Milestones and acceptance gates

| ID | Scope | Dependency | Acceptance evidence | Fallback / stopping rule |
| --- | --- | --- | --- | --- |
| **M0 — Foundation** | Product/research baseline, shared contracts, synthetic policy/geometry, CI | None | Clean install, typecheck, tests, synthetic demo pass | No live capability claimed; **complete** |
| **M1 — Vision feasibility** | Test hair/head perception on one candidate fade and one back view | M0 | Record model/data licenses; inspect masks and failure cases under declared conditions; decide whether the view is viable | Narrow the view/task or change model; do not claim fade assessment from a hair mask |
| **M2 — Live camera mirror** | Phone-to-laptop/tablet video, pairing, view selection, orientation, stop/recovery | M1 | Repeated pairings on declared device/browser pairs; reliable start/stop; tested back/left/right view selection | Keep a local webcam path and list unsupported combinations |
| **M3 — Four personalized previews** | Opt-in photo input; generate and select one preview for each supported fade | M1 | Four named preview outputs; selection maps to a stable style ID; upload destination and retention are clear | Keep preview generation out until provider quality/privacy terms are acceptable |
| **M4 — First guidance slice** | One style, one view, hair-region and fade-zone comparison | M1, M2, M3 | Expert-labeled examples; report zone error and uncertainty; show a descriptive highlight only when it passes the agreed check | Keep plain live video; show no cut instruction when evidence is weak |
| **M5 — Four-style guidance** | Extend the first slice to low taper, low, mid, and high fade across supported back/side views | M4 | Per-style/per-view validation; held-out people; written failure gallery; directional hints reviewed before activation | Retain only the style/view combinations that pass; unsupported combinations remain unavailable |
| **M6 — Human evaluation** | Test setup and guidance usability; measure errors, recovery, and performance | M5 | Predeclared protocol, consented participants, independent review, before/after evidence, and all failures reported | Reduce claims or guidance detail; do not treat user confidence as correctness |
| **M7 — Reproducible release** | Clean setup, final report, short demo, architecture walkthrough | M0–M6 | Another person can reproduce checks and review the four-style evidence and limits | Publish a scoped result, including negative findings; no unsupported accuracy claims |

M0 and **M1 are complete within the revised exploratory scope**. The owner
explicitly accepted AI-authored labels and separate AI review in place of human
barber review for M1. See the [AI acceptance record](experiments/m1-ai-acceptance.md).
This is a scope change, not a claim that the original expert-validation gates
passed. The measured benchmark covers hair segmentation; the three AI-reviewed
photos provide provisional appearance observations, not fade accuracy.
M2–M7 remain planned. Guidance stays disabled; later guidance evaluation remains
separate from this feasibility milestone.

## Computer-vision sub-milestones

The CV work is deliberately gated. Use an existing model first; train or
fine-tune only if its measured results leave a specific gap. Do not treat passing
hair segmentation as proof that the system can judge a fade.

| Step | Work | Evidence to move on | If it fails |
| --- | --- | --- | --- |
| **M1a — Define the test** | Choose a candidate low fade/back view and document the exploratory question | Fixed public benchmark protocol and provisional AI annotation rubric; complete | Exact style membership remains unverified |
| **M1b — Test hair finding** | Run license-checked models on permitted public research images | Two models, 210-image benchmark, rear-view failure inspection; complete | No commercial reuse or participant consent implied |
| **M1c — Describe candidate transitions** | AI-label visible transitions and obtain a separate AI review | Three original-image reviews with uncertainty and provenance; complete | Do not convert candidate observations into confirmed cutting defects |
| **M1d — Measure a baseline** | Score segmentation against published masks; compare AI observations separately | Numerical mask results and qualitative review agreement; complete | No person-disjoint fade accuracy or independent ground truth claimed |
| **M1e — Decide feasibility** | Record go, narrow, or stop | Narrow: proceed to mirror/prototype work, keep guidance disabled; complete | Validate actual fade assessment in the later guidance stages |
| **M4a — Show one cautious hint** | For a style/view that passed M1, show “check this area” only when the result is confident | Held-out results meet thresholds set before final testing; uncertain cases hide the hint | Keep the plain mirror |
| **M4b — Test directions separately** | Assess any trimmer direction using independently reviewed examples; do not infer correctness from a hair mask | Direction correctness and false-advice rate pass a separate predeclared gate | Do not show cutting directions |
| **M5 — Repeat and unlock** | Run the same profile, labeling, evaluation, and hint gates for each remaining style and supported view | A pass record for each style/view combination | Leave failed combinations unavailable; the four-style goal does not mean all four are guaranteed feasible |

Use the four [style profiles](styles/) as starting context, not as final barber
standards. Keep evaluation people separate from people used to tune a model or threshold.
Set the pass criteria before inspecting the final results. If fine-tuning is
needed, collect a separate development set and preserve a final untouched test
set. A style is available only for the views and conditions that pass.

## Product flow versus build order

The intended user flow is: **photo → choose one of four previews → set up the
phone camera → inspect the back/sides → receive supported guidance**.

The build order starts with M1, a small vision experiment, because the preview
generator cannot prove that computer vision can assess a fade. M2 makes the live
camera usable; M3 adds personalized previews after the four-style target is
grounded; M4 then proves one narrow guided slice before M5 expands to all four.

## Guidance evidence ladder

1. Hair/head mask works on the declared view.
2. A style profile defines expected back/side fade regions with expert review.
3. The system identifies a possible uneven region on held-out examples.
4. A descriptive highlight is evaluated before any trimmer direction appears.
5. Each of the four styles and each supported view passes its own checks.

Do not skip a rung because a generated image looks convincing. The preview is
not ground truth, and a model passing a segmentation check does not prove a
cutting suggestion is correct.

## Project workflow

- Keep one active milestone and one useful end-to-end state.
- End each slice with a short decision log: question, choice, evidence, limits.
- Keep raw camera footage, participant identity, and secrets out of Git.
- Record model/data licenses, device/browser, camera view, sample sizes, and
  failures for every evaluation.
- Do not use percentages complete without a clear denominator.
- See [evaluation](evaluation.md) for metrics and the [CV research](research/computer-vision.md)
  for current technical risks.
