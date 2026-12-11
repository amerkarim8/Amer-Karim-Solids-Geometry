import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the cube and the cuboid", () => {
  close(S.volume('cube', { a: 3 }), 27, 1e-12, "a three centimetre cube");
  close(S.surfaceArea('cube', { a: 3 }), 54, 1e-12, "six faces of nine");
  close(S.volume('cuboid', { l: 2, w: 3, h: 4 }), 24, 1e-12, "length times width times height");
  close(S.surfaceArea('cuboid', { l: 2, w: 3, h: 4 }), 52, 1e-12, "twice each pair of faces");
});

test("the cylinder", () => {
  close(S.volume('cylinder', { r: 2, h: 5 }), Math.PI * 4 * 5, 1e-12, "pi r squared h");
  close(S.surfaceArea('cylinder', { r: 2, h: 5 }), 2 * Math.PI * 2 * 7, 1e-12, "the two ends plus the curved side");
});

test("the cone, with its slant height", () => {
  close(S.coneSlant(3, 4), 5, 1e-12, "a three four five triangle");
  close(S.volume('cone', { r: 3, h: 4 }), Math.PI * 9 * 4 / 3, 1e-12, "a third of the cylinder");
  close(S.surfaceArea('cone', { r: 3, h: 4 }), Math.PI * 3 * (3 + 5), 1e-12, "the base plus pi r l");
});

test("the sphere", () => {
  close(S.volume('sphere', { r: 3 }), 4 / 3 * Math.PI * 27, 1e-12, "four thirds pi r cubed");
  close(S.surfaceArea('sphere', { r: 3 }), 4 * Math.PI * 9, 1e-12, "four pi r squared");
});

test("the square pyramid and the triangular prism", () => {
  close(S.pyramidSlant(6, 4), 5, 1e-12, "the slant of a six by four pyramid");
  close(S.volume('pyramid', { a: 6, h: 4 }), 36 * 4 / 3, 1e-12, "a third of the base times the height");
  close(S.surfaceArea('pyramid', { a: 6, h: 4 }), 36 + 2 * 6 * 5, 1e-12, "the base plus four triangles");
  close(S.volume('prism', { A: 10, h: 7 }), 70, 1e-12, "the base area times the height");
  assert.ok(Number.isNaN(S.surfaceArea('prism', { A: 10, h: 7 })), "a prism needs the perimeter, so the surface is not guessed");
});

test("the details bundle the page shows", () => {
  const d = S.details('cone', { r: 3, h: 4 });
  assert.equal(d.solid, 'مخروط');
  close(d.volume, Math.PI * 9 * 4 / 3, 1e-12, "the volume");
  close(d.slant, 5, 1e-12, "the slant");
  assert.ok(d.surface > 0);
});

test("bad input is refused, not guessed", () => {
  assert.throws(() => S.volume('torus', {}), /مش في الجدول/);
  assert.throws(() => S.volume('cube', { a: 0 }), /أكبر من صفر/);
  assert.throws(() => S.volume('cylinder', { r: 2 }), /مش رقم/);
  assert.equal(S.list().length, S.SOLIDS.length);
});