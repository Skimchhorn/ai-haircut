# Internship strategy: make the engineering evidence the differentiator

Research checked **October 19, 2026**. All employer sources below are primary sources. Links describe the evidence available on that date; an office, internship program, or visible application page does not guarantee an available position when someone applies.

AI HairCut can support applications for AI, ML, computer vision, automotive software, and engineering internships at large employers in Canada. Its intended product is a **personalized self-haircut assistant for four barber-named styles**, with measured real-time perception and useful behavior when perception fails.

The proposed positioning is: “I built a camera assistant for four barber-named styles, evaluated its failure modes, and improved its accuracy–latency tradeoff.” Personalized hairstyle previews support style choice; they are separate from the style profiles and evidence needed for CV guidance. The more distinctive technical work is connecting changing camera views to correctly aligned, timely, uncertainty-aware feedback.

This is a portfolio strategy, not evidence that any capability or result has already been implemented. “Automotive” is the working interpretation of the original request’s “Automative.”

## Employer evidence and what to show

The portfolio recommendations in the last column are our interpretation of how this project could demonstrate relevant skills. They are not an employer’s endorsement of the project.

| Employer and Canadian connection | Verified opportunity context | Most relevant AI HairCut evidence |
|---|---|---|
| **Waabi — Toronto** | The official [Research Internship/Co-op posting](https://jobs.lever.co/waabi/0fd4e30b-9bd1-4b53-9043-6088457363cb) showed an application link and Toronto location when checked. It lists bachelor’s or graduate backgrounds, quantitative foundations, research/software experience, and Python and/or C++. Topics include perception, simulation, mapping, and optimization. **Visible posting; recheck status and eligibility.** | A reproducible perception benchmark, Python evaluation code, a tested coordinate transform, and an experiment showing what breaks under occlusion. Discuss perception and evaluation methods without claiming driving competence. |
| **Wayve — Vancouver** | Wayve’s [Canadian office announcement](https://wayve.ai/press/introducing-wayves-new-vancouver-office/) describes an AI research hub with computer vision expertise; its [current company page](https://wayve.ai/company/) lists Vancouver. Its [science overview](https://wayve.ai/thinking/science-at-wayve/) describes research-to-product collaboration and interns. **Employer/research alignment; no current Canadian internship vacancy confirmed here.** | A clear hypothesis, a strong baseline, controlled ablations, and a failure gallery across unseen subjects and camera conditions. Explain the limits of generalization. |
| **General Motors — Canadian Technical Centre, Markham/Oshawa** | GM’s [CTC overview](https://www.gm.ca/en/home/company/canada/ctc.html) identifies Canadian work in ADAS, autonomous vehicle software and controls, infotainment, and software/hardware integration. **Canadian engineering presence confirmed; no specific internship vacancy confirmed here.** | Timestamp discipline, bounded queues, deterministic replay, stale-result suppression, integration tests, and documented failure recovery. These show systems thinking relevant to automotive software. |
| **RBC Borealis — Canadian labs** | The [internship program](https://rbcborealis.com/internships/) covers theoretical/applied ML and lists Python, deep-learning frameworks, statistics, and graduate study among research qualifications. Its FAQ distinguishes engineering co-ops and their Canadian university co-op eligibility. **Program confirmed; a specific open intake is not asserted.** | Subject-disjoint data, reproducible experiments, calibration, statistical uncertainty, privacy choices, and honest conclusions. An undergraduate should check engineering/co-op requirements separately from research internships. |
| **Shopify — Canadian internship offices** | The [Engineering & Data internship site](https://internships.shopify.com/) lists Applied ML, Data, Infrastructure, Product Data Science, Security, and Software Engineering tracks, with Canadian offices in Montréal, Ottawa, and Toronto. Its [FAQ](https://internships.shopify.com/a/faq/) values relevant projects and initiative. **Program confirmed; individual intake availability must be checked.** | A useful complete product, observable performance, real usability sessions, recoverable errors, and an explanation of how user evidence changed scope. Connect model metrics to whether users successfully complete a task. |
| **NVIDIA — Toronto presence; broader AI/vision opportunities** | NVIDIA’s [locations page](https://www.nvidia.com/en-us/contact/) lists Toronto. Its [university program](https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/) covers internships across degree levels, while its [research labs](https://research.nvidia.com/research-labs) include perception, efficient AI, and spatial intelligence. **Canadian presence and global program confirmed; no Canadian internship vacancy confirmed here.** | Profiling, a genuine inference optimization experiment, reproducible model export, and numerical parity checks. Only claim CUDA/TensorRT experience if actually used and tested on appropriate hardware. |

For an undergraduate with practical development experience, prioritize software, applied ML, perception tooling, and engineering co-op listings that explicitly accept the current degree level. Keep research internships as a separate, selective path. A strong project helps establish evidence; it cannot substitute for a posting’s enrollment, work authorization, or degree requirements.

Before each application, record the current job URL, location, eligibility, closing date if provided, three relevant competencies, and the exact project artifacts that demonstrate them. Avoid building the project around an expired title.

## The evidence to build

The initial product should make it easy to pair a camera, orient the view, compare a reference, and recover from a poor connection. Advanced perception should earn its place by improving that experience.

| Competency | Concrete artifact | What a reviewer should be able to verify |
|---|---|---|
| Real-time systems | Timestamp/coordinate contract, frame scheduler, performance trace, replay fixture | Which frame produced each overlay; why a delayed result is rejected; why inference cannot create an unbounded backlog |
| Geometry | Tests and diagrams for normalized coordinates, crop/letterbox offsets, orientation, and mirroring | The same physical point remains aligned under supported display transforms |
| Computer vision | Baseline comparison and annotated evaluation examples | What is detected, which views are supported, and where the model fails |
| ML evaluation | Versioned data manifest, subject splits, metrics script, run configuration | Results can be reproduced without selecting only flattering clips |
| Uncertainty | Reliability analysis and error-versus-coverage curve | What happens as the system abstains more often, and whether apparent confidence predicts correctness |
| Optimization | Baseline versus candidate timing/quality report | The improvement occurs on the named runtime and device, including preprocessing and transfer costs |
| Product engineering | Observed usability notes and a short demo with failure recovery | People can start a session and understand the state without a developer coaching them |
| Engineering ownership | Small PRs, module contracts, contribution record, and requested peer feedback | The student can explain the architecture, implementation, experiments, and any reused or AI-assisted work |

Use the term **transferable methods** for the automotive connection. Streaming, synchronization, perception, uncertainty, simulation/replay, and performance measurement are relevant engineering ideas. Hair-camera results do not validate an autonomous driving system, vehicle controller, collision-avoidance system, or functional-safety process. There is no need to add steering, ROS, or simulated cars solely to make the project sound automotive.

## A benchmark that is specific enough to reproduce

The following is a **proposed expanded-study protocol**, not collected data or an achieved result. Start with the 12-person feasibility pilot in [the evaluation protocol](../evaluation.md), then expand only if recruitment and time permit. Freeze the protocol before comparing candidates and publish deviations. Pilot test subjects whose results influenced development cannot be described as untouched expanded-test subjects.

### Dataset and split

- Aim for **24 consenting adult participants**, each providing six short inspection clips: front, left, right, back, a slow rotation, and a partial hand occlusion. A 15-second clip target gives 144 clips and about 36 minutes of footage. If recruitment is smaller, report the actual count and label the study exploratory.
- Partition participants before tuning: **12 development, 6 calibration/validation, 6 final test**. Every clip, extracted frame, crop, and augmentation from one person stays in that person’s partition. These counts are planning targets, not a claim of statistical adequacy.
- Record camera/device, resolution, lighting condition, view, motion, occlusion, and session ID. Include varied hair lengths and textures where volunteers permit; do not infer ethnicity or other sensitive attributes from images. Show counts for every reported subgroup and avoid sweeping fairness claims from a small pilot.
- Define the annotation task precisely: visible head box, observable view category, and whether the frame is eligible for the intended overlay. A visible head box is not a measured hair boundary or a valid fade line.
- Sample frames on a fixed schedule, include all selected failures, and annotate all intervals used for loss/recovery evaluation. Have a second person independently label a subset and report disagreement. Avoid treating thousands of adjacent frames as thousands of independent people.
- Keep raw participant footage out of Git. Store consent and withdrawal handling separately from pseudonymous manifests. Share only consented examples and non-identifying aggregates; record external dataset and model licenses.

Six held-out people give an initial check on unseen participants, not population-level validation. If enough data become available, add a separately held-out device/environment cohort. Otherwise describe device robustness as untested outside the observed setup.

### Baselines and measurement

Compare a simple supported-view baseline with one justified alternative. Examples include an existing face detector restricted to views where a face is visible, versus a licensed head detector that may support back views. A face model’s failure on the back of a head is a capability limit to document, not a reason to silently invent landmarks.

| Measure | Operational definition | Reporting requirement |
|---|---|---|
| Localization | Head-box IoU; precision/recall at a preregistered IoU threshold such as 0.5 | Report by view, subject, lighting, and occlusion; specify matching and no-head handling |
| Tracking stability | Variation of localization error relative to annotated motion | Separate static jitter, motion lag, and re-acquisition time; never reduce jitter by hiding added lag |
| Coverage | Frames displaying any overlay / all evaluated frames; also report acceptance on independently annotated eligible frames | Use overall coverage for matched-coverage comparisons; correctness is measured separately |
| Selective error | Incorrect overlays / all displayed overlays under the declared correctness rule | Plot against coverage as thresholds vary; show numerator and denominator |
| Unsupported-input behavior | Fraction of unsupported frames that still receive an overlay | Include absent head, back view for face-only models, occlusion, blur, and out-of-frame cases |
| Inference time | Receiver-local monotonic time from inference start to completion | p50/p95, warm-up excluded and disclosed; also show cold start separately |
| Receiver processing age | Render time minus the receiver-local time when the frame was acquired for CV | Report p50/p95 and stale results discarded; this excludes earlier capture/transport delay |
| Overlay-to-video alignment | Difference between the observation’s frame identity/media time and the frame currently displayed | Document media-time mapping; report mismatches and suppression under motion |
| Video delay | Physical source event to visible display event | Use an optical end-to-end measurement or a justified synchronized method; do not subtract unrelated device clocks |
| Connection behavior | Pairing success, time to first video, disconnect/recovery outcome | Report device/browser pair, network setup, and trial count |
| Usability | Unassisted session start, time to correct view, and error recovery | Observe users inspecting hair with tools put down; record task successes and reasons for failure |

WebRTC’s statistics specification provides transport and video counters useful for diagnosis; individual counters are not automatically an end-to-end latency measurement. Use the [W3C WebRTC statistics definitions](https://www.w3.org/TR/webrtc-stats/) to document exactly what is logged.

Benchmark at least two available device/browser combinations and disclose the actual hardware, OS, browser, runtime, model version/hash, resolution, inference cadence, and network conditions. Run three repeated five-minute sessions per tested configuration after a stated warm-up, retaining every run. This is a proposed scope; reduce combinations explicitly if necessary. For accuracy uncertainty, resample by subject or report per-subject results rather than pretending adjacent frames are independent observations.

### Confidence and abstention

Raw detector confidence must not be described as “a 95% chance the guidance is correct.” Define the event being calibrated, such as a matched head detection meeting the stated IoU criterion. Fit any calibration method only on the calibration partition and evaluate on the frozen test partition.

[Guo et al. (ICML 2017)](https://proceedings.mlr.press/v70/guo17a.html) establish the distinction between model confidence and empirical correctness and evaluate temperature scaling for classification. That does not make temperature scaling a universal fix for detector boxes. Choose a method compatible with the model outputs; if only heuristic scores are available, report threshold sweeps without claiming calibrated probabilities.

Display uncertainty with actionable states such as “move into view” or “tracking paused.” Test stale results, missing detections, unsupported views, blur, and occlusion separately. A threshold that handles these examples is a limited rejection policy; it is not proof of general out-of-distribution detection. Publish failures where confidence remains high on an incorrect result.

### Optimization with a decision rule

Profile first. Compare changes one at a time: input resolution, inference cadence, worker execution, copy avoidance, runtime/provider, then quantization if the model and execution provider support it.

Quantization can change accuracy and may fail to improve speed on the chosen hardware. Static quantization also needs appropriate calibration inputs. Use the [ONNX Runtime quantization documentation](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) when that runtime is selected, and verify browser/provider operator support separately.

A possible **experiment gate**, to agree before running it: adopt a candidate only if p95 inference time improves by at least 20% on the intended device, the preregistered quality metric declines by no more than one percentage point, and stale-overlay behavior does not regress. These are project hypotheses, not safety thresholds or achieved metrics. Record rejected candidates too. A smaller model file alone is not evidence of lower user-visible latency.

Python is appropriate for annotation checks, evaluation, plots, and optional training. Add C++ only after a profile identifies a relevant native bottleneck or a separate reproducible inference experiment is justified by a target role. For example, require the candidate stage to consume at least 20% of measured pipeline time before attempting a rewrite. Test numerical parity and include marshaling/copy costs. An offline C++ speedup must not be presented as a browser-product speedup unless integrated and measured there.

## A flexible 10–12-week solo sequence

These are planning estimates, not a deadline or an assumption about weekly availability. Work through completion gates in order. A small CV feasibility test comes first, followed by the mirror and preview flow, then staged, measured guidance.

The recommended research question is: **Can a temporal validity gate reduce incorrect overlays at the same coverage as a detector-confidence threshold?** This stays close to the product’s real difficulty: a plausible detection can still be stale, unstable, or attached to the wrong visible frame.

Start with confidence-only gating and a simple hand-tuned temporal gate as baselines **only when the chosen model exposes an appropriate native score**. Face Landmarker does not expose general detection confidence; use a defined validity baseline in that case rather than inventing a score. If the data supports it, fit a small regularized classifier on development subjects using available native score, box change, frame age, and observed image-quality features to predict the declared overlay-correctness event. Keep annotation-derived outcomes out of the inputs. Tune/calibrate on the validation partition, then test once on unseen subjects. Report whether temporal information helps and what false acceptances remain. This is a scoped empirical contribution, not a claim of a novel algorithm or guaranteed publication.

| Approximate phase | Main question | Deliverable and completion criterion |
|---|---|---|
| Weeks 1–2: usable foundation | Can a person inspect their head with two devices? | Pairing, video, mirror/orientation controls, disconnect recovery, and a short working demo. A static style reference is sufficient at this stage. |
| Weeks 3–4: perception baseline | Can observations be displayed correctly and measured? | A supported-view detector, timestamp/coordinate contract, replayable fixtures, timing trace, and stale-result suppression. Freeze the research question and pilot protocol. |
| Weeks 5–6: data and evaluation | Does the baseline survive a new person or view? | Consent process, subject-disjoint manifest, annotated pilot clips, per-view report, and failure gallery. Keep the final test partition untouched. |
| Weeks 7–8: one research contribution | Does temporal gating improve selective error at matched coverage? | Baseline comparisons, fitted gate if justified, threshold/calibration analysis, ablations, and clear fallback states. Publish a negative result if temporal features do not help. |
| Weeks 9–10: usability and targeted performance | Does the result help the actual user? | Observe at least five consenting users attempting inspection tasks without coaching; report confusion and recovery. Run one profiling-led optimization only if performance blocks usability. |
| Weeks 11–12: reproducibility and applications | Can another engineer reproduce and assess the work? | Evaluate the chosen candidate on the frozen test, publish results and limitations, provide clean setup instructions, and record a two-minute demo plus technical walkthrough. Select job-specific evidence and finish resume bullets. |

For a 10-week version, combine the last two phases and defer preview polish or optimization. Keep the four-style goal, but only claim guidance for styles and views that pass evaluation. If recruiting participants or validating a model takes longer, extend the sequence. Do not make the evaluation smaller while keeping the same claims.

Avoid opening a new research direction every week. A controlled CV feasibility study and four-style product path already offer substantial depth. Back-view modeling and fade assessment are central experiments; clipper tracking, hair-length estimation, and persistent 3D head maps are optional extensions. Directional cutting advice is a later goal that must pass its own style/view evaluation before activation.

## Resume and interview material

Replace every bracketed value below with a measured result and link it to the exact run/report. Remove an entire bullet if the work was not completed. Name personal ownership accurately.

- **Systems:** “Designed and implemented [owned modules] for a camera assistant; measured p95 [precisely defined latency] of [X ms] across [N trials] on [device/browser], with [N/N] stale-result cases correctly suppressed.”
- **Computer vision:** “Evaluated [baseline] and [candidate] on [N clips] from [N held-out participants]; improved [metric] from [A] to [B] for [supported views], and documented failures under [conditions].”
- **Uncertainty:** “Built a confidence/abstention policy that achieved [error rate] at [coverage] under [correctness definition] on the held-out pilot; added recovery states for occlusion and tracking loss.”
- **Optimization:** “Reduced p95 [stage] time from [A ms] to [B ms] using [actual technique/runtime], with [metric delta] on the same test set and [hardware].”
- **Product:** “Observed [N] users completing [task]; changed [specific flow] after [finding], with [before/after result or qualitative outcome].”

Use “integrated a pretrained model” when that is what happened. Use “trained” or “fine-tuned” only for an actual reproducible training run. Credit model authors, data sources, any human contributors, and substantial AI-assisted code or research in the contribution notes. Keep a short personal decision log: problem, options, choice, experiment, result, and what changed.

The interview should be explainable without a live demo: draw the frame path, explain a mirroring bug, describe an incorrect high-confidence detection, defend the split strategy, and show an optimization that did not help. Those are concrete opportunities to demonstrate judgment and understanding.
