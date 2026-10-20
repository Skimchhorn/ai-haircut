import type { GuidanceInput } from "../packages/guidance/src/index.ts";

/** Entirely synthetic: no camera, model, person, or performance measurement. */
export function fixture(): GuidanceInput {
  const frame = {
    schemaVersion: 1 as const,
    streamEpoch: "synthetic-epoch",
    frameId: 10,
    sampledAtMs: 1_000,
    width: 1280,
    height: 720,
  };
  return {
    connection: "connected",
    currentFrame: { ...frame },
    observation: {
      frame: { ...frame },
      provenance: "synthetic",
      completedAtMs: 1_020,
      modelId: "synthetic-fixture",
      modelVersion: "1",
      status: "detected",
      view: "front",
      viewSource: "user-selected",
      box: { x: 0.25, y: 0.1, width: 0.3, height: 0.6 },
      score: { kind: "unavailable" },
    },
    template: {
      id: "demo-reference-v1",
      label: "Synthetic front-view reference",
      purpose: "coarse-head-reference",
      supportedViews: ["front"],
      validation: "synthetic-only",
    },
    nowMs: 1_030,
    mode: "synthetic-demo",
  };
}
