# Architecture and contracts

Status: **foundation implemented; live application planned**. One developer owns
all modules. Boundaries organize the work; they do not require multiple services,
repositories, packages, or simultaneous branches.

## System shape

```mermaid
flowchart LR
  Phone["Phone browser<br/>camera + device confirmation"]
  Signal["Minimal Node server<br/>temporary pairing + WebSocket signaling"]
  Video["Receiver browser<br/>live video element"]
  Sample["Latest-frame sampler<br/>receiver clock + epoch"]
  CV["CV worker / adapter<br/>observations"]
  Policy["Local guidance policy<br/>supported style + view + uncertainty"]
  Overlay["Overlay renderer<br/>contain + mirror transform"]
  Choice["Choose one of four barber-named styles"]
  Generate["Consent-based preview generation<br/>explicit photo upload"]
  Provider["Image provider"]
  Reference["Curated reference / preview<br/>template association"]
  Phone <-->|"SDP / ICE, no frames"| Signal
  Signal <-->|"SDP / ICE, no frames"| Video
  Phone -->|"WebRTC media; direct or TURN"| Video
  Video --> Sample --> CV --> Policy --> Overlay
  Video --> Overlay
  Choice -->|"HTTP, opt-in image"| Generate --> Provider
  Provider --> Generate --> Reference
  Reference -->|"supported metadata only"| Policy
```

## Decisions and trade-offs

| Decision | Reason | Limit / revisit condition |
| --- | --- | --- |
| Browser first; React + TypeScript client when M2 starts | Easy second-device entry and shared language; no app-store install | Test mobile camera, backgrounding, and browser support on real devices |
| Vite client, minimal Node signaling server | No SEO/SSR requirement; fewer framework layers | Add an API endpoint only when pairing or generation needs one |
| WebRTC media; WebSocket signaling | Media transport and session metadata have different jobs | ICE/TURN and mobile networking require real integration tests |
| Receiver-side inference | Laptop resources; camera stays a simple capture device | Worker support and copies can dominate latency; profile first |
| Local pure guidance function | Deterministic tests, fast fallback, no cloud inference dependency | A policy cannot fix an inaccurate model or bad coordinate transform |
| Prove vision feasibility before preview generation | A convincing generated image does not show whether CV can assess a fade | Keep the preview step small and opt-in; generation has separate cost and retention needs |
| In-memory sessions; no database | Ephemeral one-camera/one-viewer v1 | Restart invalidates sessions; introduce persistence only for an approved feature |
| One npm project, logical `packages/` directories | Small toolchain for a solo developer | Adopt npm workspaces if packages actually need independent builds |
| Python only for a justified experiment | Good annotation/evaluation ecosystem | No separate Python inference server in the initial product |

There is no implemented Vite client, signaling server, model adapter, or hosted
generation endpoint yet. The four-style workflow is the product goal; these
boundaries are proposed work, not implemented capabilities. Folder README files
are contracts for future work.

## Frame path and time semantics

1. The receiver displays the decoded stream directly. Inference must not block
   video rendering.
2. A sampler assigns `streamEpoch`, monotonically increasing `frameId`, upright
   source dimensions, and `sampledAtMs = performance.now()` on the receiver.
3. Permit at most one inference job plus one replaceable latest-frame slot.
   Drop obsolete work instead of building a FIFO backlog.
4. The worker returns the original frame reference. The receiving adapter assigns
   `completedAtMs` using the **same receiver clock** after the message returns.
   Worker and window time origins must not be assumed identical.
5. On every render, check stream status, latest decoded-frame freshness, and
   observation age. A pending inference result must not keep an overlay alive.
6. Start a new epoch on peer replacement, camera switch, orientation/geometry
   reset, or an explicit view change. Reject responses from previous epochs.

The adapter must also reject results older than its last accepted result
(including lost/unsupported results). The pure guidance helper has no cross-call
memory; its sequence check only rejects observations ahead of the displayed frame
and inconsistent metadata for the same identity.

`sampledAtMs` is **not camera capture time**. Its age excludes capture, encoding,
network, and decode delay. Measure end-to-end video delay separately.
`requestVideoFrameCallback` provides useful presentation metadata, but live
`mediaTime` and optional capture timestamps are not universal alignment guarantees.
See the [primary-source CV research](research/computer-vision.md).

The implemented 250 ms sample-age limit is an **unvalidated coarse-reference
hypothesis**. It does not ensure that a moving head still matches an old box or
that an area is blended well. Motion-aware rejection, fade-zone assessment,
style-specific checks, fresh-video detection, and optical latency measurement
belong to later milestones. Never present the current helper as validated cutting
guidance.

## Geometry

All observations use normalized `[0,1]` coordinates of the upright, unmirrored
source image: top-left origin, x rightwards, y downwards. `width` and `height`
describe that exact source image, not the DOM element. Rotate pixels before
inference or transform every result consistently in the adapter.

The baseline renderer assumes `object-fit: contain`, preserving the entire frame.
It projects to CSS pixels with letterbox offsets and mirrors the rectangle exactly
once. Canvas backing-store scaling for `devicePixelRatio` is separate.
Switching to `cover`, crop, zoom, or pan requires extending the transform contract
and tests; the current projection helper does not implement those modes.

Screen left/right is not anatomical left/right. Store the anatomical view label
separately and test the mirror toggle with observable physical movements.

## Implemented contracts

The source of truth is [`packages/shared/src/index.ts`](../packages/shared/src/index.ts).

```ts
interface FrameReference {
  schemaVersion: 1;
  streamEpoch: string;
  frameId: number;
  sampledAtMs: number; // receiver performance.now(), not capture time
  width: number;
  height: number;
}

type ModelScore =
  | { kind: "unavailable" }
  | { kind: "raw-model-score"; value: number; definition: string };
```

`Observation` carries frame identity, synthetic/model provenance, model/version, view/source, detection status,
nullable box, and native score provenance. This version accepts bounded native
scores in `[0,1]`; it does not accept unbounded logits. `ReferenceTemplate` explicitly
distinguishes synthetic-only from evaluation-approved references. The fixture is
synthetic-only. Setting an enum to approved is not evidence: require a linked
evaluation before any live template is added.

`HairstylePreview` distinguishes idle/generating/completed/failed. A completed
image can have `templateId: null`; a generated picture is not a machine-readable
target and never grants guidance capability by itself. Guidance needs a separate,
reviewed style profile and validated observation. `GuidanceDecision` is either a
coarse reference or a paused state with zero overlays. No current contract
expresses physical cutting commands; directional tool advice remains future work
that needs direct evidence.

TypeScript types are not network validation. The guidance helper validates fields
it uses; M1 must add complete runtime message validation at the signaling boundary.

## Planned interfaces

| Boundary | Input / output | Transport |
| --- | --- | --- |
| Phone → receiver | `MediaStreamTrack` with session connection state | WebRTC |
| Pairing | Create expiring session; request join; approve device; consume token | HTTPS + WebSocket signaling |
| Sampler → CV | Disposable frame/bitmap plus `FrameReference` | Local worker message, transferable where supported |
| CV → guidance | `Observation` | Local function / validated worker message |
| Selection → guidance | Allowlisted style profile, view, and validation status | Local application state |
| Guidance → UI | `GuidanceDecision` plus source-to-display transform | Local render state |
| Preview request | Uploaded image + allowlisted style identifier | Separate opt-in HTTP endpoint |
| Preview response | `HairstylePreview` | HTTP; no model keys in client |

Suggested pairing messages are `join-request`, `join-approved`, `offer`, `answer`,
`ice-candidate`, and `end-session`, each versioned and bound to a session and role.
Define exact schemas in M1 before implementing either peer. Avoid sending frames
or base64 video through signaling.

## Privacy and session boundaries

Use HTTPS/secure contexts for phone camera access; a plain laptop LAN IP is not a
production camera origin. A localhost exception does not automatically apply to
the phone. See [MediaDevices.getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

Session design: cryptographically random token, short expiry, one active sender
and receiver, explicit viewer approval, schema/size validation, rate limits, and
revocation on end. Keep tokens out of persistent logs and avoid URL query logging;
a QR fragment exchanged through an explicit join request is a candidate design.
Test unauthorized joins and replay rather than relying on a room name's obscurity.

WebRTC can use a relay. “Local CV” does not mean “all traffic remains on the LAN.”
Expose the chosen connection type in diagnostics, use short-lived TURN credentials,
and document relay bandwidth/retention. Cloud image generation is a separate
consented data transfer with provider-specific deletion behavior.

## Repository map

- `apps/web/`: future mirror UI and camera sender routes.
- `apps/server/`: future signaling and consent-based generation proxy.
- `packages/shared/`: implemented public types.
- `packages/guidance/`: implemented policy and projection helper.
- `packages/computer-vision/`: offline M1 hair-mask experiment; live adapters
  remain planned. Pretrained weights are stored locally and excluded from Git.
- `packages/generative-ai/`: future preview adapter; no API integration.
- `tests/`: synthetic policy/geometry regressions.
- `scripts/`: runnable synthetic demo.
- `docs/`: product, roadmap, research, and evaluation protocol.

## Solo integration workflow

A branch is a movable history pointer. A working directory contains one checkout
and its uncommitted changes. A worktree gives another checkout of the **same**
repository/history. A separate repository has independent history and remotes.
A monorepo keeps related modules and contracts in one change/review boundary.

Use one short-lived branch per milestone slice. A worktree is optional when an
agent performs an isolated experiment; it does not remove contract or integration
conflicts. Keep root dependencies and shared contracts coordinated, merge small
changes, and run the whole foundation check after integration. Four long-lived
feature branches are unnecessary for this solo project.
