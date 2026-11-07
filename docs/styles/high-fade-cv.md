# High fade: CV and evaluation baseline

**Status:** proposed experiment only. No model, training data, or pass result
exists.

## Question

Can the system locate the barber-approved high-fade transition and judge its
blend without mistaking the larger short-hair region for a better or worse fade?

## Input and labels

Fix the intended high-fade path and bottom finish with a barber. Label visible
head/hair, transition region and boundary, view, finish, condition, and
`acceptable`, `needs review`, or `cannot judge`. Include examples near the
mid/high boundary and record disagreements rather than forcing certainty.

## Baseline to test

1. Apply licensed pretrained hair segmentation as a mask only.
2. Compare candidate transition position/shape against head-relative, barber-
   reviewed regions for each view.
3. Check whether the pipeline can separate a high fade from a mid fade when
   hairstyle, skin/hair contrast, lighting, and head shape vary.
4. Abstain when head landmarks, transition, or view cannot be judged.

Do not infer quality from the amount of scalp or exposed skin. That depends on
the selected finish and cannot replace a blend-quality label. Fine-tune only if
held-out errors identify a fixable gap.

## Evaluation gate

Use a person-disjoint held-out set. Report high/mid confusion, transition-zone
overlap and boundary error, false advice, expert agreement, and abstention by
view and condition. High-fade performance must pass independently before any
hint is enabled. Use the shared [evaluation protocol](../evaluation.md).
