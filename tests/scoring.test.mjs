// The scoring rules, no browser needed: node tests/scoring.test.mjs
import assert from "node:assert";
import { createScoring, resetScoring, addDistance } from "../src/scoring.js";
import { createWardrobe, maybeSpawnClothes, outfitFor } from "../src/clothes.js";

// only metres flown with his undies on are the score
const s = createScoring();
addDistance(s, 450, 45, outfitFor(20).undies);
assert.deepStrictEqual([s.meters, s.dressedMeters], [10, 10], "undies on: every metre counts");
addDistance(s, 450, 45, outfitFor(19).undies);
assert.deepStrictEqual([s.meters, s.dressedMeters], [20, 10], "undies off: he flies on, the score waits");
addDistance(s, 450, 45, outfitFor(45).undies);
assert.deepStrictEqual([s.meters, s.dressedMeters], [30, 20], "undies back on: it counts again");
resetScoring(s);
assert.strictEqual(s.dressedMeters, 0, "a new run starts from nothing");

// clothes only float in halfway between two obstacles
const spawns = (nextObstacleIn) => {
  const w = createWardrobe();
  maybeSpawnClothes(w, 10, 10, 390, 664, 34, nextObstacleIn);
  return w.items.map((i) => i.piece.key);
};
assert.deepStrictEqual(spawns(0.05), [], "not right before an obstacle");
assert.deepStrictEqual(spawns(1.4), [], "not right behind one");
assert.deepStrictEqual(spawns(0.4), ["undies"], "in the open, undies first");

console.log("scoring ok");
