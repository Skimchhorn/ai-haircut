import type {
  ConnectionState,
  FrameReference,
  GuidanceDecision,
  GuidanceReason,
  NormalizedBox,
  Observation,
  PixelBox,
  ReferenceTemplate,
} from "../../shared/src/index.ts";

export interface GuidanceInput {
  connection: ConnectionState;
  currentFrame: FrameReference;
  observation: Observation | null;
  template: ReferenceTemplate;
  nowMs: number;
  /** Must be explicit; synthetic-only templates never render in live mode. */
  mode: "live" | "synthetic-demo";
}

export interface GuidancePolicy {
  /** Hypothesis for coarse references, NOT a validated safe cutting latency. */
  maxSampleAgeMs: number;
  /** Model-specific; null skips score gating (e.g. native FaceLandmarker output). */
  minimumRawScore: number | null;
}

export const DEFAULT_POLICY: Readonly<GuidancePolicy> = Object.freeze({
  maxSampleAgeMs: 250,
  minimumRawScore: null,
});

export function validBox(box: NormalizedBox): boolean {
  return [box.x, box.y, box.width, box.height].every(Number.isFinite)
    && box.x >= 0 && box.y >= 0 && box.width > 0 && box.height > 0
    && box.x + box.width <= 1 && box.y + box.height <= 1;
}

function validFrame(frame: FrameReference): boolean {
  return frame.schemaVersion === 1 && frame.streamEpoch.length > 0
    && Number.isSafeInteger(frame.frameId) && frame.frameId >= 0
    && Number.isFinite(frame.sampledAtMs) && frame.sampledAtMs >= 0
    && Number.isSafeInteger(frame.width) && frame.width > 0
    && Number.isSafeInteger(frame.height) && frame.height > 0;
}

function pause(reason: GuidanceReason, message: string): GuidanceDecision {
  return { status: "paused", reason, message, overlays: [] };
}

/**
 * Deterministic coarse-reference baseline. Does not estimate cutting safety,
 * alignment under motion, hair length, hair regions, or haircut completion.
 * The adapter must invalidate its epoch when camera geometry/view is reset.
 */
export function evaluateGuidance(
  input: GuidanceInput,
  policy: Readonly<GuidancePolicy> = DEFAULT_POLICY,
): GuidanceDecision {
  if (!Number.isFinite(policy.maxSampleAgeMs) || policy.maxSampleAgeMs <= 0
      || (policy.minimumRawScore !== null
        && (!Number.isFinite(policy.minimumRawScore)
          || policy.minimumRawScore < 0 || policy.minimumRawScore > 1))) {
    throw new RangeError("Invalid guidance policy.");
  }
  if (input.connection !== "connected") {
    return pause("disconnected", "Reconnect your camera. Reference hidden.");
  }
  if (input.mode === "live" && input.template.validation !== "evaluation-approved") {
    return pause("unvalidated-template", "Live reference unavailable. Use the plain mirror.");
  }
  const observation = input.observation;
  if (!observation) {
    return pause("no-observation", "Waiting for a supported observation.");
  }
  if (input.mode === "live" && observation.provenance !== "model") {
    return pause("synthetic-observation", "Synthetic observations are only available in the labeled demo.");
  }
  const current = input.currentFrame;
  const sampled = observation.frame;
  if (!validFrame(current) || !validFrame(sampled)
      || !Number.isFinite(input.nowMs) || input.nowMs < 0
      || !Number.isFinite(observation.completedAtMs)
      || sampled.sampledAtMs > observation.completedAtMs
      || observation.completedAtMs > input.nowMs
      || current.sampledAtMs > input.nowMs
      || (observation.score.kind === "raw-model-score"
        && (!Number.isFinite(observation.score.value)
          || observation.score.value < 0 || observation.score.value > 1
          || !observation.score.definition.trim()))) {
    return pause("invalid-observation", "Observation timing or metadata is invalid.");
  }
  if (current.streamEpoch !== sampled.streamEpoch) {
    return pause("different-stream", "Camera changed. Waiting for fresh tracking.");
  }
  if (current.width !== sampled.width || current.height !== sampled.height) {
    return pause("different-geometry", "Camera geometry changed. Recalibrate the view.");
  }
  if (sampled.frameId > current.frameId || sampled.sampledAtMs > current.sampledAtMs
      || (sampled.frameId === current.frameId && sampled.sampledAtMs !== current.sampledAtMs)) {
    return pause("invalid-observation", "Observation does not match the current frame sequence.");
  }
  if (input.nowMs - sampled.sampledAtMs > policy.maxSampleAgeMs
      || input.nowMs - current.sampledAtMs > policy.maxSampleAgeMs) {
    return pause("stale", "Tracking is delayed. Reference hidden.");
  }
  if (observation.status !== "detected" || !observation.box) {
    return pause("tracking-lost", "Tracking unavailable. Use the plain mirror.");
  }
  if (!validBox(observation.box)) {
    return pause("invalid-observation", "Reference coordinates are invalid.");
  }
  if (observation.view === "unknown"
      || observation.viewSource === "unknown"
      || !input.template.supportedViews.includes(observation.view)) {
    return pause("unsupported-view", "This camera view has no supported reference.");
  }
  if (policy.minimumRawScore !== null
      && (observation.score.kind !== "raw-model-score"
        || observation.score.value < policy.minimumRawScore)) {
    return pause("insufficient-score", "Model score is unavailable or below the configured threshold.");
  }
  return {
    status: "reference",
    message: "Head reference only. This does not indicate where to cut.",
    overlays: [{
      kind: "head-box",
      box: { ...observation.box },
      label: input.mode === "synthetic-demo" ? "SYNTHETIC DEMO" : "Coarse head reference",
    }],
  };
}

/**
 * Project normalized source coordinates into a CSS-pixel viewport using contain.
 * Mirror exactly once here; do not also mirror the overlay element with CSS.
 * A Canvas adapter must separately scale its backing store for devicePixelRatio.
 */
export function projectBox(
  box: NormalizedBox,
  source: { width: number; height: number },
  viewport: { width: number; height: number },
  mirrored = false,
): PixelBox {
  if (!validBox(box)
      || ![source.width, source.height, viewport.width, viewport.height]
        .every(value => Number.isFinite(value) && value > 0)) {
    throw new RangeError("Invalid source, viewport, or normalized box.");
  }
  const scale = Math.min(viewport.width / source.width, viewport.height / source.height);
  const width = source.width * scale;
  const height = source.height * scale;
  const x = mirrored ? 1 - box.x - box.width : box.x;
  return {
    x: (viewport.width - width) / 2 + x * width,
    y: (viewport.height - height) / 2 + box.y * height,
    width: box.width * width,
    height: box.height * height,
  };
}
