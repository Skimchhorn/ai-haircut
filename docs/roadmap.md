# Solo roadmap

**One human owner.** The earlier four-developer hackathon plan is retired.
Build sequential vertical slices; optional agents assist bounded tasks, not
parallel product tracks. Milestone gates matter more than calendar dates.

A **10–12 active-week** planning frame is reasonable to investigate, but weekly
availability and participant recruitment are unknown. Stretch the schedule if
needed. No fixed deadlines are implied. Keep optional generation behind the
camera experience and core CV evidence.

## Milestones and acceptance gates

| ID | Scope | Dependency | Acceptance evidence | Fallback / stopping rule |
| --- | --- | --- | --- | --- |
| **M0 — Repository and contracts** | Product scope, research, types, synthetic policy/geometry, CI, backlog | None | Fresh checkout passes `npm ci`, `npm run check`, `npm run demo`; implementation claims match files | Documentation and mock foundation are labeled; no live capability claimed |
| **M1 — A useful mirror** | Local webcam first; phone pairing; live video; orientation; snapshot pane; stop/disconnect states | M0 | Ten repeat pairings on each of two declared device/browser pairs; trial outcomes and time-to-video logged; reject expired/unapproved joins; camera stops on exit | Keep local webcam demo if mobile transport is delayed; report unsupported pairs |
| **M2 — Perception baseline** | One licensed supported-view model, worker/sampler, overlay transforms, live freshness monitoring | M1 | Versioned replay; trace frame → observation → render; no overlay on lost/stale/wrong-epoch inputs; three five-minute runs with latency percentiles; annotate face vs head output correctly | Plain mirror; manual reference in separate frozen pane for unsupported rear view |
| **M3 — Evaluation dataset** | Consent, annotation rubric, participant-disjoint splits, baseline per-view error report | M2 | Pilot manifest and deterministic split checks; labeled failure gallery; report actual sample size; keep final test untouched | Smaller exploratory pilot with narrower claims; no training if data is insufficient |
| **M4 — One CV/ML contribution** | Compare score-only vs temporal validity gating; optional learned gate if supported | M3 | Predeclared correctness/coverage; threshold curves, per-subject results, ablation, failure cases; freeze candidate before final test | Publish a negative result; do not replace evidence with an unrelated flashy feature |
| **M5 — Usability and performance** | Observed setup/inspection tasks; fix highest-impact friction; one profiling-led optimization if justified | M2, M4 for improved perception claims | At least five exploratory users, aiming for eight-person comparison; clear failure-state recognition; before/after task evidence and measured performance trade-off | Remove confusing overlay; useful plain mirror remains valid outcome |
| **M6 — Portfolio release** | Clean setup, evaluation report, short demo, architecture walkthrough, resume evidence | M1–M5 | A clean machine can reproduce synthetic checks and documented benchmark; demo shows a failure/recovery case; final test results linked to commit/model/config | Ship scoped limitations and reproducible negatives; no fabricated benchmark |
| **M7 — Optional hairstyle preview** | Curated references, optional provider generation, supported-template association, deletion path | M1; defer if M3–M6 need the time | Mirror remains usable without generation; consent before upload; unsupported style never enables guidance; errors/retention documented | Curated references or remove the feature |

M0 is the current deliverable. M1–M7 are planned. Completion of M0 is not
completion of the application. GitHub milestones mirror these gates.

## Suggested sequence

| Active weeks, adjustable | Focus | Concrete artifact |
| --- | --- | --- |
| 1–2 | M1: get useful video working before adding a model | Short phone-to-display demo and pairing trace |
| 3–4 | M2: instrument a supported-view baseline | Replay fixture, transforms, supported-view statement, timing report |
| 5–6 | M3: collect/label a small pilot and freeze protocol | Manifest, split checks, first error analysis |
| 7–8 | M4: answer one empirical question | Baselines, ablations, selective-error/coverage curves |
| 9–10 | M5: user evidence and targeted optimization | Usability findings, change log, measured trade-offs |
| 11–12 | M6: reproducibility and internship applications | Two-minute demo, technical walkthrough, final report |

M7 has no committed week. For an earlier application deadline, finish M1/M2 and
publish honest preliminary evidence; continue the study afterwards.

## First implementation slice: M1

1. Create a React/TypeScript web app with a local webcam path, large live image,
   mirror toggle, explicit camera start/stop, and an always-visible state label.
2. Add a separate snapshot/reference pane; never replace live video silently.
3. Define pairing/signaling runtime schemas and session expiry before transport.
4. Add phone sender and receiver roles, QR pairing, device confirmation, and WebRTC.
5. Handle denied camera access, missing camera, orientation change, tab
   backgrounding, network loss, session expiry, and reconnect.
6. Record pairing outcomes and latency on real hardware. Explain the network
   path; a same-Wi-Fi success is not proof of arbitrary network support.
7. Ask three people to attempt setup without coaching, fix the largest failure,
   then record the next round. Keep these observations distinct from the later
   formal comparison.

Deliver the ordinary mirror before working on head tracking.

## Research focus: M4

**Question:** Does temporal validity information reduce incorrect displayed
references at the same acceptance coverage as score-only gating?

Start with an existing detector score where available, then compare a simple
rule using age/motion/box stability. If the chosen face model lacks a native score,
use a clearly defined validity baseline; do not invent confidence to force the
comparison. A later head detector may support score-based experiments.

Only fit a small learned gate if enough annotated, participant-disjoint data
exists. Keep label-derived correctness out of inference features. Report delayed
results and dropped frames; smooth-looking overlays can still be wrong.
See [evaluation](evaluation.md) and [career strategy](research/career-strategy.md).

## Keep work in progress small

- One active milestone, one integration branch, one useful demo state.
- End each slice with a short decision log: problem, choice, evidence, limitation.
- When blocked, reduce scope to the useful fallback before opening another model
  or infrastructure project.
- Maintain an issue per concrete outcome. Do not use percentage-complete figures
  unless their denominator is defined.
- Tests should protect contracts and meaningful failure cases. Do not inflate
  test counts or add boilerplate to create the appearance of progress.

## Portfolio release checklist

- Explain what you built personally and what came from pretrained models/libraries.
- Link every resume metric to a reproducible run; keep hypotheses out of results.
- Include one difficult failure and how it changed the design.
- Record versions, data/model license checks, participant counts, and limits.
- Provide a synthetic demo requiring no private photos or paid API account.
- Keep raw footage private; publish only consented examples.
- Review visibility before any public release; this repository is currently private.
- Use employer-specific evidence from the career doc; do not claim a haircut
  system is validated for driving or guarantees an internship.
