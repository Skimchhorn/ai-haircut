# Computer vision: feasibility, experiments, and evidence

Research checked **October 19, 2026**. This document contains engineering recommendations and proposed experiments. It does not report implemented models, completed evaluations, or achieved performance.

Implementation update, November 7, 2026: the [M1 offline experiment](../experiments/m1-vision-feasibility.md)
can run two pretrained hair models locally. The [public benchmark](../experiments/m1-figaro-results.md)
measures hair-mask overlap on 210 images, including four selected rear views;
fade assessment and real-time guidance remain unvalidated.

The product goal is a photo-based preview followed by guidance for four styles:
low taper, low fade, mid fade, and high fade. Build order starts with a CV
feasibility experiment, then the live mirror, previews, and staged guidance.
Start the experiment with one style and one view; expand only when evidence
supports it. Hair segmentation alone cannot tell whether a fade blends well or
what the user should cut. Generated previews are for choosing a style, not
ground truth for the guidance model.

The working definitions and per-style CV baselines are collected in
[`docs/styles/`](../styles/) and linked from the [product brief](../product.md).
They translate common style names into questions for a barber to resolve, not
final ground-truth labels.

This is now a **solo portfolio project**. Build one end-to-end slice before choosing one substantial CV contribution. A 10–12 week sequence is an optional planning frame, not a promised delivery date; weekly availability and recruitment are unknown. The repository foundation can validate contracts, transforms, and failure handling with synthetic observations while camera transport and live models remain future milestones.

## Capability assessment

“Established” means the underlying technique exists; it does not mean this product has validated it.

| Capability | Assessment | First implementation and limitation |
| --- | --- | --- |
| Phone video on a second display; freeze and zoom | Established browser techniques | Useful for front, side, and rear views without a vision model. A frozen reference must remain visibly distinct from live video. |
| Facial landmarks when a face is visible | Established model, product integration required | Evaluate MediaPipe Face Landmarker. A facial mesh or its bounding box is not a whole-head segmentation or skull measurement. |
| Coarse front/oblique orientation | Substantial engineering | Evaluate relative orientation from facial geometry in a declared operating range. Calibrate transforms and validate against labeled poses. Abstain at profile or occluded views that fail evaluation. |
| Back-of-head location and orientation | Substantial engineering with a suitable model and data | Do not substitute facial landmarks. Begin with a user-selected rear view and a manually placed reference on a frozen image. Head detection and orientation are separate evaluation tasks. |
| Hair mask in close-up, supported views | Established segmentation models, domain validation required | Compare the official hair and multiclass selfie models. A detected hair outline describes visible current hair; it does not define a desired fade boundary. |
| Segmentation of visible scalp or hair length | Research-heavy or uncertain | The candidate models do not provide a dedicated scalp-length measurement. Do not derive millimetres or guard numbers from mask classes. |
| Marked tool position | Established marker detection, substantial integration | A fiducial attached to an inert tool can provide a controlled geometry experiment. It does not establish blade contact or successful cutting. |
| Unmarked clipper tracking under a hand | Substantial custom data and engineering | Occlusion, blur, varied tools, and small image size need a dataset and baseline evaluation. Keep outside the first vertical slice. |
| Persistent mapping through head rotation | Substantial engineering; dense reliable coverage remains uncertain | First study short-range 2D tracking and reset when the view changes. A complete moving head surface is a separate reconstruction problem. |
| Actual cut progress, symmetry correction, precise cutting directions | Research-heavy or uncertain | Before/after appearance changes with lighting, viewpoint, hair arrangement, and length. A tool passing through an image region is not proof that hair was cut. |

The capability boundaries above are project judgments based on the documented model outputs below. None is a claim that a complete haircut can be reconstructed or controlled from a single RGB stream.

## Model choices and the back-of-head trap

MediaPipe Face Landmarker produces facial landmarks, optional expression coefficients, and a facial transformation matrix for effects. Its web configuration includes detection, presence, and tracking thresholds. Smoothing applies when `numFaces` is one. These capabilities support a facial reference experiment; they do not document tracking an invisible face or the rear scalp. Treat rear-head support as unvalidated. Absence of a detected face also does not prove the camera is showing the back of a head. [Official Face Landmarker guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js).

For a user who selects **Rear view**, keep live video fully functional and disable face-derived overlays. Let them capture a separate still, label it **Frozen reference**, and manually position an approximate region if helpful. That region stays attached to that still. It must not silently become a moving, tracked cutting boundary when live video resumes. A manually selected view is user input, not a model observation.

The following models provide a compact baseline comparison:

| Candidate | Documented output / input | Experiment |
| --- | --- | --- |
| Face Landmarker | Face landmarks and optional facial transform | Track supported facial geometry; measure loss, drift, and rejection at oblique/rear views. |
| HairSegmenter | Hair/background; 512 × 512 input | Evaluate current visible hair masks on representative front, side, and rear samples separately. |
| SelfieMulticlass | Background, hair, body skin, face skin, clothes, accessories; 256 × 256 input | Compare mask quality, memory use, and latency with HairSegmenter. |
| SelfieSegmenter | Person/background | Optional background isolation; a person mask alone does not identify the head. |

The segmentation categories and input sizes come from the [official Image Segmenter model overview](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter). These model classes do not include intended hairstyle, completed haircut, clipper guard, or a distinct scalp class. The overview's device benchmarks are not browser measurements for this project and should not become README performance claims.

The official Hair Segmentation model card describes a single-person, selfie-oriented model, identifies weaknesses involving elongated hairstyles, occlusion, distance, lighting, and motion blur, and lists an entertainment/AR use case. Its reported evaluation does not establish performance on this application's rear-head camera setup. Confirm that the downloaded artifact actually corresponds to the reviewed card before adopting it. [Hair Segmentation model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20-%20Hair%20Segmentation.pdf).

Recommendation: integrate one facial baseline first; evaluate the two hair models offline or behind an experimental switch afterward. Do not load several models into the live experience before measuring the benefit and cost of each.

## Browser processing and time semantics

Run CV on the receiving browser first. This keeps inference close to the displayed frames and avoids adding a cloud-video service. WebRTC still transports video between devices and may use a relay; local inference alone is not a promise that every video packet stays on the local network.

MediaPipe web face detection and segmentation methods are synchronous. An `async` wrapper does not remove their main-thread cost. Both official guides recommend workers for video processing. Build and test the worker path on the actual browser/device combinations; model initialization, GPU/CPU delegate support, frame copying, and resource cleanup all remain integration work. [Face web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js), [segmentation web guide](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter/web_js).

Proposed pipeline:

1. Display the incoming video independently of inference.
2. Use `requestVideoFrameCallback` when available to schedule sampling. Create a receiver-owned frame ID and stream epoch. Snapshot pixels before asynchronous work; retain the associated metadata.
3. Permit at most one inference in flight. Skip new inference requests while busy, or replace one pending snapshot with the newest. Never accumulate a long inference queue.
4. Transfer a supported snapshot to the worker. Return observations with the original frame ID, epoch, geometry version, and sampling timestamp. Close transferred images and model-owned buffers at the appropriate lifecycle points.
5. Accept only current-epoch, ordered results. On each render, independently evaluate whether the observation remains usable. Clear overlays when the stream stops or the observation expires even if no new model result arrives.

`requestVideoFrameCallback` is best-effort scheduling, not a guarantee of exact video/overlay synchronization. Its metadata distinguishes presentation time, expected display time, and media time; media time may be zero for live/WebRTC streams. Optional WebRTC metadata includes capture time, receive time, and RTP timestamp. Remote capture time is estimated through clock synchronization. [Primary API draft](https://wicg.github.io/video-rvfc/).

Use the following distinct quantities in the implementation and benchmark:

| Quantity | Definition | Meaning |
| --- | --- | --- |
| Receiver observation age | Receiver `now` minus receiver timestamp taken when sampling the source frame | How old the input to the overlay is within this receiver; excludes earlier transport/capture delay. |
| Inference duration | Worker end minus worker start, using that worker's clock | Compute time only. |
| Receiver processing delay | Receiver result-arrival time minus receiver sampling time | Includes snapshot, dispatch, inference, and return costs. |
| Estimated capture-to-display delay | Expected display time minus capture time, when both are exposed in a compatible clock domain | An estimate; record field availability and reject invalid values. |
| Optical end-to-end delay | Delay observed by a separate camera filming a physical time-changing reference and its displayed image | Independent check of actual visible delay, with measurement resolution documented. |

Preserve the receiver's original sampling timestamp across the worker boundary; do not replace it with result-completion time. Do not subtract phone `performance.now()` from laptop `performance.now()`, or assume a worker and window share the same time origin. Use one clock domain for age decisions and worker-local durations for computation. A sequence ID is not a timestamp.

Start with a 30 FPS video request and a **5 / 10 / 15 Hz inference sweep**. These are experimental settings, not achieved rates. Keep a slower, sharp mirror usable if inference cannot meet the budget. A perfectly smooth 30 FPS stream can still carry delayed video and visibly misplaced overlays.

## Observation quality and overlay eligibility

The public JavaScript `FaceLandmarkerResult` contains facial landmarks, blendshapes, and transforms. It does not expose a universal, calibrated face-confidence field. Do not copy a configured minimum threshold into `confidence`, invent `0.95`, or treat an expression coefficient as detection confidence. Use a nullable model score with explicit provenance, plus separate validity checks. [Official result interface](https://developers.google.com/edge/api/mediapipe/js/tasks-vision.facelandmarkerresult), [official implementation](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/tasks/web/vision/face_landmarker/face_landmarker.ts).

The proposed eligibility rule should require all of:

- Matching active stream epoch, source dimensions/orientation, model version, and overlay coordinate transform.
- Finite, plausible geometry from a supported view; an in-range numeric score only when the adapter actually exposes that score.
- Fresh observation and fresh video, with no disconnection, pause, seek, or camera-change invalidation.
- Acceptable measured motion and occlusion checks; no unsupported assumption that the face mesh covers the rear head.
- Explicit separation between automatic observation, user reference, and mocked demonstration data.

**Initial tuning hypothesis:** suppress coarse automatic references after **250 ms of receiver observation age**, or earlier after a view/geometry invalidation. This is a conservative starting experiment, not a validated safety limit. Use frame freshness as a separate gate: recently running inference on a frozen camera image does not make the camera live. Never generate precise cutting directions merely because these checks pass.

Require a short run of valid observations before re-enabling an overlay to reduce flicker; invalidate immediately when the stream or geometry becomes incompatible. Tune the re-entry rule on validation sessions and measure both false enabling and excessive abstention. If explicit multiple-person rejection is required, a detector capped at one face cannot prove that only one person is present; evaluate a configuration that can report at least two, including its smoothing/performance trade-off.

Keep inference coordinates normalized in the actual, upright, **unmirrored source image**. Rendering owns display mirroring, scaling, letterboxing/cropping, and device pixel ratio. For a normalized box, horizontal mirroring changes its left coordinate to `1 - x - width`. Test portrait-to-landscape changes and both `contain`/`cover` layouts with asymmetric synthetic fixtures. “Left side” must state whether it means the person's anatomical left or the displayed image's left.

## Optional tool-tracking experiment

Use a printed ArUco marker on an inert clipper-shaped object before attempting a trained clipper detector. OpenCV can return marker IDs and image corners; pose estimation needs camera intrinsics, distortion parameters, and a known marker size. [OpenCV ArUco tutorial](https://docs.opencv.org/4.13.0/d5/dae/tutorial_aruco_detection.html).

This isolates geometry from object-recognition errors. Measure corner error, reprojection error, dropout under rotation/occlusion, and detection latency. Use a mannequin or an unpowered prop away from the body. Browser availability of the needed ArUco API depends on the OpenCV.js build and must be checked rather than assumed.

To infer a blade-tip position, a later experiment must additionally calibrate the marker-to-tool transform. To express that point relative to a head, it also needs a validated head reference frame. Neither step establishes tool contact, material removal, or safe cutting. A marker trajectory can support a “tool was observed here” visualization only.

## Evaluation plan that can support an internship application

Build a small, consented evaluation set before claiming accuracy. A useful **pilot plan**, subject to recruitment and consent, is 12 adult participants with two short sessions each: 6 participants for development, 3 for threshold selection, and 3 held out for final evaluation. Keep every participant's sessions and frames in one split. This is a feasibility pilot, too small to claim population-level fairness or product readiness.

An optional expanded study can use 24 participants (12/6/6), as described in the career strategy. Keep its final-test participants unseen by development; pilot test outcomes cannot influence tuning while still being claimed as untouched test evidence. [Shared evaluation protocol and metric definitions](../evaluation.md) take precedence when planning the study.

Record the same defined scenarios across participants: front, both oblique views, both profiles, rear, slow rotation, leaving/re-entering frame, ordinary and dim light, cluttered backgrounds, and deliberate hand/tool-prop occlusion. Seek variation in hair length, texture, colour, and skin appearance; collect only attributes justified by the experiment and voluntarily provided. Include several devices and separate session conditions. Do not infer demographic identity from video.

For each sampled frame or interval, annotate:

- Visible head/hair extent according to a written annotation definition.
- View class and whether that class is ambiguous.
- Occlusion, motion blur, lighting condition, and whether an automatic overlay is eligible.
- Hair mask for a smaller, carefully labeled subset.
- Stream/model failure and recovery intervals.

If a volunteer reviewer is available, have them independently label a subset and resolve disagreements. Otherwise repeat a blinded subset yourself and disclose that inter-annotator reliability remains unmeasured. Keep ambiguous labels rather than forcing false certainty. Generated hairstyle previews are not ground-truth masks, measurements, or evidence of the user's actual post-cut appearance.

Report metrics by held-out participant, view, and condition:

| Question | Metric and reporting rule |
| --- | --- |
| Does a head/hair region line up? | IoU and normalized centre/boundary error against defined annotations. State the denominator; an empty mask must have an explicit scoring rule. |
| Are supported views recognized? | Confusion matrix and per-view precision/recall, including `unknown`; do not score every absent face as `rear`. |
| Is abstention useful? | False-overlay activation on ineligible frames, overall acceptance coverage, eligible-frame acceptance coverage, selective error, time to suppress, and recovery time. Coverage counts displayed overlays regardless of correctness; “always hide” cannot appear successful. |
| Does temporal filtering help? | Jitter on stationary segments versus lag and loss recovery on moving segments; compare no smoothing and one simple filter. |
| Is the pipeline responsive? | p50/p95 receiver processing delay, inference rate, visible video rate, dropped samples, video freezes, and estimated or optical end-to-end delay. |
| Does it remain stable? | A 15-minute run with memory trend, crashes, thermal symptoms, and recovery after interruption. |

Summarize per person/session before aggregating; thousands of adjacent video frames are not thousands of independent people. For the follow-on study, use participant-level uncertainty intervals and disclose small subgroup counts. Publish the protocol, configuration, failure examples with permission, and aggregate results; keep raw identifying media outside Git.

### Feasibility gates

These are proposed decision rules to tune before final evaluation, not benchmark results:

| Gate | Proposed evidence | If it fails |
| --- | --- | --- |
| Browser feasibility | Model loads and worker inference completes on each named demo device/browser; no UI-blocking inference in the production path. | Keep mirror/reference mode; reduce the supported device list explicitly. |
| Timing | At 10 Hz requested inference, receiver processing-delay p95 ≤ 120 ms on the named demo laptop, with source/transport delay reported separately. | Lower input cost or inference rate; preserve fresh video and remove automatic overlays if necessary. |
| Eligibility | Zero retained overlays after explicit stream invalidation in deterministic tests; all expired results removed at the next eligible render; report sampled false activations and coverage on held-out video. | Repair state handling before enabling the feature. A finite test does not prove zero real-world failures. |
| Useful alignment (optional hair-mask experiment) | On supported held-out frames, median hair IoU ≥ 0.75 and eligible-frame acceptance coverage ≥ 80%, with per-view values and failure cases shown. Coverage counts acceptance, not correctness. | Keep segmentation experimental or narrow the supported operating range. These thresholds are pilot hypotheses, not physical-safety criteria, and are not targets for a face/head-box model. |
| Rear-head feature | Separate rear-view evaluation passes the same declared alignment, timing, and abstention protocol using an appropriate model. | Ship manual/frozen reference mode for rear views. |

Revisit numerical thresholds after the development pilot, lock them before inspecting the held-out test, and document any later changes as a new experiment.

### Optional solo sequence

| Planning window | Outcome |
| --- | --- |
| Weeks 1–2 | Synthetic contract/projection tests, mirror/reference interaction, and a reproducible baseline configuration. |
| Weeks 3–4 | Camera-to-display slice, worker inference spike, runtime/timing instrumentation, and honest unsupported-view behaviour. |
| Weeks 5–6 | Small consented development pilot, segmentation comparison, annotation rules, and a concrete error taxonomy. |
| Weeks 7–9 | One deeper contribution: for example, compare a temporal quality gate against a raw-score baseline, or adapt a rear-head model if data and licensing permit. Use a simple baseline and ablations. |
| Weeks 10–12 | Lock thresholds, evaluate held-out participants, profile and improve the bottleneck, then publish a reproducible report and permitted demonstration. |

If time or recruitment is constrained, reduce the experiment's scope and label it exploratory. Do not replace missing evidence with generated accuracy numbers or count synthetic fixtures as human evaluation.

## Model, dataset, and publishing audit

Track code, model weights, datasets, and generated-image provider terms independently. A permissive runtime does not establish that every model or training dataset is usable or redistributable.

| Asset | Verified fact / unresolved work |
| --- | --- |
| Reviewed Hair Segmentation model card | Lists Apache 2.0. Match the exact model artifact/version to the card and retain required notices. [Model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20-%20Hair%20Segmentation.pdf) |
| Face Landmarker and other downloaded model bundles | Record original URL, version, checksum, model card, license, redistribution terms, and intended-use limits before adoption. Do not assume the documentation footer is the weight license. |
| OpenCV library | Versions 4.5.0 onward use Apache 2.0; audit the selected build and any included third-party components. [Official license page](https://opencv.org/license/) |
| CelebAMask-HQ | Project terms restrict the dataset to noncommercial research and prohibit public redistribution; related software is restricted to noncommercial research/education. Do not add it to this repository or assume it permits a commercial product. [Original project agreement](https://github.com/switchablenorms/CelebAMask-HQ/blob/master/README.md) |
| Consented pilot footage | Use separate permissions for private evaluation, training, public demo, and redistribution. Define retention and deletion handling; do not treat one checkbox as permission for everything. |

No dataset or model weights were downloaded for this research document. Training on a restricted dataset or using a third-party checkpoint requires its own provenance review before public or commercial use.

For the internship portfolio, the valuable result is a reproducible perception experiment: clear operating conditions, meaningful baselines, subject-disjoint evaluation, timestamp discipline, geometry tests, failure handling, and a measured optimization. Those are transferable engineering practices for ML, CV, real-time, and automotive teams. This project should not claim automotive validation, functional-safety compliance, or guaranteed hiring outcomes.
