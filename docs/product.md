# Product brief: guided self-haircut

**Status:** intended product; implementation has not started beyond the M0
foundation. This brief records the user's goal and separates it from current
capabilities.

## The problem and the goal

People who cut their own hair can see the front and sides in a mirror, but have
trouble seeing and judging the back of their head. AI HairCut should let them
choose a hairstyle, view the back and sides on a screen, and receive computer
vision guidance while they work toward that style.

> **User story:** As someone who cuts my own hair, I want to preview a supported
> hairstyle on my own photo and see whether my fade is blending across the back
> and sides, so I can make a more informed adjustment while cutting.

The first release targets **four barber-named styles**:

1. Low taper
2. Low fade
3. Mid fade
4. High fade

These are the agreed starting style candidates, not proven model capabilities.
The four-style product goal stays fixed unless the user changes it.

The names are attested in barber education and educator examples, but the
boundaries are not universal measurements. The eight style documents below
separate a plain-language barber profile from its proposed CV/evaluation
baseline. They are working definitions, not barber-approved standards yet:

| Style | Barber profile | CV/evaluation baseline |
| --- | --- | --- |
| Low taper | [Definition](styles/low-taper.md) | [Baseline](styles/low-taper-cv.md) |
| Low fade | [Definition](styles/low-fade.md) | [Baseline](styles/low-fade-cv.md) |
| Mid fade | [Definition](styles/mid-fade.md) | [Baseline](styles/mid-fade-cv.md) |
| High fade | [Definition](styles/high-fade.md) | [Baseline](styles/high-fade-cv.md) |

In particular, barbers may use “low taper” and “low fade” differently or
overlappingly. A barber must approve how the project separates them, and choose
the bottom finish and reference shape, before these profiles become labels.

## Intended user flow

1. **Preview a style.** The user provides a photo and the app generates a
   personalized preview for each of the four supported styles. The user picks
   one.
2. **Set up the camera.** The user places a phone behind them and looks at the
   live camera view on a laptop or tablet. The interface helps them choose and
   check back, left-side, and right-side views.
3. **Analyze the visible hair.** Computer vision finds the visible hair area,
   identifies the selected view, and compares fade regions with a separately
   defined profile for the selected style.
4. **Show simple guidance.** The interface may mark an area with text and color,
   and later show a directional hint such as moving the trimmer upward. It keeps
   the live picture visible and explains when guidance is unavailable.
5. **Check other angles.** The user moves the camera or turns to inspect the
   remaining supported views and compare the fade around the head.

The generator's picture is a **style preview**, not an accurate measurement of
the desired fade. Guidance must use explicit style profiles for the back and
sides, prepared and checked separately. A front-facing generated image alone
cannot define a correct back-of-head result.

## Product behavior and limits

- Style choice is limited to the four supported styles. Do not present an
  unsupported style as guidance-ready.
- One shared vision system may locate the head and hair for several styles; each
  style still needs its own target profile and its own evaluation. Training a
  separate model for each style is not assumed.
- Hair segmentation only marks pixels that look like hair. It does not by itself
  judge whether a fade blends well, estimate a clipper guard, or decide what the
  user should do next.
- Camera lighting, hair color and texture, shadows, occlusion, motion, and view
  angle can change the image. The system must show no cutting guidance when it
  cannot judge the current view reliably.
- Use words and icons as well as color. Red/green alone is not sufficient.
- Do not claim exact hair length, millimetres, clipper guard numbers, guaranteed
  results, or that a haircut is safe or complete.
- Whether the system must track the trimmer itself, or only judge the visible
  hair and suggest an area to check, is still an open design question.

## Privacy and setup

- Photo-based previews require clear opt-in before a photo leaves the device.
  Identify the image provider and explain its retention/deletion terms before
  selecting one.
- Do not record live camera video by default. Pairing and media transport must
  disclose when a relay is used; local inference does not prove every video
  packet stays on the local network.
- Ask for camera permission when the user starts the camera. Provide a clear
  stop control and stop camera tracks when the session ends.
- Start with one person, a stable camera, stable lighting, and tested
  device/browser combinations. Expand the supported conditions only with
  evidence.

## Technical approach to investigate

1. Test existing hair/head perception on one candidate fade and one camera view
   before building the full style generator. This is a feasibility experiment,
   not evidence of useful guidance.
2. Use the draft [style profiles](styles/) as context, then define the selected
   style's regions for back and side views with an experienced barber.
3. Compare visible hair patterns with the selected profile. Brightness alone is
   not a dependable fade measurement; lighting and hair differences must be
   tested.
4. Start with an uncertain-area highlight. Add directional trimmer advice only
   after examples and independent review show it is correct often enough for
   the supported style and view.
5. Evaluate people held out from development data, report failures, and disable
   guidance for unsupported views or uncertain results.

Generated previews and computer vision are separate capabilities: generating a
convincing image does not prove the vision system can guide that haircut.

## Current implementation status

M0 has the repository foundation, product/research documents, TypeScript
contracts, synthetic guidance and geometry checks, CI, and a runnable synthetic
demo. M1 now includes an [offline hair-mask experiment](experiments/m1-vision-feasibility.md)
with two pretrained models, a synthetic execution check and public-image failure
probes. There is **no live mirror,
phone pairing, preview generator, live vision integration, haircut dataset, or
validated cutting guidance** yet. A [public hair-mask benchmark](experiments/m1-figaro-results.md)
now measures segmentation overlap; fade-quality accuracy and live latency have
not been measured.

See the [roadmap](roadmap.md), [architecture](architecture.md), and
[evaluation protocol](evaluation.md) for planned work and evidence gates.
