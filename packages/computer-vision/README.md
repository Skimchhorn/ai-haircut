# Computer vision — planned

M2 adds one adapter accepting a frame and shared `FrameReference`, returning
`Observation`. Preserve frame identity, model version, supported view, target type,
and native score availability. Receiver assigns completion time.

Do not describe a face box as a head box. If the first adapter returns face
geometry, extend the shared target/overlay contract and regression tests before
connecting it. Current synthetic fixtures use a head box only.

Read [CV research](../../docs/research/computer-vision.md) and
[evaluation protocol](../../docs/evaluation.md). No model or weights are bundled.
