import assert from "node:assert/strict";
import { test } from "node:test";
import { projectBox } from "../packages/guidance/src/index.ts";

const box = { x: 0.1, y: 0.2, width: 0.2, height: 0.3 };

test("landscape source is letterboxed vertically in a square viewport", () => {
  assert.deepEqual(projectBox(box, { width: 1000, height: 500 }, { width: 1000, height: 1000 }), {
    x: 100, y: 350, width: 200, height: 150,
  });
});

test("portrait source is letterboxed horizontally", () => {
  assert.deepEqual(projectBox(box, { width: 500, height: 1000 }, { width: 1000, height: 1000 }), {
    x: 300, y: 200, width: 100, height: 300,
  });
});

test("mirroring flips the whole rectangle, not just its left edge", () => {
  const result = projectBox(box, { width: 1000, height: 500 }, { width: 1000, height: 1000 }, true);
  assert.equal(result.x, 700);
  assert.equal(result.y, 350);
  assert.equal(result.width, 200);
});

test("invalid display dimensions never generate NaN overlay positions", () => {
  assert.throws(
    () => projectBox(box, { width: 0, height: 500 }, { width: 1000, height: 1000 }),
    RangeError,
  );
});
