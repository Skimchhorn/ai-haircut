# Product direction

**Owner:** one developer. **Purpose:** a useful product and a technically credible
AI/ML/CV portfolio for Canadian internships, including automotive/autonomy teams.
The original four-person hackathon concept is superseded by this solo plan.

## The product promise

**See the back of your head, understand the view, and inspect with confidence.**

Start with people who already maintain a simple haircut and struggle with
visibility. The first release helps with viewing and inspection. It does not
claim to teach every haircut or guarantee a cut. The later perception layer must
demonstrate an advantage over a plain video feed.

The user's existing equipment is a phone, a stable support for the phone, and a
laptop/tablet display. Show the physical setup before asking for model choices.
Support an ordinary local webcam as a development and demonstration fallback.

## Two entry points, one useful core

1. **Open mirror** — the primary action. Start local webcam or pair a phone.
   No account, photo upload, hairstyle selection, or image-generation wait.
2. **Explore styles** — an optional journey. Pick a curated reference first;
   opt into photo upload if generated previews become available. A preview is
   inspiration, not a measurement or an automatic cutting plan.

Prefer a simple short-style inspection workflow first. Low/mid/high fades are
inspiration categories until a qualified review and evaluation justify any
reference templates. There are currently **zero validated haircut templates**.

## Usability requirements

| Moment | Product behavior | How to assess it |
| --- | --- | --- |
| First use | One clear “Open mirror” action; three illustrated physical setup steps | Can a new user explain which device is camera and which is display? |
| Pairing | Laptop shows expiring QR; phone opens camera role; laptop confirms joining device before media starts | First-video time, wrong-device joins, abandonment |
| Camera permissions | Ask only when starting the camera; explain recovery after denial | Deny then recover without reloading the whole flow |
| Direction | Explicit Mirror toggle; brief hand-movement calibration; remember only local preference | Observed left/right errors; never confuse anatomical and screen sides |
| Inspection | Large video, zoom/pan with reset, optional side-by-side reference | Is the relevant region visible without covering the screen with controls? |
| Snapshot | Separate, clearly marked snapshot pane; live image remains labeled | Users recognize which image is current |
| Tracking | One message at a time: waiting, available, paused, unsupported | State recognition without technical vocabulary or numeric confidence |
| Failure | Plain mirror when inference fails; prominent stale/disconnected video state | Simulated loss is recognized before a user acts on frozen video |
| Interaction | Keyboard and touch, visible focus, readable contrast; labels plus icons | Test without a mouse and without relying on colour |
| Exit | Stop camera tracks and close peer/session; delete ephemeral references | Verify camera indicator ends and rejoin token no longer works |
| Privacy | No default recording; explicit opt-in for cloud previews or saved images | Inspect actual network requests and storage |

“Hands-free” is not a v1 promise. Large controls and pre-session setup come first;
voice control or a remote shutter requires a separate distraction/usability test.
Freeze is an inspection tool, never an invitation to cut against an old image.

## Operating envelope

- Start with stationary camera, a single person, stable lighting, and an explicit
  chosen view. Record the supported device/browser combinations.
- Live rear-head video is useful even when automatic rear-head perception is
  unavailable. Manual references stay in a separately labeled frozen pane.
- Face landmarks support a face-visible baseline only. Face bounds must be
  labeled as face bounds; do not silently call them whole-head bounds.
- Unreliable, old, disconnected, incompatible, or unvalidated observations produce
  no reference overlay. Freshness alone does not establish geometric accuracy.
- Do not display invented guard numbers, millimetres, blade trajectories, or
  completion percentages. Avoid “safe to cut” wording.

## Deliberate scope decisions

**Build first:** pairing, clear video, orientation, useful fallback, receiver-side
perception, a reproducible evaluation, and one focused improvement.

**Add only after evidence:** hairstyle generation, saved style cards, hair masks,
browser inference optimization, and a head detector with rear-view support.

**Separate research projects:** clipper contact estimation, persistent 3D mapping,
hair-length measurement, autonomous cutting, and claims of hairstyle completion.

Do not add billing, accounts, cloud video storage, social feeds, a mobile app, or
salon management merely to make the repository look larger.

## Validation

Start with three interviews and a small setup pilot. The fuller proposal in
[market research](research/market.md) uses 12 discovery interviews and eight
usability participants. These are planned samples, not existing users.
For setup and orientation tasks, participants put cutting tools down.

Compare current viewing method → plain camera video → AI HairCut, with order
counterbalanced. Record time to usable view, unaided completion, orientation
errors, recovery understanding, and the chosen viewing method.
An overlay earns its place only if it improves the task without increasing
misinterpretation. Negative findings are valuable portfolio evidence.
