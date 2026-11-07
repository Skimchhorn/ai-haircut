# Mid fade: CV and evaluation baseline

**Status:** proposed experiment only. No model, training data, or pass result
exists.

## Question

Can the system locate the barber-approved mid-fade transition on each supported
view and distinguish it from low and high fade targets?

## Input and labels

With a barber, choose a reference shape and bottom finish. Annotate the visible
head/hair, fade transition region and boundary, view, finish, quality conditions,
and `acceptable`, `needs review`, or `cannot judge`. Review examples near the
low/mid and mid/high boundary as ambiguous rather than forcing a label.

## Baseline to test

1. Use licensed pretrained hair segmentation as the visible-hair mask.
2. Express transition location relative to head landmarks; assess whether those
   landmarks are dependable for back and side views.
3. Compare the target region with barber annotations using a simple profile or
   classifier baseline.
4. Hide hints for ambiguous, occluded, or unsupported views.

This does not assume that low, mid, and high require three separately trained
models. First test a shared representation plus explicit style profiles. Train
or fine-tune only for a demonstrated gap.

## Evaluation gate

Keep all frames from each person in one split. Report zone overlap and boundary
error, low/mid/high confusion, barber agreement, false advice, and abstention by
view and condition. A high average score cannot hide poor mid-fade results.
Predeclare the gate and use the shared [evaluation protocol](../evaluation.md).
