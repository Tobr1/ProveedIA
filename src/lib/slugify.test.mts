import assert from "node:assert/strict";
import test from "node:test";
import { slugify } from "./slugify.ts";

test("slugify normalizes accents, spaces and punctuation", () => {
  assert.equal(slugify("Construcción del Sur S.A."), "construccion-del-sur-s-a");
});

test("slugify removes leading and trailing separators", () => {
  assert.equal(slugify("  Compra de notebooks  "), "compra-de-notebooks");
});

test("slugify keeps identifiers stable", () => {
  assert.equal(slugify("TecnoSoluciones 2026"), "tecnosoluciones-2026");
});
