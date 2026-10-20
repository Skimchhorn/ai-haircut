import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluateGuidance } from "../packages/guidance/src/index.ts";
import type { GuidanceReason } from "../packages/shared/src/index.ts";
import { fixture } from "./fixtures.ts";

function expectPaused(input: ReturnType<typeof fixture>, reason: GuidanceReason) {
  const result = evaluateGuidance(input);
  assert.equal(result.status, "paused");
  assert.deepEqual(result.overlays, []);
  if (result.status === "paused") assert.equal(result.reason, reason);
}

test("synthetic reference is explicitly labeled and contains no cutting command", () => {
  const result = evaluateGuidance(fixture());
  assert.equal(result.status, "reference");
  if (result.status === "reference") {
    assert.equal(result.overlays[0].label, "SYNTHETIC DEMO");
    assert.match(result.message, /does not indicate where to cut/);
  }
});

test("synthetic templates cannot be used for live guidance", () => {
  expectPaused({ ...fixture(), mode: "live" }, "unvalidated-template");
});

test("an approved template cannot disguise synthetic detections as live output", () => {
  const input = fixture();
  input.mode = "live";
  input.template.validation = "evaluation-approved";
  expectPaused(input, "synthetic-observation");
});

test("disconnect suppresses even otherwise fresh detections", () => {
  expectPaused({ ...fixture(), connection: "disconnected" }, "disconnected");
});

test("no observation, lost detection, and unsupported back view suppress overlays", () => {
  expectPaused({ ...fixture(), observation: null }, "no-observation");
  const input = fixture();
  input.observation!.status = "lost";
  expectPaused(input, "tracking-lost");
  input.observation!.status = "detected";
  input.observation!.view = "back";
  expectPaused(input, "unsupported-view");
});

test("age is measured from sampled frame, not just-completed inference", () => {
  const input = fixture();
  input.nowMs = 1_300;
  input.observation!.completedAtMs = 1_299;
  expectPaused(input, "stale");
});

test("old stream observations cannot survive reconnection", () => {
  const input = fixture();
  input.currentFrame.streamEpoch = "replacement-camera";
  expectPaused(input, "different-stream");
});

test("a resolution change requires a new reference", () => {
  const input = fixture();
  input.currentFrame.height = 1280;
  expectPaused(input, "different-geometry");
});

test("future clocks, NaN, and observations ahead of the displayed frame are rejected", () => {
  for (const value of [Number.NaN, 1_031, -1]) {
    const input = fixture();
    input.observation!.frame.sampledAtMs = value;
    expectPaused(input, "invalid-observation");
  }
  const input = fixture();
  input.observation!.frame.frameId = 11;
  expectPaused(input, "invalid-observation");
});

test("one frame identity cannot refer to two different sampling times", () => {
  const input = fixture();
  input.observation!.frame.sampledAtMs = 900;
  expectPaused(input, "invalid-observation");
});

test("malformed boxes cannot become a display reference", () => {
  for (const x of [Number.NaN, -0.1, 0.9]) {
    const input = fixture();
    input.observation!.box!.x = x;
    expectPaused(input, "invalid-observation");
  }
});

test("models without scores do not get invented confidence values", () => {
  const input = fixture();
  assert.equal(evaluateGuidance(input).status, "reference");
  const result = evaluateGuidance(input, { maxSampleAgeMs: 250, minimumRawScore: 0.7 });
  assert.equal(result.status, "paused");
  if (result.status === "paused") assert.equal(result.reason, "insufficient-score");
  input.observation!.score = { kind: "raw-model-score", value: 0.8, definition: "synthetic score" };
  assert.equal(
    evaluateGuidance(input, { maxSampleAgeMs: 250, minimumRawScore: 0.7 }).status,
    "reference",
  );
});

test("invalid policy cannot accidentally disable the freshness gate", () => {
  assert.throws(
    () => evaluateGuidance(fixture(), { maxSampleAgeMs: Number.NaN, minimumRawScore: null }),
    RangeError,
  );
});

test("a UI mutation does not mutate stored model coordinates", () => {
  const input = fixture();
  const result = evaluateGuidance(input);
  if (result.status !== "reference") assert.fail("Expected synthetic reference.");
  result.overlays[0].box.x = 0;
  assert.equal(input.observation!.box!.x, 0.25);
});
