# Low taper: CV and evaluation baseline

**Status:** proposed experiment only. No model, training data, or pass result
exists.

## Question

Can a system distinguish the low taper's approved, localized lower-perimeter
transition from the surrounding longer side/back hair, and reliably mark an
area that an expert says needs review?

## Input and labels

Begin with a barber-approved set of views showing the temples, sideburns, and
nape. Annotators should label the visible head/hair region, taper zone, transition
boundary/region, view, image quality, and one of `acceptable`, `needs review`, or
`cannot judge`. Record whether the example actually has the agreed low-taper
definition; do not label solely from its filename or a generated preview.

## Baseline to test

1. Use a licensed pretrained hair segmenter to estimate visible hair pixels.
2. Normalize candidate taper-zone coordinates to visible head landmarks, if the
   landmarks are reliable for that view.
3. Compare the predicted taper zone and transition with barber annotations.
4. Abstain when the temple/nape is occluded, view is unsupported, or zone
   boundaries are ambiguous.

Segmentation is only a mask. It does not measure hair length or determine if the
taper is good. Train or fine-tune only if this baseline reveals a specific,
measurable error that more data or model capacity could address.

## Evaluation gate

Split by person, not by adjacent frames. Report region overlap and boundary
distance against reviewed labels, expert agreement, `needs review` precision and
recall, false guidance, and abstention coverage. Show results by view, lighting,
hair texture/contrast, and occlusion. Set pass criteria before opening the final
held-out set; follow the shared [evaluation protocol](../evaluation.md).

The style is not guidance-ready until a barber confirms the labeling guide and
held-out performance passes the predeclared gate. Otherwise keep it unavailable.
