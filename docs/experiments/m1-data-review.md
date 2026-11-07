# M1 remaining data gates: online-source review

Checked November 7, 2026. **Historical gap analysis of the original M1 gates.**
The owner subsequently accepted AI review instead of human barber review for
M1. The [revised acceptance record](m1-ai-acceptance.md) closes that exploratory
scope; the limitations below still apply to claims of haircut accuracy. This review does not
claim that no suitable dataset exists anywhere. It records the primary sources
checked and why they do not yet close the project's specified gates.

Following the user's request for assistant judgment, a
[provisional visual review](m1-assistant-review.md) now supplies three development
annotations. Those can inform a prototype but do not establish independent
barber validation. The original acceptance gates below are still unresolved.
A [separate AI agent review](m1-second-ai-review.md) now supplies a second set
of provisional labels from the originals, without prior exposure to those
annotations. The three coarse labels agree; this does not replace the missing
expert references or measure fade accuracy.

| Source | Established by its authors | Missing for this project's M1 |
| --- | --- | --- |
| [Figaro1k](https://www.michelesvanera.org/figaro-1k/) | Hair masks and seven broad texture/style categories; used in our local research benchmark | Verified low-fade class, fade transition regions, blend-quality labels, independent-person grouping |
| [K-Hairstyle](https://psh01087.github.io/K-Hairstyle/) and [paper](https://arxiv.org/html/2102.06288v3) | Expert hairstyle attributes, hair polygons, multiple views, source identity and camera-angle metadata | Its documented schema does not establish low-fade target zones or acceptable/needs-correction blend labels. Actual class mappings, dataset reuse terms and files would need inspection before adoption |
| [CelebHair](https://www.cs.ubbcluj.ro/~dadi/face-hair-segm-database.html) | Face/hair/background masks, noncommercial access via agreement; separate input-image permissions required | No documented fade-region or blend-quality annotations; would add another segmentation set rather than close the haircut gate |
| [Public-photo probe sources](m1-public-results.md) | Image-specific reuse terms and visible haircut examples | No independent reference masks, verified low-fade/back-view labels or participant split |

The K-Hairstyle validation download link opened a Synology connection landing
page in the web retrieval tool, not an inspectable file listing. Authentication
was not established as required, so no credentials were requested. No dataset
files were downloaded, no form was submitted, and nobody was contacted.

## Original acceptance trace — superseded for M1 closure

- **M1a:** a fixed experimental protocol exists, but no barber has reviewed the
  low-fade target annotation guide. Open.
- **M1b:** licensed models execute, public mask benchmarks and rear-view failure
  inspections exist. The specific low-fade/back-view operating condition and
  consented study condition have not been demonstrated. Partial evidence.
- **M1c:** no independently confirmed fade-transition labels. Blocked.
- **M1d:** 420 model/image comparisons against published hair masks are complete.
  Person-disjoint fade-zone evaluation and uncertainty results are absent.
- **M1e:** decision recorded: continue hair-mask research, keep haircut guidance
  disabled. This is a scoped feasibility decision, not approval of the full
  M1 acceptance criteria or proof the whole product is impossible.

## What would actually resolve the gap

A suitably licensed online dataset could close the gap if it provides matching
haircut classes, reviewed transition-region and blend-quality labels, documented
labeling rules, and grouping sufficient to separate people used for development
from final evaluation. Alternatively, independent expert annotation of permitted
images could supply those fields. Neither has been obtained in this session.

Do not substitute an assistant's guessed style labels, image darkness, another
model's masks, or generated examples for independent reference labels. Do not
rename an unfinished acceptance criterion to claim completion. The user requested
autonomous online sourcing and no questions except authentication; no upload or
barber-contact request is pending.
