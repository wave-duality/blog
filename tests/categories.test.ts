import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCategory } from "../src/lib/categories";

test("explicit genres override layout, with backward-compatible defaults", () => {
  assert.equal(resolveCategory("fiction", true), "fiction");
  assert.equal(resolveCategory("nonfiction", true), "nonfiction");
  assert.equal(resolveCategory("technical", false), "technical");
  assert.equal(resolveCategory("non-technical", true), "nonfiction");
  assert.equal(resolveCategory(undefined, true), "technical");
  assert.equal(resolveCategory(undefined, false), "nonfiction");
  assert.equal(resolveCategory("unknown", false), "nonfiction");
});
