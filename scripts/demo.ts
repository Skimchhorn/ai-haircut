import { evaluateGuidance } from "../packages/guidance/src/index.ts";
import { fixture } from "../tests/fixtures.ts";

const fresh = fixture();
const stale = { ...fixture(), nowMs: 1_400 };
const back = fixture();
back.observation!.view = "back";
console.log("SYNTHETIC CONTRACT DEMO — no live camera, AI model, or measured benchmark.");
for (const [name, input] of [
  ["fresh front reference", fresh],
  ["stale frame", stale],
  ["unsupported back view", back],
  ["unvalidated template in live mode", { ...fixture(), mode: "live" as const }],
] as const) {
  console.log(JSON.stringify({ scenario: name, decision: evaluateGuidance(input) }, null, 2));
}
