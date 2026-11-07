# Computer vision — feasibility experiment in progress

The [M1 offline hair-mask runner and protocol](../../docs/experiments/m1-vision-feasibility.md)
are available. A [210-image public benchmark](../../docs/experiments/m1-figaro-results.md)
measures hair-mask overlap, including four selected rear views. Fade quality,
the application adapter and guidance remain unvalidated/planned.

M1 tests whether available hair/head perception can support a fade check on one
view. This feasibility test must not be confused with validated guidance. M4
adds the first product adapter accepting a frame and shared `FrameReference`, returning
`Observation`. Preserve frame identity, model version, supported view, target type,
and native score availability. Receiver assigns completion time.

Expand to the four target styles only with separately defined profiles and
per-style/per-view evaluation. A hair mask alone does not judge blend quality.

Do not describe a face box as a head box. If the first adapter returns face
geometry, extend the shared target/overlay contract and regression tests before
connecting it. Current synthetic fixtures use a head box only.

Read [CV research](../../docs/research/computer-vision.md) and
[evaluation protocol](../../docs/evaluation.md). No model or weights are bundled.
