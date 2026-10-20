/** Version 1: local application contracts, not a network-input validator. */
export const SCHEMA_VERSION = 1 as const;

export type HeadView = "front" | "left" | "right" | "back" | "unknown";
export type ConnectionState = "connecting" | "connected" | "disconnected";

/** Normalized, upright, unmirrored source image. Origin: top-left. */
export interface NormalizedBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Rectangle in CSS pixels after the display transform. */
export interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FrameReference {
  schemaVersion: typeof SCHEMA_VERSION;
  /** New ID for each peer connection, camera switch, or geometry reset. */
  streamEpoch: string;
  /** Receiver-assigned sequence number, monotonically increasing per epoch. */
  frameId: number;
  /** performance.now() when receiver samples a decoded frame, NOT capture time. */
  sampledAtMs: number;
  width: number;
  height: number;
}

export type ModelScore =
  | { kind: "unavailable" }
  | {
      kind: "raw-model-score";
      /** Native bounded score in [0,1]; unbounded logits need a different contract. */
      value: number;
      /** e.g. detector objectness; never silently call this probability of correctness. */
      definition: string;
    };

export interface Observation {
  frame: FrameReference;
  /** Synthetic/replay fixtures must never silently become live model output. */
  provenance: "synthetic" | "model";
  /** Receiver performance.now() after inference finishes. */
  completedAtMs: number;
  modelId: string;
  modelVersion: string;
  status: "detected" | "lost" | "unsupported";
  view: HeadView;
  /** Prototype view may be user-selected, not an orientation model output. */
  viewSource: "user-selected" | "model" | "unknown";
  box: NormalizedBox | null;
  score: ModelScore;
}

export interface ReferenceTemplate {
  id: string;
  label: string;
  /** Bounds only; no guard lengths, cut lines, or motion commands. */
  purpose: "coarse-head-reference";
  supportedViews: readonly HeadView[];
  validation: "synthetic-only" | "evaluation-approved";
}

export type HairstylePreview =
  | { status: "idle" | "generating"; styleId: string }
  | {
      status: "completed";
      styleId: string;
      previewUrl: string;
      /** Null means visual inspiration without a corresponding reference template. */
      templateId: string | null;
      source: "generated" | "curated";
    }
  | { status: "failed"; styleId: string; message: string };

export type GuidanceReason =
  | "disconnected"
  | "unvalidated-template"
  | "synthetic-observation"
  | "no-observation"
  | "invalid-observation"
  | "different-stream"
  | "different-geometry"
  | "stale"
  | "tracking-lost"
  | "unsupported-view"
  | "insufficient-score";

export type GuidanceDecision =
  | { status: "paused"; reason: GuidanceReason; message: string; overlays: [] }
  | {
      status: "reference";
      message: string;
      overlays: [{ kind: "head-box"; box: NormalizedBox; label: string }];
    };
