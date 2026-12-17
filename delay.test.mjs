import assert from "node:assert/strict";
import test from "node:test";

const delay = (days) => days ?? 3;

test("zero days means immediate delivery", () => {
  assert.equal(delay(0), 0);
});

test("missing delay uses the default", () => {
  assert.equal(delay(undefined), 3);
});

test("an explicit delay is preserved", () => {
  assert.equal(delay(7), 7);
});
