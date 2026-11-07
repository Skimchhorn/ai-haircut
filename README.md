# AI HairCut

**A camera-first assistant for previewing and working toward four barber-named
styles with computer-vision guidance.**

[![CI](https://github.com/Skimchhorn/ai-haircut/actions/workflows/ci.yml/badge.svg)](https://github.com/Skimchhorn/ai-haircut/actions/workflows/ci.yml)
![Node 24](https://img.shields.io/badge/Node-24-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Stage](https://img.shields.io/badge/Stage-foundation-orange)
![Ownership](https://img.shields.io/badge/Ownership-solo-blue)

AI HairCut aims to help someone who cuts their own hair see the back and sides,
preview a supported style on their own photo, and receive visual guidance while
working toward it. The four target styles are low taper, low fade, mid fade, and
high fade. These are product goals, not proven computer-vision capabilities.

This is a **solo portfolio project** for AI, ML, computer vision,
automotive/autonomy, and software engineering internships at Canadian employers.
The priority is a working product plus reproducible evidence: latency, geometric
alignment, model failure analysis, and human usability.

> **Current state:** M0 repository foundation, research, typed contracts, a
> synthetic guidance demo, and automated tests. M1 now has an offline hair-mask
> experiment and a [210-image model benchmark](docs/experiments/m1-figaro-results.md);
> M1 is complete under the [owner-approved AI-review scope](docs/experiments/m1-ai-acceptance.md). The live mirror, camera pairing, personalized previews, live
> vision integration, fade analysis, and cutting guidance are
> **not implemented yet**. No fade-quality accuracy or live performance is claimed.

**M1 verification:** a fresh two-model run completed 420 evaluations across 210
images. The executable acceptance check recomputed every mask score and matched
the published baseline within `1e-6`; a deliberately invalid guidance flag was
rejected. All 8 Python unit tests, 18 project tests, and type checking passed.
See the [acceptance evidence and repeatable commands](docs/experiments/m1-ai-acceptance.md#fresh-executable-acceptance-check).
These checks verify the offline pipeline; AI-reviewed fade observations remain
provisional, and live cutting guidance is not implemented.

[Roadmap](docs/roadmap.md) · [Architecture](docs/architecture.md) ·
[Market research](docs/research/market.md) ·
[CV research](docs/research/computer-vision.md) ·
[Internship strategy](docs/research/career-strategy.md) ·
[GitHub milestones](https://github.com/Skimchhorn/ai-haircut/milestones)

## The intended user flow

1. Upload a photo with consent and generate four personalized fade previews.
2. Choose one supported style: low taper, low fade, mid fade, or high fade.
3. Put a phone behind you and view its live camera feed on a laptop or tablet.
4. Select the back or a side view. Computer vision compares visible fade areas
   with a separately defined profile for the chosen style.
5. See a highlighted area or a simple trimmer direction only when that
   style/view has been tested. Otherwise, keep the live mirror and hide guidance.

These are planned behaviors, not current features. A generated preview is not
proof of a correct cutting plan. Hair detection alone cannot tell whether a fade
blends well. The [product brief](docs/product.md) and [roadmap](docs/roadmap.md)
describe the staged validation needed before any guidance is enabled.

## Why investigate this?

| Sourced signal | What it means—and its limit |
| --- | --- |
| **C$1,860** average Canadian household personal-care spending in **2023** | Broad spending category, not haircut expenditure or app demand. [Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) |
| **40.3%** increase in personal-care **services** spending, **2021–2023** | Nominal provincial household estimate; pandemic recovery/inflation mean this is not self-haircut market growth. [Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) |
| **35,713** hair-care and esthetic-services businesses in ISED's **2024** reporting population | NAICS 81211 businesses with annual revenue **C$30,000–C$5 million**; includes esthetics and is not all salons. [ISED](https://ised-isde.canada.ca/app/ixb/cis/performance/rev/81211) |

Sources checked **October 19, 2026**. These describe adjacent economic activity,
not a validated market size for this app.

Virtual try-ons, physical self-cut mirrors, and phone-webcam tools already exist.
The opportunity hypothesis is a useful **photo preview → live view → supported
fade guidance** workflow. Willingness to pay, repeat use, and the technical
quality of guidance are unknown. [Competitor comparison and validation plan](docs/research/market.md).

## Solo milestones

Work sequentially. A flexible **10–12 active-week** plan is a starting estimate;
weekly availability and recruitment determine the real schedule.

| Milestone | Deliverable | Evidence required | State |
| --- | --- | --- | --- |
| **M0 — Foundation** | Repo, research, contracts, conservative policy, projection, CI | Clean install, typecheck, tests, synthetic demo | Implemented |
| **M1 — Vision feasibility** | Test hair perception on one fade and one back view | Licensed model/data, failure review, proceed-or-adjust decision | Complete — [AI-reviewed feasibility scope](docs/experiments/m1-ai-acceptance.md) |
| **M2 — Live camera mirror** | Phone-to-screen video, pairing, view selection, recovery | Repeat pairing trials and reliable start/stop on declared devices | Planned |
| **M3 — Four style previews** | Generate and choose one personalized preview for each supported fade | Four style IDs, clear photo consent, preview-to-style mapping | Planned |
| **M4 — First guidance slice** | One style and one view; compare hair/fade zones | Expert-checked examples, zone error, uncertainty and failure report | Planned |
| **M5 — Four-style guidance** | Extend to low taper, low, mid, and high fade across supported views | Per-style and per-view validation before enabling hints | Planned |
| **M6 — Human evaluation** | Test setup, guidance clarity, recovery, and performance | Consented study, held-out people, failures and trade-offs reported | Planned |
| **M7 — Reproducible release** | Clean setup, report, short demo, architecture walkthrough | Another person can reproduce and assess the evidence | Planned |

Every milestone has dependencies, acceptance criteria, and a fallback in
[the detailed roadmap](docs/roadmap.md). All are owned by one developer.

### Computer-vision work breakdown (WBS)

| Step | Work | Gate to continue |
| --- | --- | --- |
| **M1a** | Define one candidate fade/back view and provisional AI annotation rules | Written test and labeling guide |
| **M1b** | Try a licensed, existing hair model on real examples | Review masks and failure cases |
| **M1c** | Describe candidate transitions with two AI reviews | Reviewed examples and labels |
| **M1d–e** | Measure published hair masks; compare AI observations; decide go, narrow, or stop | Report errors and uncertainty; do not infer fade quality from hair detection alone |
| **M4a–b** | Test a cautious area hint, then any trimmer directions separately | Each passes its own pre-set accuracy and false-advice checks |
| **M5** | Repeat the checks for the remaining fades and camera views | Enable guidance only for passing style/view combinations |

M1 is complete within its revised exploratory scope; M4–M5 are planned. The target is four barber-named styles; it is not a claim
that all four will pass. See the [roadmap](docs/roadmap.md) for full acceptance
criteria.

### Four style definitions and CV baselines

These names appear in barber education and educator examples, but they are not
fixed computer-vision labels. Each profile records a working definition and a
proposed way to annotate and evaluate it. The boundaries, especially between
low taper and low fade, need barber review before training data is labeled.

| Style | Barber definition | CV baseline |
| --- | --- | --- |
| Low taper | [Profile](docs/styles/low-taper.md) | [Evaluation](docs/styles/low-taper-cv.md) |
| Low fade | [Profile](docs/styles/low-fade.md) | [Evaluation](docs/styles/low-fade-cv.md) |
| Mid fade | [Profile](docs/styles/mid-fade.md) | [Evaluation](docs/styles/mid-fade-cv.md) |
| High fade | [Profile](docs/styles/high-fade.md) | [Evaluation](docs/styles/high-fade-cv.md) |

## Engineering thesis

**Can computer vision identify fade areas that need attention, and can
style-specific hints help without showing misleading guidance?**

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
| Supported fade styles with validated guidance | **0 of 4 target styles** |
| Evaluated participants / production users | **0 / 0** |
| Live pairing, video latency, inference latency | **Not measured** |
| Offline hair-mask overlap | [210-image public benchmark](docs/experiments/m1-figaro-results.md); no fade-quality or accepted-guidance result |
| Fade-zone accuracy, advice correctness, and accepted guidance coverage | **Not measured** |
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
  Style["Selected supported fade profile"] -->|"validated style metadata"| Gate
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
  generative-ai/          planned personalized preview adapter
tests/                    synthetic failure and geometry regressions
scripts/                  runnable contract demo
docs/                     product, roadmap, evaluation, research
```

One npm project is sufficient for this foundation. No microservices, database,
GPU hosting, or native app is required. [Full decisions and contracts](docs/architecture.md).

## Working agreements

Keep raw camera footage, participant identities, and secrets out of Git.
Credit pretrained models and reused code; only put measured work on a resume.
A useful, well-evaluated small system is the intended portfolio result.
