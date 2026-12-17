import assert from "node:assert/strict";
import test from "node:test";

const pages = (items, size) => Math.ceil(items / size);

test("empty input needs no pages", () => {
  assert.equal(pages(0, 10), 0);
});

test("a partial page counts", () => {
  assert.equal(pages(11, 10), 2);
});
