# Market evidence and product opportunity

Research date: **October 19, 2026 (America/Vancouver)**. All linked sources were accessed on that date.
This is a product thesis and validation plan, not evidence of product-market fit or implemented functionality.
**Fact** means a directly supported observation; **inference** is our interpretation; **hypothesis** requires testing.
The primary goal is a **solo internship portfolio project**. Commercial validation is useful supporting evidence, not a prerequisite for a successful project.

## Recommendation

Test a **personalized self-haircut assistant for people who cut their own hair**.
The product goal is four barber-named styles: low taper, low fade, mid fade,
and high fade.
The planned journey is a personal preview, style choice, phone-to-laptop/tablet
mirror, then computer-vision feedback on back and side views. Each step remains
subject to feasibility and user testing; these are goals, not current capabilities.

The build order starts with a narrow CV feasibility test, then the live mirror,
then four personalized previews, and finally staged guidance. This checks the
hardest technical assumption before investing in preview generation. It also
creates a stronger engineering portfolio: real-time perception, uncertainty
handling, privacy-conscious architecture, and reproducible evaluation.
Prioritize work that produces both a usable improvement and an artifact an interviewer can inspect.

## What the evidence establishes

| Evidence | Scope and source | Implication and limit |
| --- | --- | --- |
| **C$1,860** average annual household spending on personal care in **2023** | Statistics Canada, *Survey of Household Spending, 2023*, released May 21, 2025. [Source](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) | An established spending category; includes products and services beyond haircuts. This is not app revenue or haircut expenditure. |
| Personal care services spending increased **40.3% from 2021 to 2023** | The same survey; hair grooming is an example within the category. [Source](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm) | Supports investigating cost and convenience. Pandemic recovery and inflation prevent interpreting this as growth in self-cutting demand. |
| **35,713 businesses**, with **C$173,300 average revenue**, in **2024** | ISED financial report, NAICS **81211**, Canadian businesses with annual revenue **C$30,000–C$5 million**. [Financial performance](https://ised-isde.canada.ca/app/ixb/cis/performance/rev/81211) | Hair care **and esthetic services**, including manicures/pedicures. A bounded reporting population, not every salon and not a software TAM. |
| **20,546 employer** and **52,745 non-employer/indeterminate establishments** in **2025**; **57.3%** of employer establishments had **1–4 employees** | ISED, NAICS **8121**, all Canadian provinces and territories. [Business counts](https://ised-isde.canada.ca/app/ixb/cis/businesses-entreprises/8121) | Broad personal care industry, including services beyond hair. Suggests testing low-friction pilots with small operators; does not establish their software budget. |

The household survey's Canada estimates cover the **provinces**, use **current Canadian dollars**, include sales taxes, and average across households with and without expenditure.
Its provincial sample contained **9,991 households**. These qualifications matter when quoting the first two rows. [Survey methodology notes](https://www150.statcan.gc.ca/n1/daily-quotidien/250521/dq250521a-eng.htm)

ISED's hair/esthetic report and its broader personal-care establishment counts have different definitions, years, and revenue coverage.
Do not multiply one report's mean revenue by another report's establishment count.
The financial report assigns a **C reliability code** to average revenue; retain that qualification in any detailed financial analysis. [Report](https://ised-isde.canada.ca/app/ixb/cis/performance/rev/81211)

### What remains unknown

- No representative Canadian self-haircut participation rate was established in this research.
- No defensible count of people who own clippers **and** suitable devices **and** want this workflow was established.
- Willingness to pay, repeat use, haircut savings, acquisition cost, and measurable haircut quality improvement remain unmeasured.
- Vendor testimonials, review counts, and unsourced success percentages are not population-level evidence.
- The industry statistics describe adjacent economic activity. They do not validate an “AI haircut market” valuation.

## Existing alternatives

Capabilities below come from vendor pages and documentation, not independent comparative testing.
“Opportunity” is an inference about what AI HairCut should test, not a claim that a competitor lacks every similar feature.

| Alternative | Documented offering | What AI HairCut must prove |
| --- | --- | --- |
| **Perfect Corp / YouCam** | Hairstyle try-on API with preset and reference-photo workflows. [Integration guide](https://docs.perfectcorp.com/reference/ai_hairstyle/section/overview/integration-guide) | Generating a hairstyle preview alone is insufficient differentiation; show useful assistance during an actual viewing task. |
| **L'Oréal Paris / ModiFace** | Canadian site offers live or photo-based hair colour try-on; identifies ModiFace as its Canadian technology partner. [Product](https://www.lorealparis.ca/en-CA/Service-Detail-Pages/coloration-genius) | Appearance exploration already has established providers. Avoid promising that rendered appearance predicts an achievable haircut. |
| **Self-Cut System** | Three-way mirrors, lighting products, and educational content for self-haircuts. [Product and education](https://selfcutsystem.com/) | Beat a physical mirror on setup, visibility, or task performance; mirrors need no pairing and have no video transport delay. |
| **Wahl Self-Clip 360** | Clipper designed for self-haircutting with grip and blade-angle features. [Product](https://wahlusa.com/selfclip360) | Software must complement existing hardware and account for awkward hand position and occlusion. |
| **The Cut Buddy** | Physical hairline/beard shaping and edging guide. [Product](https://thecutbuddy.com/products/the-cut-buddy-hairline-beard-lining-and-grooming-guide) | Reference overlays must earn their place against inexpensive, tangible guides; screen alignment is not a physical constraint. |
| **Apple Continuity Camera** | Compatible iPhones can serve as a Mac webcam, wired or wirelessly, with device/account requirements. [Apple support](https://support.apple.com/en-us/102546) | Plain phone-to-computer video already exists. Compare against this baseline on supported devices; test cross-platform pairing separately. |

Wahl says it consulted hundreds of self-haircutters and observed awkward grip changes during product development.
That is useful manufacturer-reported qualitative evidence about ergonomics, not a survey prevalence estimate. [Wahl product-development release, 2024](https://wahlusa.com/press/evolutionary-change-in-hair-clipper-revolutionizes-self-haircutting-)

**Inference:** The credible opening is a focused workflow joining clear rear-head visibility, helpful positioning, and explicit uncertainty.
There is not yet evidence that people want automated cutting guidance or will
pay for personalized previews. Treat the four-style workflow as the product
hypothesis to test, not an established market need.

## Initial user segments

| Segment | Job to test | Why start or defer |
| --- | --- | --- |
| Existing self-cutters maintaining a simple short style | Inspect the back/sides with less mirror juggling | Start here: they already have the behaviour and equipment; still verify whether the screen improves it. |
| People doing touch-ups between professional visits | Inspect a particular area or compare with a saved reference | Promising second segment; measure inspection value without promising professional results. |
| Existing self-cutters attempting a supported fade | Check whether the back and sides match a chosen fade | Core target to investigate. Begin with one style/view and visual check areas; only add cutting directions after separate validation. |
| Barbers or educators | Demonstrate head regions and review a student's positioning | Separate B2B hypothesis; interview them before building accounts, scheduling, or multi-tenant infrastructure. |

Recruit across hair textures, skin tones, hair/background contrast, hairstyles, glasses, head coverings where relevant, and device classes.
Do not claim universal coverage from a convenient sample of teammates.
Record which conditions are supported and where the system abstains.

## Usability changes worth building first

All items in this section are **proposals**.

1. **Choose a supported style:** take or upload a photo, review generated previews for the four supported styles, and select one. Keep generated appearance separate from the validated style profile used by CV.
2. **Pair with a visible result:** show a short-lived QR/session code and a device confirmation, then immediately display the camera image.
3. **Teach the physical setup:** show where to place the phone and screen, use a stable stand, and check lighting before showing overlays.
4. **Calibrate direction:** ask the user to move a hand to one side and explicitly choose mirrored or unmirrored display.
5. **Make guidance glanceable:** one positioning message at a time, large controls, keyboard operation, and text/icons in addition to colour.
6. **Preserve a useful fallback:** ordinary live video remains useful when detection is unavailable; clearly mark a disconnected or frozen feed.
7. **Separate inspection from live viewing:** freeze/reference images carry a prominent “snapshot” state so users do not mistake them for current video.
8. **Keep the default session ephemeral:** process CV on the receiving device where feasible; do not record or upload camera frames by default.
9. **Make photo generation a clear choice:** explain photo transfer and provider retention before upload; do not imply a generated preview proves the cut is achievable.
10. **Hide unsupported precision:** suppress stale or uncertain overlays and label regions as visual references; do not invent clipper guards or millimetre accuracy.

Local inference is a design objective, not a claim that all network traffic stays local.
Pairing/signaling and possible relay servers must be disclosed by the implemented transport; measure and inspect the actual route before making privacy claims.
A saved “barber reference card” with a chosen style and user notes is a later experiment if interviews show planning value.

## Business hypothesis and illustrative economics

**Hypothesis:** The initial product helps occasional grooming, so a recurring subscription may be a poor fit.
Test a free basic mirror with an optional one-time feature pack or paid preview credits before committing to a subscription.
Do not add payments to the first vertical slice; the portfolio needs measured engineering before monetization infrastructure.

The arithmetic below is an **invented scenario in Canadian dollars**, not a forecast, validated price, or supplier quote.

| Illustrative input | Assumption |
| --- | ---: |
| Qualified people reached during an experiment | 1,000 |
| People who complete a useful session | 200 |
| Buyers of an optional C$12 feature pack | 20 |
| Gross receipts | 20 × C$12 = **C$240** |
| Generation allowance used by each buyer | 3 outputs |
| Assumed cost per output | C$0.25 |
| Assumed generation expense | 20 × 3 × C$0.25 = **C$15** |
| Receipts after this expense only | **C$225** |

Payment fees, taxes, refunds, relay bandwidth, hosting, support, development, and acquisition are excluded.
If acquiring those 20 buyers costs C$15 each, C$300 of acquisition expense alone exceeds the C$240 gross receipts.
The lesson is to measure repeat usefulness and distribution before interpreting a large adjacent industry as an attractive business.
Replace assumptions with dated invoices and observed cohorts; never present this scenario as achieved revenue or profit.

## Interview and observation plan

**Discovery sample:** 12 people: six existing self-cutters, three occasional touch-up users, and three barbers/educators.
This is a convenience pilot for finding failure modes, not a representative Canadian market survey.
Obtain permission for any recordings; participation should not require sharing or retaining identifiable images.
As a solo developer, begin with three interviews, fix obvious setup problems, and complete the planned sample before interpreting its decision gate.

Ask about the last actual haircut before describing AI HairCut:

- What was hardest to see or judge, and what did you do about it?
- Which tools, mirrors, devices, and physical space were available?
- What happened when something went wrong, and how did you recover?
- How often does this task occur, and what have you already spent to solve it?
- Which part of the proposed experience would replace something you currently do?
- Would you arrange another session with this prototype? Observe follow-through instead of counting compliments.

**Usability pilot:** eight participants compare their current viewing method, plain camera video, and the prototype.
Counterbalance the order to reduce practice effects.
Use positioning and inspection tasks without operating blades; defer actual cutting studies until guidance and supervision are appropriate.
Measure time to usable view, unaided completion, orientation errors, requests for help, and chosen viewing method.
Collect optional confidence ratings, but do not equate confidence with correctness.

## Decision gates

These are **proposed thresholds**, to agree before collecting data. Report denominators and failures.
Small pilot results guide the next build; they do not establish general efficacy.

| Gate | Proposed evidence | Decision |
| --- | --- | --- |
| Problem exists | At least 6 of 9 consumer interviewees independently describe a recent visibility problem and an existing workaround | If absent, narrow or change the user segment before expanding features. |
| Setup is usable | At least 7 of 8 pilot participants reach a usable view without facilitator intervention within 2 minutes | If missed, fix pairing/mounting/instructions before adding CV. |
| Overlay adds value | Median inspection/positioning task time improves by at least 20% versus plain video, without increased orientation errors | If missed, simplify the overlay or ship the useful mirror without it. |
| Failure handling is understandable | All 8 participants recognize a simulated frozen feed and tracking-loss state | If missed, change the status/fallback design before real cutting use. |
| Repeat usefulness | At least 5 of 8 pilot participants return for a second relevant session within 30 days | If missed, investigate task frequency and friction; do not assume subscription demand. |
| Preview earns its cost | A controlled comparison shows previews help people choose among the four supported styles without confusing the planned result with a guarantee | If absent, revise the preview step before expanding generation. |

## Portfolio value independent of commercial outcome

For AI/ML/CV and automotive internships, the strongest result is an inspectable engineering experiment:
a reliable perception pipeline, timestamp and coordinate contracts, measured latency, evidence of abstention, and a reproducible comparison against baselines.
These demonstrate transferable perception and human-interface skills; this project does **not** establish automotive safety certification or vehicle readiness.

For large Canadian employers, explain the user problem, show thoughtful privacy boundaries, document individual ownership, and report what user testing changed.
A negative result with a sound method is more defensible than an unsupported market-size slide or “AI-powered” feature count.
Publish measured outcomes separately from the targets in this plan, including hardware/browser conditions and known unsupported cases.
Commercial experiments can remain small. The portfolio succeeds when someone can run the project, reproduce the measurements, and understand the engineering decisions.
