# AI HairCut

**A camera-first smart mirror for inspecting your hair—with computer vision that
knows when to stop drawing.**

[![CI](https://github.com/Skimchhorn/ai-haircut/actions/workflows/ci.yml/badge.svg)](https://github.com/Skimchhorn/ai-haircut/actions/workflows/ci.yml)
![Node 24](https://img.shields.io/badge/Node-24-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Stage](https://img.shields.io/badge/Stage-foundation-orange)
![Ownership](https://img.shields.io/badge/Ownership-solo-blue)

AI HairCut aims to turn a phone and a second display into a useful self-haircut
viewing assistant. Open the mirror, orient the image, inspect the back and sides,
and use supported visual references. Hairstyle previews are an optional addition.

This is a **solo portfolio project** for AI, ML, computer vision,
automotive/autonomy, and software engineering internships at Canadian employers.
The priority is a working product plus reproducible evidence: latency, geometric
alignment, model failure analysis, and human usability.

> **Current state:** repository foundation, research, typed contracts, a synthetic
> guidance demo, and automated tests. The live mirror, camera pairing, CV models,
> and hairstyle generation are **not implemented yet**. No model accuracy or live
> performance is claimed.

[Roadmap](docs/roadmap.md) · [Architecture](docs/architecture.md) ·
[Market research](docs/research/market.md) ·
[CV research](docs/research/computer-vision.md) ·
[Internship strategy](docs/research/career-strategy.md) ·
[GitHub milestones](https://github.com/Skimchhorn/ai-haircut/milestones)

## The useful product comes first

The difficult moment is seeing and interpreting the back of your own head.
The core flow should work before a user uploads a photo or waits for AI.

1. **Open mirror:** use a webcam or pair a phone with a short-lived QR session.
2. **Set up the view:** position the camera, check lighting, and calibrate mirroring.
3. **Inspect:** watch the live image, zoom, and compare a separately labeled snapshot.
4. **Use supported references:** show a coarse overlay only when the view and
   observation are usable. Keep plain video when tracking is unavailable.
5. **Explore a style, optionally:** choose a reference or consent to a generated
   preview. An image never becomes an automatic cutting plan.

These are planned product behaviors. **Rear-head video is in scope; automatic
rear-head tracking requires separate validation.** Face landmarks are not a
solution when the face is invisible. No precise blade directions, guard settings,
hair-length measurements, or haircut-completion claims are in the MVP.

See [the product specification](docs/product.md) for recovery, accessibility,
privacy, and usability requirements.

## Why investigate this?

| Sourced signal | What it means—and its limit |
| --- | --- |
| **C$1,860** average Canadian household personal-care spending in **2023** | Broad spending category, not haircut expenditure or app demand. [Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) |
| **40.3%** increase in personal-care **services** spending, **2021–2023** | Nominal provincial household estimate; pandemic recovery/inflation mean this is not self-haircut market growth. [Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) |
| **35,713** hair-care and esthetic-services businesses in ISED's **2024** reporting population | NAICS 81211 businesses with annual revenue **C$30,000–C$5 million**; includes esthetics and is not all salons. [ISED](https://ised-isde.canada.ca/app/ixb/cis/performance/rev/81211) |

Sources checked **October 19, 2026**. These describe adjacent economic activity,
not a validated market size for this app.

Virtual try-ons, physical self-cut mirrors, and phone-webcam tools already exist.
The opportunity hypothesis is a better **setup → inspection → failure recovery**
workflow, measured against plain video. Willingness to pay and repeated use are
unknown. [Competitor comparison and validation plan](docs/research/market.md).

## Solo milestones

Work sequentially. A flexible **10–12 active-week** plan is a starting estimate;
weekly availability and recruitment determine the real schedule.

| Milestone | Deliverable | Evidence required | State |
| --- | --- | --- | --- |
| **M0 — Foundation** | Repo, research, contracts, conservative policy, projection, CI | Clean install, typecheck, tests, synthetic demo | Implemented |
| **M1 — Useful mirror** | Webcam → phone pairing → clear live video and recovery | Repeat pairings on two declared device/browser pairs; usable start/stop | Planned |
| **M2 — CV baseline** | One supported-view model with instrumented overlays | Frame identity, transform tests, failure replay, p50/p95 timing | Planned |
| **M3 — Evaluation data** | Consent, participant-disjoint splits, annotations | Versioned manifest, baseline report, failure gallery | Planned |
| **M4 — CV/ML study** | Temporal validity versus a suitable simple baseline | Error/coverage curves, ablations, held-out results | Planned |
| **M5 — Usability and performance** | Observed inspection tasks and targeted improvements | User outcomes and measured before/after trade-offs | Planned |
| **M6 — Portfolio release** | Reproducible report, two-minute demo, technical walkthrough | Another engineer can run and assess the work | Planned |
| **M7 — Optional previews** | Curated/generated style exploration | Does not delay the mirror; upload consent; unsupported styles handled | Deferred |

Every milestone has dependencies, acceptance criteria, and a fallback in
[the detailed roadmap](docs/roadmap.md). All are owned by one developer.

## Engineering thesis

**Can frame age and temporal consistency reduce incorrect overlays at the same
acceptance coverage as a simpler validity or model-score baseline?**

This creates a focused study with baselines, annotation, participant-disjoint
evaluation, uncertainty handling, and performance trade-offs. Use native detector
scores only when the model exposes them. Do not invent confidence.

These skills map to perception and real-time software work at employers such as
Waabi, Wayve, GM Canada, RBC Borealis, Shopify, and NVIDIA. They are **employer
alignment examples**, not a claim that each currently has an available Canadian
internship. Degree requirements differ. [Verified sources and application
strategy](docs/research/career-strategy.md).

The automotive connection is transferable systems and perception engineering.
This consumer-camera project does not establish automotive-domain validation.

## Evidence dashboard

| Measure | Current evidence |
| --- | --- |
| Code verification | Strict TypeScript and synthetic policy/geometry regression tests |
| Validated live haircut templates | **0** |
| Evaluated participants / production users | **0 / 0** |
| Live pairing, video latency, inference latency | **Not measured** |
| CV accuracy and accepted coverage | **Not measured** |
| Proposed freshness limit | **250 ms since receiver sampling**; unvalidated coarse-reference hypothesis |
| Proposed cadence experiment | ~30 FPS video; compare 5/10/15 Hz inference—not achieved results |

The demo produces synthetic decisions, not benchmark results. Targets and
measurement definitions live in [the evaluation protocol](docs/evaluation.md).
Future reports must include hardware, model/version, sample size, and failures.

## Run the foundation

Use **Node 24** (Node 22 is also checked by CI).

```sh
git clone https://github.com/Skimchhorn/ai-haircut.git
cd ai-haircut
npm ci
npm run check
npm run demo
```

The repository is currently private; cloning requires access. If you use nvm,
run `nvm use` after entering the folder.

`npm run demo` prints a labeled synthetic reference and rejection cases for
stale frames, unsupported back views, and unvalidated live templates.
It opens no camera and requires no API key. There is no web app or `dev` command yet.

## Architecture

```mermaid
flowchart LR
  Phone["Phone camera"] -->|"WebRTC"| Video["Receiver live video"]
  Phone <-->|"signaling"| Server["Minimal session server"]
  Server <-->|"signaling"| Video
  Video --> Sample["Latest-frame sampler"]
  Sample --> CV["Local CV adapter"]
  CV --> Gate["Validity + freshness policy"]
  Gate --> Display["Video + reference / plain mirror"]
  Video --> Display
  Style["Optional style preview"] -->|"known reference metadata"| Gate
```

The live architecture is planned. The policy and geometry helpers are implemented.
Video and prediction paths stay separate. WebRTC can relay media; local inference
does not imply that every network packet remains on the local network.

```text
apps/
  web/                    planned mirror and phone-camera UI
  server/                 planned pairing/signaling
packages/
  shared/src/             implemented TypeScript contracts
  guidance/src/           implemented reference policy and transforms
  computer-vision/        planned model adapters
  generative-ai/          optional planned preview adapter
tests/                    synthetic failure and geometry regressions
scripts/                  runnable contract demo
docs/                     product, roadmap, evaluation, research
```

One npm project is sufficient for this foundation. No microservices, database,
GPU hosting, or native app is required. [Full decisions and contracts](docs/architecture.md).

## Working agreements

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).
Keep raw camera footage, participant identities, and secrets out of Git.
Credit pretrained models and reused code; only put measured work on a resume.
A useful, well-evaluated small system is the intended portfolio result.
